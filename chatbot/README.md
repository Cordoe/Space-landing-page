# American Spaces chatbot

The website is static GitHub Pages, so the browser never receives an AI credential. A separate Cloudflare Worker serves `/api/chat` and calls Cloudflare Workers AI through its private `AI` binding. The model is `@cf/meta/llama-3.3-70b-instruct-fp8-fast`; Cloudflare currently lists zero data retention for that model and a 10,000-Neuron daily free allocation for Workers AI. The chat UI includes the model's required “Built with Llama” attribution. Quotas, model availability, and pricing can change.

## Deploy the chat API

1. Install Node.js/npm if needed, then create/sign in to a Cloudflare account with Workers AI enabled.
2. From `chatbot/worker`, run `npx wrangler login`, then `npx wrangler deploy`.
3. Copy the resulting `https://…workers.dev` URL and set `window.AMERICAN_SPACES_CHAT_API_URL` in `chatbot/config.js` to `https://…workers.dev/api/chat`.
4. If the website is served from a different origin, update `ALLOWED_ORIGINS` in `wrangler.toml` to the exact site origin(s), without a trailing slash. Deploy the Worker again after changing it.
5. Commit and push the chatbot files and the public API URL in `chatbot/config.js` to the existing GitHub Pages branch. The AI binding is configured by Wrangler; no API key or secret is placed in the website.

For local development, serve the repository root at `http://localhost:8000` or `http://127.0.0.1:8000`, use `npx wrangler dev` from `chatbot/worker`, and point `chatbot/config.js` to the local Worker endpoint shown by Wrangler. Workers AI has no local simulator: Wrangler's remote binding makes real inference requests against Cloudflare, which count toward account limits/usage.

The chat stays in browser memory only and is discarded on page reload or reset. The Worker does not persist conversation content or log prompts. It applies request-size, history-length, input-length, CORS, and best-effort per-isolate rate limits; Cloudflare's own Workers AI limits also apply. The browser warns visitors not to send sensitive information.

## Knowledge sources and refresh

`worker/src/knowledge-curated.js` contains facts checked against the public American Corner Mtaani website. Answers include links to the source records used; related official resources are shown separately. The assistant must say when it cannot verify a specific local offering and may still answer general questions without presenting them as American Spaces facts.

`worker/src/knowledge-live.js` is an optional generated snapshot. To refresh it, run:

```sh
python3 chatbot/worker/refresh-knowledge.py
```

The updater starts with the site's public page and has a small allowlist of official U.S. government/American English hosts. It fetches only hosts explicitly marked in `TERMS_APPROVED_HOSTS` after their terms have been reviewed; currently that is only this project's GitHub Pages host. For approved hosts it checks `robots.txt`, uses a low request rate, caps response size, and skips forbidden, inaccessible, or irrelevant pages. It never bypasses access controls. A `403`, `429`, `5xx`, or robots-fetch failure is skipped; a missing robots file is treated as no published robots rules. If no permitted external content is retrieved, it leaves the existing snapshot unchanged. Run the updater periodically and redeploy the Worker to publish an updated snapshot; GitHub Pages itself cannot run a scheduled crawler.

During implementation, the U.S. Embassy Kenya and American Spaces government pages returned access errors, and EducationUSA's `robots.txt` could not be retrieved. Those pages are therefore not represented as crawled knowledge. The existing curated information is based on the site's own publicly visible content; no external crawl is claimed for blocked sources.

## Verify the deployment

- `https://…workers.dev/healthz` reports the model and number of loaded knowledge documents.
- Send a test message through the deployed site's chat. A missing API URL or unavailable Worker is reported to the visitor instead of returning a canned answer.
- Verify the active `ALLOWED_ORIGINS` list and review Cloudflare's AI usage dashboard before public launch.
