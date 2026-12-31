# 🎨 Chromify — AI Color Palette Generator

[![HTML5](https://img.shields.io/badge/HTML5-Structure-orange?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Styling-blue?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

A responsive, modern **AI-inspired Color Palette Generator** built with **Vanilla HTML5, CSS3, and JavaScript** featuring smart keyword/theme generation, color harmony rules, WCAG contrast checking, image color extraction, live UI previews, and multi-format exports.

---

## 🌐 Live Demo

🚀 **Visit Website:** [Chromify — AI Color Palette Generator](https://chromify-ai-palette-generator.netlify.app/)

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Technologies Used](#-technologies-used)
- [Project Structure](#-project-structure)
- [Run Locally](#-run-locally)
- [Deployment](#-deployment)
- [Future Improvements](#-future-improvements)
- [License](#-license)
- [Author](#-author)

---

## 📌 Overview

**Chromify** helps developers and UI/UX designers generate, inspect, and export balanced 5-color palettes without external frameworks or build tools.

Every interaction runs client-side with instant visual feedback: lock favorite swatches, generate palettes from natural theme keywords (like `coffee shop` or `neon cyberpunk`) or base HEX codes, extract dominant colors from uploaded images using k-means clustering, check WCAG contrast ratios in real time, preview palettes on live UI components, and export to CSS, Tailwind, JSON, or PNG.

---

## ✨ Features

- 🎨 **Instant 5-Color Palette Generator:** Generate harmonious or random 5-color palettes with a single click or by pressing `Space`.
- 🔒 **Color Locking:** Lock individual swatches to preserve them while regenerating the remaining colors.
- 🧠 **Smart Palette Engine & Harmony Modes:** Enter theme keywords (e.g., `coffee shop`, `ocean`, `retro 80s`, `neon cyberpunk`), color families, or a base HEX code (e.g., `#2563EB`) with `Analogous`, `Complementary`, `Triadic`, `Split Complementary`, `Tetradic`, and `Monochromatic` harmony modes.
- 🖼️ **Image Color Extraction:** Upload any image to extract 5 dominant, luminance-sorted colors directly in the browser via HTML5 Canvas k-means clustering.
- ♿ **WCAG Contrast & Accessibility Checker:** Displays real-time contrast ratios and pass/warning indicators on every swatch.
- 🔍 **Color Info, Psychology & Similar Colors Modal:** Click any swatch to view HEX, RGB, HSL, WCAG contrast, color psychology meaning, recommended use cases, and visually similar shades.
- 🖥️ **Live UI Preview Mode:** Test the active palette applied directly to a sample navbar, hero section, buttons, and feature cards.
- ⚖️ **Side-by-Side Palette Comparison:** Compare your active palette against any saved palette with an average text-readability verdict.
- 🌈 **Gradient Generator:** Preview live animated `Linear` and `Radial` gradients from your palette and copy the CSS with one click.
- ⏪ **Undo / Redo & Shareable URL State:** Navigate palette history with Undo/Redo buttons or browser Back/Forward, and share palettes via `?palette=` query parameters.
- 💾 **Saved Palettes (`LocalStorage`):** Bookmark favorite palettes locally, reapply them anytime, or clear them with confirmation.
- 📦 **Multi-Format Export:** Copy CSS custom properties or Tailwind CSS config, or download `.json` and `.png` palette cards.
- 🌗 **Light & Dark Mode + Reduced Motion Support:** Smooth theme switching persisted in `LocalStorage` and full `@media (prefers-reduced-motion: reduce)` support.

---

## 📸 Screenshots

### Home Page (Light Mode)
![Chromify Light Mode](screenshots/home.png)

### Dark Mode
![Chromify Dark Mode](screenshots/dark-mode.png)

### Color Info & Psychology Modal
![Chromify Color Info Modal](screenshots/color-info.png)

### Live UI Preview Mode
![Chromify UI Preview Modal](screenshots/ui-preview.png)

### Mobile Responsive View
![Chromify Mobile View](screenshots/mobile.png)

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic structure, accessible modals, and Canvas API integration |
| **CSS3** | Custom properties, Grid/Flexbox responsive layout, animations, and dark mode |
| **Vanilla JavaScript (ES6+)** | Modular color math, k-means image extraction, history, and DOM state |
| **Font Awesome 6** | Crisp vector iconography across controls, modals, and swatches |
| **Google Fonts (Urbanist)** | Clean geometric sans-serif typography |
| **Web Storage & History APIs** | Persistent saved palettes, theme preference, and shareable URLs |

---

## 📂 Project Structure

```text
Chromify-Ai-Palette-Generator/
│
├── index.html                  # Main application markup
├── LICENSE                     # MIT License
├── README.md                   # Project documentation
│
├── assets/
│   └── favicon.svg             # Custom Chromify SVG favicon
│
├── screenshots/                # Desktop, modal, dark-mode, and mobile screenshots
│   ├── home.png
│   ├── dark-mode.png
│   ├── color-info.png
│   ├── ui-preview.png
│   └── mobile.png
│
├── css/
│   ├── main.css                # Design tokens, base typography, grid & footer
│   ├── components.css          # Cards, swatches, buttons, modals & responsive rules
│   ├── animations.css          # Ripples, transitions & prefers-reduced-motion
│   └── darkmode.css            # Dark theme variable & component overrides
│
└── js/
    ├── accessibility.js        # Luminance, contrast text & WCAG ratio math
    ├── app.js                  # Theme toggle & button ripple effects
    ├── color-info.js           # Color details modal & HSL similarity engine
    ├── color-mapper.js         # Predefined themes, color families & synonyms
    ├── color-name.js           # Nearest human-readable color name matcher
    ├── color-search.js         # Autocomplete dropdown & theme detection badge
    ├── compare.js              # Side-by-side palette contrast comparison modal
    ├── export.js               # CSS, Tailwind, JSON & PNG export handlers
    ├── gradient.js             # Linear/radial gradient preview & CSS copy
    ├── harmony.js              # HEX/HSL conversions & color harmony generator
    ├── history.js              # Undo/Redo stack & URL query state sync
    ├── image-extractor.js      # Canvas pixel sampling & k-means color extraction
    ├── palette.js              # Core palette state, shortcuts & swatch rendering
    ├── psychology.js           # Hue-based color psychology meanings & use cases
    ├── storage.js              # LocalStorage persistence for saved palettes
    ├── theme-generator.js      # Keyword parsing & contextual theme routing
    └── ui-preview.js           # Live UI component sandbox modal
```

---

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/rrrsahil/Chromify-Ai-Palette-Generator.git
cd Chromify-Ai-Palette-Generator
```

### 2. Start a local static server

Using Python:

```bash
python -m http.server 8000
```

Or using Node.js:

```bash
npx serve .
```

Open your browser and visit `http://localhost:8000` (or the port shown in your terminal).

---

## 🌐 Deployment

Chromify is a zero-build static web application and can be deployed in seconds:

- **Netlify:** Drag and drop the project folder into Netlify Drop, or connect the GitHub repository with an empty build command and `/` publish directory.
- **GitHub Pages:** Go to **Settings → Pages**, select the `main` branch and `/ (root)` folder, and save.
- **Vercel:** Import the GitHub repository as a static site (no build command or framework preset required).

---

## 🔮 Future Improvements

- 🎨 **Color Blindness Simulator:** Preview palettes under Protanopia, Deuteranopia, and Tritanopia filters.
- 🔀 **Drag-and-Drop Swatch Reordering:** Reorder palette colors directly via pointer drag or keyboard controls.
- 📤 **SVG & SCSS Export Formats:** Add downloadable SVG swatch cards and SCSS variable exports.
- 🎚️ **Per-Swatch Hue/Saturation/Lightness Sliders:** Fine-tune individual colors inline without leaving the main grid.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Alok Pandit**

- GitHub: [@rrrsahil](https://github.com/rrrsahil)

---

If you find this project useful, consider giving it a ⭐ on GitHub!
