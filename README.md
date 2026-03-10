# Chromify - AI Palette Generator

Chromify is a premium, modern, AI-powered color palette generator built entirely with Vanilla HTML, CSS, and JavaScript. Inspired by modern SaaS design tools like Figma, Linear, and Stripe, Chromify offers high-fidelity animations, a sleek UI, and a suite of powerful color tools for developers and designers alike.

![Chromify UI](assets/images/preview.png)

## Features

- **Random Palette Generation**: Instantly generate beautiful 5-color palettes.
- **Lock Colors**: Preserve specific colors while regenerating the rest of the palette.
- **Accessibility Checker**: Integrated WCAG contrast checker ensuring your text is readable against generated backgrounds.
- **Gradient Generator**: Create linear and radial gradients natively from your generated palette.
- **Export Options**: Quickly export your palette to CSS variables, JSON, or download as a PNG image.
- **Local Storage Saves**: Save favorite palettes directly to your browser for later use.
- **Dark Mode**: Smoothly transition between stunning light and dark themes.
- **Premium UI Animations**: Card morphing, ripple effects, hover states, and smooth fade-ins using highly optimized vanilla CSS.

## Tech Stack

This project strictly avoids heavyweight frontend frameworks to maximize performance, utilizing purely:
- **HTML5**
- **CSS3** (Variables, Grid, Flexbox, Keyframes)
- **Vanilla JavaScript** (ES6+)

No React, Tailwind, or external libraries were used, per requirements.

## File Structure

```
chromify-ai-palette-generator/
│
├── index.html            # Main markup and application structure
├── README.md             # Project documentation
│
├── css/
│   ├── main.css          # Design tokens, variables, grid setup
│   ├── components.css    # Cards, typography, buttons, palette grid
│   ├── animations.css    # Complex UI animations and keyframes
│   └── darkmode.css      # Dark theme overrides
│
├── js/
│   ├── app.js            # Initializer, DOM bindings, Dark Mode logic
│   ├── palette.js        # Color generation and UI state logic
│   ├── accessibility.js  # WCAG luminance and contrast calculators
│   ├── gradient.js       # Live gradient preview generator
│   ├── export.js         # CSS, JSON, and Canvas PNG exporters
│   └── storage.js        # LocalStorage persistence logic
│
└── assets/               # Placeholder for icons and images
```

## Setup & Running Locally

1. Clone or download the repository.
2. Open `index.html` in your favorite modern browser (Chrome, Firefox, Safari, Edge).
3. No build tools, Node.js, or local servers are strictly required! You can serve the folder using a local server for the best experience (e.g., VSCode Live Server).

## User Interface Highlights
* **Typography:** Utilizes the *Urbanist* font family for a low-contrast, highly readable geometric san-serif style.
* **Micro-interactions:** Tooltips on copy, smooth button ripples, subtle scaling of color cards on hover, and bouncy lock mechanism icons.
* **Responsiveness:** Flawlessly transitions from desktop grid to a mobile-friendly stacked view.

## Future Enhancements
- True AI API integration for keyword-based palette generation.
- Image color extraction via canvas API uploads.
- Cloud saving and community gallery features.
- Figma plugin API endpoint integration.
