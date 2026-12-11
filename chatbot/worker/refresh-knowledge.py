#!/usr/bin/env python3
"""Refresh the optional official-source knowledge snapshot without bypassing robots.txt."""

from __future__ import annotations

import hashlib
import json
import re
import sys
import time
from datetime import date
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urljoin, urlparse
from urllib.request import HTTPRedirectHandler, Request, build_opener
from urllib.robotparser import RobotFileParser

ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "src" / "knowledge-live.js"
USER_AGENT = "AmericanSpacesKnowledgeRefresh/1.0 (+https://ka-0x.github.io/Space-landing-page/)"
MAX_BYTES = 1_000_000
MAX_PAGES = 6
PAUSE_SECONDS = 1
ALLOWED_HOSTS = {
    "ka-0x.github.io",
    "educationusa.state.gov",
    "americanenglish.state.gov",
    "americanenglish.org",
    "www.americanenglish.org",
    "ke.usembassy.gov",
    "americanspaces.state.gov",
}
TERMS_APPROVED_HOSTS = {"ka-0x.github.io"}
ROBOT_DENIED = object()
SITE_URL = "https://ka-0x.github.io/Space-landing-page/"
SEED_URLS = [
    "https://educationusa.state.gov/",
    "https://ke.usembassy.gov/american-center-nairobi/",
    "https://americanspaces.state.gov/",
    "https://americanenglish.state.gov/ae/index.html",
]
RELEVANT = re.compile(
    r"american space|american corner|educationusa|scholarship|study in the united states|"
    r"english language|english learning|cultural program|alumni engagement|"
    r"makerlab|opening hours|visit us|american english",
    re.IGNORECASE,
)


class AllowlistedRedirectHandler(HTTPRedirectHandler):
    def redirect_request(self, request, file, code, message, headers, new_url):
        target = urljoin(request.full_url, new_url)
        if not allowed_url(target):
            raise ValueError("redirected outside the official-source allowlist")
        return super().redirect_request(request, file, code, message, headers, target)


OPENER = build_opener(AllowlistedRedirectHandler())
LAST_REQUEST_AT = 0.0


