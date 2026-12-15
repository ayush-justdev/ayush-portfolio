# Personal Developer Portfolio (`ayush-portfolio`)

> Interactive Obsidian / Neural Portfolio Built with Semantic HTML5, CSS3 & Vanilla JavaScript

[![HTML5](https://img.shields.io/badge/Markup-HTML5-111522?style=flat-square&labelColor=090B12&logo=html5&logoColor=8B5CF6)](index.html)
[![CSS3](https://img.shields.io/badge/Styling-CSS3_Motion-111522?style=flat-square&labelColor=090B12&logo=css3&logoColor=22D3EE)](css/main.css)
[![Vanilla JS](https://img.shields.io/badge/Logic-ES6_JavaScript-111522?style=flat-square&labelColor=090B12&logo=javascript&logoColor=8B5CF6)](js/app.js)
[![Zero Dependencies](https://img.shields.io/badge/Runtime-Zero_Frameworks-111522?style=flat-square&labelColor=090B12&color=22D3EE)](js/background.js)

---

## Overview

**`ayush-portfolio`** is a static, zero-build personal engineering portfolio for **Ayush Thakur** (B.Tech Computer Science & AI, VIT Pune). It showcases core software, database, Android, and web projects in an interactive workstation layout—without relying on heavy frontend frameworks or third-party animation runtimes.

---

## Key Features

### Implemented Capabilities
- **Choreographed Hero Introduction (`index.html`, `css/animations.css`, `js/app.js`):** Inline SVG stroke-dashoffset draw-in centerpiece (`"AYUSH THAKUR"`), staggered identity reveal, click-to-replay SVG container, and instant static fallback when `prefers-reduced-motion: reduce` is enabled.
- **Interactive Canvas 2D Coordinate Grid (`js/background.js`):** Renders a responsive geometric grid, subtle node constellation, pointer crosshair tracking on desktop fine-pointer devices, click ripples, and automatic pause when tabs become hidden (`visibilitychange`).
- **Accessible Motion & Theme Controls (`js/app.js`):** Top-bar and mobile-drawer switches for Dark/Light theme (`localStorage` + `prefers-color-scheme`) and a WCAG-friendly ambient motion pause toggle (`.motion-paused`).
- **Multi-Project Showcase & Native `<dialog>` Modal (`js/projects.js`):** Interactive switcher across **AURORA LEDGER**, **PETH — Pune Metro**, **SpotOnJalgaon**, and **AgriSmart**, complete with keyboard/drag-enabled 3D carousels and native `<dialog closedby="any">` architecture inspection modals (plus outside-click fallback).
- **Embedded Developer Console (`AYUSH_SHELL` in `js/terminal.js`):** Inline CLI supporting `help`, `about`, `skills`, `projects`, `education`, `contact`, `status`, `matrix`, `theme`, `date`, `clear`, `ArrowUp`/`ArrowDown` history, quick-run chips, and global `` ` `` focus shortcut.
- **Opt-In Web Audio Feedback (`js/sound.js`):** Synthesizes subtle click, hover, action, and key tones via the browser Web Audio API without external audio files.

### Partial / Unwired Items Noted
- `components/ui/path-drawing-portfolio-hero.tsx` is stored as a standalone TSX design reference and is not executed by the static HTML/JS site.

---

## Technology Stack

| Layer | Verified Technology | Files |
| :--- | :--- | :--- |
| **Structure** | Semantic HTML5 | `index.html` (landmarks, responsive nav drawer, native `<dialog>`) |
| **Styling & Motion** | CSS3 Custom Properties & Keyframes | `css/main.css`, `css/components.css`, `css/animations.css` |
| **Interactivity** | Vanilla ES6 JavaScript | `js/app.js`, `js/background.js`, `js/projects.js`, `js/terminal.js`, `js/sound.js` |
| **Assets & Fonts** | SVG Vectors, PNG/JPG Captures, Google Fonts | `assets/images/*.svg`, `assets/images/*.png`, `assets/images/*.jpg` |

---

## Project Architecture

```mermaid
flowchart LR
    HTML["index.html\nLandmarks · 3D Stage · Native &lt;dialog&gt;"] --> Styles["css/\nmain · components · animations"]
    HTML --> App["js/app.js\nTheme · Motion Toggle · Scroll Reveal · Nav"]
    HTML --> Canvas["js/background.js\nCanvas 2D Grid & Particles"]
    HTML --> Projects["js/projects.js\nShowcase Switcher & Carousel Modal"]
    HTML --> Shell["js/terminal.js\nAYUSH_SHELL CLI Emulator"]
    HTML --> Audio["js/sound.js\nWeb Audio Synthesizer"]
```

---

## Project Structure

```text
ayush-portfolio/
├── index.html                        # Complete single-page static portfolio
├── README.md                         # Project documentation
├── .gitignore                        # OS, editor, log, and local env ignore rules
├── css/
│   ├── main.css                      # Obsidian/Light color tokens & ambient gradients
│   ├── components.css                # Navigation, project stage, terminal, modal & responsive rules
│   └── animations.css                # Stroke keyframes, scroll reveals & reduced-motion fallbacks
├── js/
│   ├── app.js                        # Theme manager, motion pause, scroll spy & mobile drawer
│   ├── background.js                 # Canvas 2D coordinate grid & particle constellation
│   ├── projects.js                   # 4-project data model, 3D carousel & modal details
│   ├── terminal.js                   # Interactive AYUSH_SHELL emulator
│   └── sound.js                      # Optional Web Audio API synthesizer
├── assets/
│   └── images/                       # Project preview SVGs (AURORA/PETH) & app screenshots (SpotOn/AgriSmart)
└── components/ui/
    └── path-drawing-portfolio-hero.tsx # Standalone React + Motion reference snippet (unused at runtime)
```

---

## Installation and Setup

No package manager installation, bundler, or `.env` configuration is required.

```bash
git clone https://github.com/ayush-justdev/ayush-portfolio.git
cd ayush-portfolio
```

---

## Running the Project

Serve the root directory over a local static HTTP server (recommended over `file://` for clean relative paths):

```bash
python -m http.server 4173
# or: npx serve .
```

Then open `http://localhost:4173/` in any modern browser.

---

## Visual Previews (Project Showcase Assets)

Verified assets included inside `assets/images/` for the portfolio project stage:

| AgriSmart Dashboard Preview | SpotOnJalgaon Platform Preview |
| :---: | :---: |
| ![AgriSmart Showcase](assets/images/agrismart_dashboard.jpg) | ![SpotOnJalgaon Showcase](assets/images/spoton_hero.png) |

---

## Current Status and Limitations

- **Status:** Complete static developer portfolio ready for static hosting (such as GitHub Pages).
- **Limitations:**
  - External Google Fonts CDN requires internet access for `Inter` / `Space Grotesk` / `JetBrains Mono` (system fallbacks handle offline viewing).

---

## Future Improvements

- Enable **GitHub Pages** deployment (`https://ayush-justdev.github.io/ayush-portfolio/`) and add OpenGraph `og:image` / `og:url` metadata.
- Add keyboard `Enter`/`Space` replay on the hero SVG container and automated Lighthouse / accessibility CI checks.

---

## Author and Credits

- **Author:** Ayush Thakur ([`@ayush-justdev`](https://github.com/ayush-justdev)) — B.Tech Computer Science & AI, VIT Pune

---

## License

No open-source `LICENSE` file is currently present in this repository.
