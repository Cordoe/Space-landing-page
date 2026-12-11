# American Corner Mtaani

**Create. Connect. Collaborate.**

*A digital gateway to learning, innovation, creativity, and collaboration.*

**[Visit the Live Website](https://ka-0x.github.io/Space-landing-page/)** · **[View GitHub Repository](https://github.com/ka-0x/Space-landing-page)**

---

## About American Corner Mtaani

**American Corner Mtaani** is a vibrant hub for innovation and learning, powered by the **U.S. Embassy Nairobi** and hosted by the **Kenya National Library Service (KNLS)**.

The partnership connects the community with global opportunities, educational resources, technology, and local expertise.

The Corner is guided by three core pillars:

- **Create** — Encouraging creativity, innovation, and hands-on exploration.
- **Connect** — Bringing people together through communities, networks, and opportunities.
- **Collaborate** — Supporting shared learning, projects, and meaningful partnerships.

## About the Project

This repository contains the official website for American Corner Mtaani.

The website serves as a digital entry point for visitors to discover the Corner, explore its programmes, learn about upcoming events, find opportunities to participate, and access relevant contact information.

It is built as a responsive, single-page web experience using standard HTML, CSS, and JavaScript, with an integrated AI-assisted chatbot.

## Features

### Website Experience

- **Six navigable sections:** Home, About, Programs, Events, Visit, and Contact.
- **Interactive homepage:** Full-screen photo carousel with headline content.
- **Slide navigation:** Previous and next controls, clickable navigation indicators, and top navigation.
- **Keyboard navigation:** Arrow-key support for navigating between sections.
- **Touch navigation:** Swipe gestures for mobile visitors.
- **Automatic progression:** Timed slide transitions with an animated progress indicator.
- **Pause controls:** Automatic progression pauses on hover or focus, while the chatbot is open, or when manually paused.
- **Responsive design:** Layouts adapt to mobile, tablet, and desktop screens.
- **Accessibility considerations:** Includes reduced-motion support and accessible interaction labels.

### AI-Assisted Visitor Support

The website includes a floating chatbot interface connected to a separately deployed Cloudflare Worker.

The chatbot helps visitors:

- Discover information about American Corner Mtaani.
- Explore programmes, activities, and opportunities.
- Find answers to common visitor questions.
- Access relevant information through a conversational interface.

### Visitor Information

Dedicated website sections help visitors discover:

- The Corner's mission and offerings.
- Programmes and educational opportunities.
- Events and activities.
- Visiting information.
- Contact details and ways to get involved.

## Technology Stack

| Component                      | Technology         |
| ------------------------------ | ------------------ |
| Frontend structure             | HTML5              |
| Styling and responsive layouts | CSS3               |
| Browser-side interactions      | JavaScript         |
| Chatbot backend                | Cloudflare Workers |
| Version control                | Git                |
| Source repository              | GitHub             |
| Website hosting                | GitHub Pages       |

The frontend is intentionally lightweight and does not require a frontend build system or package installation for basic local development.

## Project Structure

```text
Space-landing-page/
│
├── index.html
│
├── styles.css
│
├── main.js
│
├── chatbot/
│   ├── chatbot.js
│   │
│   └── worker/
│       └── Cloudflare Worker backend
│
└── assets/
    └── Website images and supporting assets
```

The structure above highlights the primary project components. Additional supporting files may be present in the repository.

## Running Locally

The website is a static frontend and can be previewed locally without installing additional frontend dependencies.

### 1. Clone the repository

```bash
git clone https://github.com/ka-0x/Space-landing-page.git
```

### 2. Enter the project directory

```bash
cd Space-landing-page
```

### 3. Start a local development server

If Python 3 is installed:

```bash
python3 -m http.server 8000
```

### 4. Open the website

Visit:

```text
http://localhost:8000
```

**Note:** The chatbot connects to a separately deployed Cloudflare Worker. Running the frontend locally does not automatically start the chatbot backend.

## Deployment

### Frontend

The website is hosted using **GitHub Pages**.

| Resource          | Address                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------ |
| Live website      | [https://ka-0x.github.io/Space-landing-page/](https://ka-0x.github.io/Space-landing-page/) |
| GitHub repository | [https://github.com/ka-0x/Space-landing-page](https://github.com/ka-0x/Space-landing-page) |
| Deployment branch | `main`                                                                                     |

Changes pushed to the deployment branch are published through GitHub Pages. Deployment may take a few minutes.

### Chatbot Backend

The chatbot backend is deployed independently using **Cloudflare Workers**.

Frontend-only changes generally do not require a new Worker deployment. Changes to the Worker source code or configuration must be deployed separately.

## Contributing

Contributions that improve accessibility, usability, responsiveness, reliability, and the overall visitor experience are welcome.

When contributing:

1. Keep changes focused and avoid unrelated modifications.
2. Preserve existing images, content, links, and working interactions unless changes are intentional.
3. Test layouts on both mobile and desktop screen sizes.
4. Verify navigation, buttons, contact actions, and chatbot interactions.
5. Review your Git diff before committing.
6. Never commit API keys, credentials, access tokens, or other sensitive information.

### Suggested Git Workflow

```bash
git checkout -b feature/your-change
git add <files-you-changed>
git commit -m "Describe your changes"
git push -u origin feature/your-change
```

## Project Purpose

The American Corner Mtaani website aims to make learning resources, programmes, events, and opportunities more accessible to the community.

It is more than an informational website: it is a digital connection between American Corner Mtaani and the people it serves.

---

---
**American Corner Mtaani**
*Create. Connect. Collaborate.*
