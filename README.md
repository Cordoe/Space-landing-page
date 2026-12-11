# American Corner Mtaani – Landing Page

A responsive, single-page landing site for **American Corner Mtaani** (Kenya National Library Service, Maktaba Kuu, Nairobi). It is plain HTML, CSS and JavaScript, with no build step and no dependencies to install.

## Features

- Six slides: Home, About, Programs, Events, Visit, Contact
- Home slide is a full-screen photo carousel with headline text over each picture
- Slides advance automatically (12 s for Home, 7 s for the rest) with an animated progress dot
- Back / Next buttons, clickable dots and top navigation, arrow-key and swipe support
- Auto-advance pauses on hover or focus, while the chatbot is open, or via the Pause button
- Floating American Spaces AI assistant backed by a separately deployed Cloudflare Worker
- Red, white and blue (American flag) palette, with a dark-mode variant
- Mobile-friendly layout, reduced-motion support

## Project structure

```
american-corner-mtaani/
├── index.html              # Page markup (all six slides, nav, chatbot)
├── css/
│   └── styles.css          # All styling, colour tokens, responsive + dark mode
├── js/
│   └── main.js             # Slideshow, hero carousel, chatbot logic
├── assets/
│   ├── images/             # Hero photos and logo
│   └── icons/
│       └── favicon.svg
├── README.md
└── .gitignore
```

## Run locally

**Option 1 – open the file:** double-click `index.html`.

**Option 2 – local server (recommended):**

```bash
cd american-corner-mtaani
python3 -m http.server 8000
# then open http://localhost:8000
```

An internet connection is needed only to load the Google Fonts (Barlow Condensed and Inter). Without it the page falls back to system fonts.

## Publish on GitHub Pages

```bash
cd american-corner-mtaani
git init
git add .
git commit -m "Add American Corner Mtaani landing page"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Then in the repository go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.

## Customise

- **Placeholders:** search `index.html` for text in `[square brackets]` (event names, dates, email, phone/WhatsApp, social handles) and replace it.
- **Photos:** replace the files in `assets/images/` (keep the names, or update the `<img>` tags in the Home section). Landscape photos of about 1500 px wide work best.
- **Slide timing:** edit `DUR` (default slides) and `durFor` (Home slide) at the top of `js/main.js`; the hero photo interval is the `4000` in `sched()`.
- **Chatbot setup, deployment, and knowledge refresh:** see [`chatbot/README.md`](chatbot/README.md).
- **Colours:** change the variables at the top of `css/styles.css` (`--navy`, `--red`, etc.).
- **Contact form:** the form is a front-end demo and does not send messages. Connect it to a service such as Formspree or your own backend.

## Photo credits

Check that you have permission to use every photo in `assets/images/` before publishing. The computer photo from the VOA report and the library photo were found online; replace them with photos you own or have licensed if you are unsure.
