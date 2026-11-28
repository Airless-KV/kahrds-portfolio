# Kahrd's Portfolio

[![Live Site](https://img.shields.io/badge/Live_Site-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://kahrds-portfolio.vercel.app)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: All Rights Reserved](https://img.shields.io/badge/License-All%20Rights%20Reserved-lightgrey?style=for-the-badge)](#copyright)

Personal developer portfolio for **Sebastian Kahrd D. Viriña**, built with **HTML5**, **CSS3** custom properties, and vanilla **JavaScript**. Features a dual layout and color-scheme switcher—including an interactive **Retro Terminal** mode with CRT scanline aesthetics.

🔗 **Live Preview:** [kahrds-portfolio.vercel.app](https://kahrds-portfolio.vercel.app)

---

## Preview

| Light Mode | Dark Mode | Retro Terminal Mode |
| :---: | :---: | :---: |
| ![Light Mode](images/1w.png) | ![Dark Mode](images/2w.png) | ![Retro Terminal Mode](images/3w.png) |

---

## Key Features

- **Dual Layout & Theme Architecture**:
  - Switch between **Normal** and **Retro Terminal** (`VT323` CRT display) layouts.
  - Toggle color schemes across **Light / Dark** (Normal mode) and **Green / Amber** phosphor palettes (Terminal mode), persisted via `localStorage`.
- **Professional / Leisure Mode Switcher**: Interactive `[ PROFESSIONAL_MODE ]` and `[ LEISURE_MODE ]` track toggle showcasing academic/technical background vs. personal hardware and gaming interests.
- **Core Sections**:
  - Hero banner with ASCII name art and social links (GitHub, Facebook, Discord).
  - Skills grid (Devicon stack badges + soft skills) and terminal-styled personal info card.
  - Academic History flowchart timeline.
  - Project showcase cards with multi-frame CSS image sliders.
  - Direct `mailto:` contact section.

---

## Project Structure

```text
kahrds-portfolio/
├── index.html      # Page markup and content sections
├── style.css       # Light/Dark & CRT Terminal theme variables, layout & animations
├── script.js       # Theme/layout persistence, mode switcher & form handler
└── images/         # Avatar, project previews, and mode screenshots
```

---

## Running Locally

No build tools or package installation required—serve the static files directly:

```bash
git clone https://github.com/Airless-KV/kahrds-portfolio.git
cd kahrds-portfolio
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## Copyright

&copy; 2026 Sebastian Kahrd D. Viriña. All rights reserved.