class PageText(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.skip_depth = 0
        self.parts: list[str] = []
        self.links: list[tuple[str, str]] = []
        self.anchor_depth = 0
        self.anchor_href = ""
        self.anchor_text: list[str] = []
        self.title_parts: list[str] = []
        self.in_title = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attrs_map = dict(attrs)
        if tag in {"script", "style", "noscript", "svg", "iframe"}:
            self.skip_depth += 1
        if tag == "title":
            self.in_title = True
        if tag == "a":
            self.anchor_depth += 1
            self.anchor_href = attrs_map.get("href") or ""
            self.anchor_text = []
        if tag in {"h1", "h2", "h3", "p", "li", "dt", "dd"}:
            self.parts.append("\n")

    def handle_endtag(self, tag: str) -> None:
        if tag in {"script", "style", "noscript", "svg", "iframe"} and self.skip_depth:
            self.skip_depth -= 1
        if tag == "title":
            self.in_title = False
        if tag == "a" and self.anchor_depth:
            title = " ".join(" ".join(self.anchor_text).split())
            if self.anchor_href and title:
                self.links.append((self.anchor_href, title))
            self.anchor_depth -= 1
            self.anchor_href = ""
            self.anchor_text = []
        if tag in {"h1", "h2", "h3", "p", "li", "dt", "dd"}:
            self.parts.append("\n")

    def handle_data(self, data: str) -> None:
        if self.skip_depth:
            return
        text = " ".join(data.split())
        if not text:
            return
        self.parts.append(text)
        if self.in_title:
            self.title_parts.append(text)
        if self.anchor_depth:
            self.anchor_text.append(text)

    @property
    def title(self) -> str:
        return " ".join(self.title_parts).strip() or "Official American Spaces resource"

    @property
    def text(self) -> str:
        return re.sub(r"\s+", " ", " ".join(self.parts)).strip()


def allowed_url(url: str) -> bool:
    parsed = urlparse(url)
    return parsed.scheme == "https" and parsed.hostname in ALLOWED_HOSTS


def request_url(url: str) -> tuple[int, str, str]:
    global LAST_REQUEST_AT
    wait = PAUSE_SECONDS - (time.monotonic() - LAST_REQUEST_AT)
    if wait > 0:
        time.sleep(wait)
    request = Request(url, headers={"User-Agent": USER_AGENT, "Accept": "text/html,text/plain"})
    try:
        with OPENER.open(request, timeout=12) as response:
            final_url = response.geturl()
            if not allowed_url(final_url):
                raise ValueError("redirected outside the official-source allowlist")
            if response.headers.get_content_type() not in {"text/html", "text/plain"}:
                raise ValueError("response was not an HTML or plain-text page")
            body = response.read(MAX_BYTES + 1)
            if len(body) > MAX_BYTES:
                raise ValueError("response exceeded the 1 MB limit")
            charset = response.headers.get_content_charset() or "utf-8"
            return response.status, final_url, body.decode(charset, errors="replace")
    finally:
        LAST_REQUEST_AT = time.monotonic()


def can_fetch(url: str, cache: dict[str, RobotFileParser | None | object]) -> bool:
    host = urlparse(url).hostname
    if not host or host not in ALLOWED_HOSTS:
        return False
    if host not in cache:
        robots_url = f"https://{host}/robots.txt"
        try:
            status, _, text = request_url(robots_url)
            parser = RobotFileParser()
            parser.set_url(robots_url)
            parser.parse(text.splitlines())
            cache[host] = parser if status == 200 else None
        except HTTPError as error:
            if error.code == 404:
                cache[host] = None
            else:
                print(f"Skip {host}: robots.txt returned HTTP {error.code}", file=sys.stderr)
                cache[host] = ROBOT_DENIED
        except (URLError, TimeoutError, ValueError) as error:
            print(f"Skip {host}: robots.txt unavailable ({error})", file=sys.stderr)
            cache[host] = ROBOT_DENIED
    parser = cache[host]
    if parser is ROBOT_DENIED:
        return False
    return parser is None or parser.can_fetch(USER_AGENT, url)


def split_text(text: str, max_chars: int = 1700) -> list[str]:
    words = text.split()
    chunks: list[str] = []
    current: list[str] = []
    length = 0
    for word in words:
        if length + len(word) + 1 > max_chars and current:
            chunks.append(" ".join(current))
            current = current[-35:]
            length = sum(map(len, current)) + len(current) - 1
        current.append(word)
        length += len(word) + 1
    if current:
        chunks.append(" ".join(current))
    return chunks


def read_existing() -> list[dict]:
    content = OUTPUT.read_text(encoding="utf-8").strip()
    prefix = "export default "
    if not content.startswith(prefix) or not content.endswith(";"):
        raise ValueError(f"{OUTPUT} is not in the expected generated format")
    parsed = json.loads(content[len(prefix):-1])
    return parsed if isinstance(parsed, list) else []


def main() -> int:
    robots: dict[str, RobotFileParser | None | object] = {}
    discovered: list[str] = []

    if can_fetch(SITE_URL, robots):
        try:
            _, site_final, site_html = request_url(SITE_URL)
            parser = PageText()
            parser.feed(site_html)
            for href, label in parser.links:
                target = urljoin(site_final, href)
                if (
                    allowed_url(target)
                    and urlparse(target).hostname != urlparse(SITE_URL).hostname
                    and RELEVANT.search(label)
                ):
                    discovered.append(target)
        except (HTTPError, URLError, TimeoutError, ValueError) as error:
            print(f"Could not inspect the website for source links: {error}", file=sys.stderr)

    print(f"Discovered {len(set(discovered))} allowlisted official link(s) from the website.")
    candidates = list(dict.fromkeys([*discovered, *SEED_URLS]))
    refreshed: dict[str, list[dict]] = {}
    for url in candidates:
        if len(refreshed) >= MAX_PAGES:
            break
        if not allowed_url(url) or urlparse(url).hostname == urlparse(SITE_URL).hostname:
            continue
        if urlparse(url).hostname not in TERMS_APPROVED_HOSTS:
            print(f"Skipped until website terms are reviewed: {url}")
            continue
        if not can_fetch(url, robots):
            print(f"Skipped by robots/access policy: {url}")
            continue
        try:
            _, final_url, html = request_url(url)
        except HTTPError as error:
            print(f"Skipped {url}: HTTP {error.code}")
            continue
        except (URLError, TimeoutError, ValueError) as error:
            print(f"Skipped {url}: {error}")
            continue

        page = PageText()
        page.feed(html)
        if not page.text or not RELEVANT.search(page.text):
            refreshed[final_url] = []
            print(f"No relevant American Spaces text found: {final_url}")
            continue

        chunks = split_text(page.text)
        digest = hashlib.sha256(final_url.encode("utf-8")).hexdigest()[:16]
        refreshed[final_url] = [
            {
                "id": f"web-{digest}-{index}",
                "title": page.title[:160],
                "tags": re.findall(r"[a-z0-9]+", page.title.lower()),
                "text": chunk,
                "source": {
                    "title": page.title[:100],
                    "url": final_url,
                    "verifiedAt": date.today().isoformat(),
                },
                "resources": [],
            }
            for index, chunk in enumerate(chunks)
        ]
        print(f"Retrieved {len(chunks)} text section(s): {final_url}")

    existing = read_existing()
    if not refreshed:
        print("No permitted external source content was retrieved; knowledge-live.js was left unchanged.")
        return 0

    retained = [
        item for item in existing
        if item.get("source", {}).get("url") not in refreshed
    ]
    output = [*retained, *(item for documents in refreshed.values() for item in documents)]
    OUTPUT.write_text(
        "export default " + json.dumps(output, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"Updated {OUTPUT} with {len(output) - len(retained)} retrieved section(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
