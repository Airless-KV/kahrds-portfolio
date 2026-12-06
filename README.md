# Kahrd's Portfolio

[![Live Site](https://img.shields.io/badge/Live_Site-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://kahrds-portfolio.vercel.app)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: All Rights Reserved](https://img.shields.io/badge/License-All%20Rights%20Reserved-lightgrey?style=for-the-badge)](#copyright)

Personal developer portfolio for **Sebastian Kahrd D. Viriña**, built with **HTML5**, **CSS3** custom properties, and vanilla **JavaScript**. Features a dual layout and color-scheme switcher—including an interactive **Retro Terminal** mode with CRT scanline aesthetics and a built-in command shell.

🔗 **Live Preview:** [kahrds-portfolio.vercel.app](https://kahrds-portfolio.vercel.app)

---

## Preview

| Light Mode | Dark Mode | Retro Terminal Mode |
| :---: | :---: | :---: |
| ![Light Mode](images/1w.png) | ![Dark Mode](images/2w.png) | ![Retro Terminal Mode](images/3w.png) |

---

## Key Features

- **Dual Layout & Theme Architecture**:
  - Switch between **Normal** and **Retro Terminal** (CRT scanline aesthetic) layouts.
  - Toggle color schemes across **Light / Dark** (Normal mode) and **Green / Amber** phosphor palettes (Terminal mode), persisted via `localStorage`.
- **Interactive Hero Mini-Shell**:
  - Expandable CLI bar supporting commands (`help`, `whoami`, `neofetch`, `skills`, `projects`, `pro`, `leisure`, `theme <light|dark|green|amber>`, `goto <section>`, `open <project>`, `email`, `clear`) with `Tab` autocomplete, Up/Down command history, and clickable quick chips.
- **Professional / Leisure Mode Switcher**:
  - Interactive `[ PROFESSIONAL_MODE ]` and `[ LEISURE_MODE ]` toggle highlighting C# game dev & Linux engineering credentials alongside Linux distro-hopping, desktop tweaking, and 3D world-building interests.
- **Skills, Personal Info & Academic Flowchart**:
  - 13 Devicon skill badges (`C#`, `.NET`, `Godot`, `Unity`, `Python`, `Java`, `Linux`, `Bash`, `SQLite`, `HTML5`, `CSS3`, `JavaScript`, `Git`) with dark/terminal contrast adaptation, soft skills, personal info card, and LSPU-SPCC academic timeline.
- **Filterable Project Showcase, Carousels & Lightbox**:
  - Category filters (`All`, `Games & 3D`, `Linux & Systems`, `Web`, `Upcoming`), interactive image carousels with prev/next controls, and a click-to-zoom lightbox featuring **OpenChamber**, **PolySnake**, **Touchscreen Deadzone Filter**, **Lagim**, **Portfolio Site**, and **Coming Soon...**.
- **Contact Section**:
  - One-click email copy (`sebastiankahrdvirina@gmail.com`) and validated `mailto:` contact form.

---

## Project Structure

```text
kahrds-portfolio/
├── index.html          # Page markup, sections, and project showcase
├── style.css           # Light/Dark & CRT Terminal theme variables, layout & responsive rules
├── script.js           # Theme persistence, shell CLI, sliders, filters & contact form
├── README.md           # Project overview and previews
└── images/
    ├── me.png          # Profile avatar
    ├── Gear-icon.png   # Favicon
    ├── 1w.png / 2w.png / 3w.png  # Light, Dark, and Retro Terminal previews
    ├── lagim-*.png     # Lagim screenshots
    └── projects/       # OpenChamber, PolySnake, and Touchscreen Deadzone Filter assets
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
