<div align="center">

<img src="assets/banner-ayush-portfolio.svg" alt="ayush-portfolio — Obsidian / Neural Interactive Developer Portfolio" width="100%" />

<br /><br />

[![Live Site](https://img.shields.io/badge/Live-GitHub_Pages-111522?style=flat-square&labelColor=090B12&logo=githubpages&logoColor=22D3EE)](https://ayush-justdev.github.io/ayush-portfolio/)
[![HTML5](https://img.shields.io/badge/Markup-HTML5-111522?style=flat-square&labelColor=090B12&logo=html5&logoColor=8B5CF6)](index.html)
[![CSS3 Motion](https://img.shields.io/badge/Motion-CSS3_%2B_3D_Tilt-111522?style=flat-square&labelColor=090B12&logo=css3&logoColor=22D3EE)](css/animations.css)
[![Vanilla JS](https://img.shields.io/badge/Logic-ES6_%2B_Canvas_2D-111522?style=flat-square&labelColor=090B12&logo=javascript&logoColor=8B5CF6)](js/background.js)

<p>
  <a href="#workstation-experience">Experience</a> &nbsp;&middot;&nbsp;
  <a href="#project-stage-gallery">Stage Gallery</a> &nbsp;&middot;&nbsp;
  <a href="#architecture-and-modules">Architecture</a> &nbsp;&middot;&nbsp;
  <a href="#technology-and-preview">Local Preview</a> &nbsp;&middot;&nbsp;
  <a href="#limitations-and-roadmap">Roadmap</a>
</p>

</div>

---

**`ayush-portfolio`** is a zero-build developer portfolio built for **Ayush Thakur** (B.Tech Computer Science & AI, VIT Pune) using **Semantic HTML5, CSS3 custom properties, Canvas 2D, and Vanilla ES6 JavaScript**. Styled with an **After Dark** obsidian-and-crimson interface (`#08090D`, `#101117`, `#E62435`, `#8B5CF6`) and documented in the **NEURAL / OBSIDIAN** repository system, it pairs expressive typography (`Barlow Condensed` + `Sora` + `JetBrains Mono`) with pointer-responsive interactions, accessible native dialogs, and live project inspection without bundler overhead.

- **Live Hosted Portfolio:** [ayush-justdev.github.io/ayush-portfolio](https://ayush-justdev.github.io/ayush-portfolio/)

---

## Workstation Experience

Organized around **8 semantic page sections** (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#experience`, `#contact`, and `footer`):

| Interface Layer | Implemented Behavior | Verified Source |
| :--- | :--- | :--- |
| **Kinetic Hero & Swinging Illustration** | `Barlow Condensed` hero typography (`AYUSH THAKUR`), masked baseline text reveal (`wordSliceIn`), faint 8-spoke hero SVG web, and a pendulum-animated side SVG figure (`#hero-swinger`) with pointer parallax | `index.html`, `css/animations.css` |
| **Ambient Canvas & Motion Control** | Scroll-reactive crimson and violet ambient lighting, pointer spotlight, minimal atmospheric particles, Spider-Sense ripples, hidden-tab pause, and `.motion-paused` WCAG 2.2.2 toggle | `js/background.js`, `js/app.js` |
| **3D Tilt, Magnetic CTAs & Precision Cursor** | Pointer-tracked crimson/violet border spotlights, subtle 3D card perspective (`--rx`/`--ry`), damped `.magnetic-cta` buttons, and a desktop-only `.spider-cursor` reticle (disabled on touch devices) | `js/app.js`, `css/components.css` |
| **Project Carousel & Native Dialog** | Featured switcher between **SpotOnJalgaon** and **AgriSmart** plus compact cards for **AURORA LEDGER** and **PETH — Pune Metro** backed by `<dialog closedby="any">` architecture modals | `js/projects.js`, `css/components.css` |
| **`AYUSH_SHELL v3.0` CLI** | Interactive developer terminal (`help`, `about`, `skills`, `projects`, `education`, `experience`, `status`, `theme`, `date`, `clear`, `` ` `` focus shortcut, command history) | `js/terminal.js` |
| **Theme, Education Spine & Web Audio SFX** | Dark/Light persistence (`localStorage`), vertical education timeline preserving **150th Rank in ST Category — All Maharashtra** and **83.18%** diploma record, `.toast` alerts, `mailto:` form, and Web Audio synthesizer | `index.html`, `js/app.js`, `js/sound.js` |

> [!NOTE]
> `components/ui/path-drawing-portfolio-hero.tsx` is kept in the repository as an unreferenced TSX design reference and is not loaded or executed by the live static portfolio.

---

## Project Stage Gallery

Verified screenshots and vector interface cards presented inside the portfolio showcase (`assets/images/`):

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/images/spoton_hero.png" alt="SpotOnJalgaon Web Interface" width="100%" /><br />
      <sub><strong>SpotOnJalgaon</strong> — Live Venue Discovery Platform</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/images/aurora_admin_dark.png" alt="AURORA LEDGER Compliance Admin Console" width="100%" /><br />
      <sub><strong>AURORA LEDGER</strong> — Compliance Studio (Dark Mode)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/images/peth_transit_view.svg" alt="PETH Pune Metro Transit Card" width="100%" /><br />
      <sub><strong>PETH — Pune Metro</strong> — Corridor &amp; Audio Pacing View</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/images/agrismart_dashboard.jpg" alt="AgriSmart Mobile Dashboard" width="100%" /><br />
      <sub><strong>AgriSmart</strong> — Material 3 Android Dashboard</sub>
    </td>
  </tr>
</table>

<details>
<summary><strong>Additional Stage Visuals (Legal Hold Portal, Receipts Verifier, Library Search &amp; Crop Guidance)</strong></summary>
<br />
<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/images/aurora_user_hold_dark.png" alt="AURORA LEDGER User Legal Hold Portal" width="100%" /><br />
      <sub><strong>AURORA LEDGER</strong> — Subject Portal &amp; Legal Hold View</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/images/peth_receipts_view.svg" alt="PETH Receipts View" width="100%" /><br />
      <sub><strong>PETH Pune</strong> — Grounded vs. Ungrounded Receipts</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/images/spoton_library_search.png" alt="SpotOnJalgaon Library Search" width="100%" /><br />
      <sub><strong>SpotOnJalgaon</strong> — Category Discovery Filters</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/images/agrismart_crop_recommend.jpg" alt="AgriSmart Crop Recommendation Screen" width="100%" /><br />
      <sub><strong>AgriSmart</strong> — Rule-Based Crop Suitability Screen</sub>
    </td>
  </tr>
</table>
</details>

---

## Architecture and Modules

```mermaid
flowchart LR
    HTML["index.html\n8 Sections · Swinging SVG · Native &lt;dialog&gt;"] --> Styles["css/\nmain · components · animations"]
    HTML --> App["js/app.js\nTheme · Motion · 3D Tilt · Magnetic CTAs"]
    HTML --> Canvas["js/background.js\nCanvas 2D Atmosphere & Spider-Sense"]
    HTML --> Projects["js/projects.js\nCarousel Switcher & Architecture Modal"]
    HTML --> Shell["js/terminal.js\nAYUSH_SHELL v3.0 CLI"]
    HTML --> Audio["js/sound.js\nWeb Audio SFX Engine"]
```

---

## Technology and Preview

- **Stack:** Semantic HTML5 (`index.html`), Layered CSS3 (`css/main.css`, `css/components.css`, `css/animations.css`), Vanilla ES6 JavaScript (`js/app.js`, `js/background.js`, `js/projects.js`, `js/terminal.js`, `js/sound.js`).
- **Zero-Build Static Preview:** No `npm install`, bundler, or `.env` file required:

```bash
git clone https://github.com/ayush-justdev/ayush-portfolio.git
cd ayush-portfolio
python -m http.server 4173
# Open http://localhost:4173/
```

<details>
<summary><strong>Directory Structure (ayush-portfolio/)</strong></summary>

```text
ayush-portfolio/
├── index.html                        # Static portfolio (8 semantic sections)
├── README.md                         # Project documentation
├── .gitignore                        # OS, IDE, log & env rules
├── assets/
│   ├── banner-ayush-portfolio.svg    # NEURAL / OBSIDIAN repository banner
│   └── images/                       # Verified screenshots & architecture diagrams
├── css/                              # main.css, components.css, animations.css
├── js/                               # app.js, background.js, projects.js, terminal.js, sound.js
└── components/ui/
    └── path-drawing-portfolio-hero.tsx # Legacy TSX reference (unloaded at runtime)
```

</details>

---

## Limitations and Roadmap

- **Current Status:** Verified with `node --check` across all `5` JavaScript modules and inspected in headless Chromium across `1920×1080`, `1366×768`, `768×1024`, and `375×812` with `0` console errors, `0` broken images (`12/12` loaded), and `0` horizontal overflow.
- **Limitation:** External Google Fonts (`Barlow Condensed`, `Sora`, `JetBrains Mono`) require internet access; system font stacks act as an automatic fallback. The contact form opens a `mailto:` client draft (`a2311thakur@gmail.com`) rather than posting to a backend server.
- **Future Scope:** Add a static OpenGraph preview image (`og:image`), wire optional serverless form submission if a backend endpoint is added, and automate Playwright/Lighthouse CI checks on push.

---

## Author and Credits

- **Author:** Ayush Thakur ([`@ayush-justdev`](https://github.com/ayush-justdev)) — B.Tech Computer Science & AI, VIT Pune
- **License:** No open-source `LICENSE` file is currently present in this repository.
