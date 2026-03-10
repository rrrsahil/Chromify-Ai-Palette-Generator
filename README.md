# 🎨 Chromify – AI Palette Generator

[![Live Demo](https://img.shields.io/badge/Live-Demo-green?style=for-the-badge)](https://chromify-ai-palette-generator.netlify.app/)
[![HTML](https://img.shields.io/badge/HTML5-Structure-orange?style=for-the-badge\&logo=html5)]()
[![CSS](https://img.shields.io/badge/CSS3-Styling-blue?style=for-the-badge\&logo=css3)]()
[![JavaScript](https://img.shields.io/badge/JavaScript-Logic-yellow?style=for-the-badge\&logo=javascript)]()

Chromify is a **modern AI-inspired color palette generator** designed for developers and designers.
Built completely with **Vanilla HTML, CSS, and JavaScript**, it provides a powerful set of tools to generate, analyze, and export color palettes for modern UI design.

Inspired by design tools like **Figma, Coolors, Linear, and Stripe**, Chromify combines **beautiful UI, smooth animations, and intelligent color tools** into a lightweight web application.

---

# 🌐 Live Demo

🔗 https://chromify-ai-palette-generator.netlify.app/

---

# ✨ Key Features

## 🎨 Palette Generator

Generate stunning **5-color palettes instantly** with a single click.

Features include:

* Random palette generation
* Smooth animated transitions
* Smart color balance

---

## 🔒 Lock Colors

Lock individual colors so they remain unchanged when generating new palettes.

Example workflow:

1. Generate palette
2. Lock the color you like
3. Generate again
4. Only unlocked colors change

---

## 📋 Copy Color Codes

Click any color to copy its **HEX value instantly**.

Includes:

* Tooltip feedback
* Smooth micro-interaction animation

---

## 🌗 Dark Mode

Switch between **light and dark themes** with smooth animated transitions.

* Saves preference using **LocalStorage**
* Fully responsive UI themes

---

## 🎨 Gradient Generator

Create gradients using palette colors.

Supported types:

* Linear gradients
* Radial gradients
* Multi-color gradients

Example output:

```css
background: linear-gradient(45deg, #ff5733, #4caf50, #2196f3);
```

---

## ♿ Accessibility Checker

Chromify includes an integrated **WCAG contrast checker**.

This helps ensure text remains readable against backgrounds.

Features:

* Contrast ratio calculation
* Accessibility warnings
* UI readability indicators

---

## 💾 Save Palettes

Users can save palettes locally using **LocalStorage**.

Capabilities:

* Save favorite palettes
* Reuse saved palettes
* Persistent storage in browser

---

## 📦 Export Options

Chromify allows exporting palettes in multiple formats.

### CSS Variables

```css
:root {
--color1: #ff5733;
--color2: #4caf50;
--color3: #2196f3;
}
```

### JSON

```json
{
"palette": ["#ff5733", "#4caf50", "#2196f3"]
}
```

### PNG Export

Download your palette as a **shareable image**.

---

# 🎯 Intelligent Color Features

## 🔎 Smart Color Search

Users can type **color names, themes, or keywords**.

Examples:

```
green
blue
lavender
mint
sunset
ocean
forest
cyberpunk
```

Chromify intelligently generates palettes related to the keyword.

Example:

Input

```
forest
```

Generated palette

```
#14532D
#166534
#15803D
#22C55E
#4ADE80
```

---

## 🧠 AI Color Theme Generator

Chromify can generate palettes from **creative themes**.

Example:

Input

```
coffee shop
```

Generated palette

```
#6F4E37
#8B5E3C
#C4A484
#E6CCB2
#F5E6D3
```

---

## 🏷 Color Name Detection

Each generated color also displays the **closest human-readable color name**.

Example

```
#2563EB → Royal Blue
#22C55E → Emerald Green
#FED415 → Golden Yellow
```

---

## 🎨 Color Information Panel

Clicking a color opens a **detailed color analysis panel**.

Information includes:

```
HEX value
RGB value
HSL value
Color name
Contrast ratio
```

Example

```
HEX: #2563EB
RGB: 37, 99, 235
HSL: 221°, 83%, 53%
Name: Royal Blue
Contrast Ratio: 8.2
```

---

## 🧠 Color Psychology Insights

Chromify also explains **color meanings and best use cases**.

Example

**Blue**

Meaning:
Trust • Stability • Technology

Best used for:

* SaaS dashboards
* Finance apps
* Corporate branding

---

# 🧱 Tech Stack

Chromify is built with **pure frontend technologies**.

**Frontend**

* HTML5
* CSS3
* Vanilla JavaScript (ES6+)

**Browser APIs**

* LocalStorage API
* Clipboard API
* Canvas API

No heavy frameworks like React or Vue were used.

---

# 📂 Project Structure

```
chromify-ai-palette-generator
│
├── index.html
├── README.md
│
├── css/
│   ├── main.css
│   ├── components.css
│   ├── animations.css
│   └── darkmode.css
│
├── js/
│   ├── app.js
│   ├── palette.js
│   ├── gradient.js
│   ├── accessibility.js
│   ├── export.js
│   └── storage.js
│
└── assets/
    ├── icons
    └── images
```

---

# 🚀 Running the Project

1. Clone the repository

```
git clone https://github.com/rrrsahil/chromify-ai-palette-generator.git
```

2. Open the project folder

3. Launch the project

```
Open index.html in your browser
```

No installation or build tools required.

---

# 🖥 UI Design Highlights

Chromify focuses heavily on **modern UI/UX design**.

Includes:

* Soft rounded cards
* Smooth hover animations
* Gradient effects
* Floating UI elements
* Premium micro-interactions

Typography uses the **Urbanist font family** for a clean geometric aesthetic.

---

# 📱 Responsive Design

The layout works perfectly across devices.

Supported screens:

* Desktop
* Tablet
* Mobile

Built using **CSS Grid and Flexbox**.

---

# 🔮 Future Enhancements

Upcoming features planned for Chromify:

### AI Enhancements

* AI color harmony engine
* AI brand color generator
* AI logo palette extractor

### Design Tools

* Design system generator
* Tailwind theme export
* UI preview mode

### Advanced Features

* Image color extractor
* Palette comparison tool
* Palette history (undo/redo)

### Integrations

* Figma plugin
* VS Code extension
* Community palette gallery

---

# 🤝 Contributing

Contributions are welcome.

Steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Submit a pull request

---

## 📜 License

This project is licensed under the **MIT License**.

See the full license here:  
[MIT License](LICENSE)

---

# ⭐ Support

If you like this project, please consider **starring the repository**.

It helps support further development.

---

# 👨‍💻 Author

Developed by **Alok Pandit**

GitHub
https://github.com/rrrsahil
