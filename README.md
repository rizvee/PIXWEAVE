<div align="center">
  <img src="assets/icons/icon-512.png" alt="PixWeave Logo" width="120" />

  # 🖼️ PixWeave

  **The fastest, most elegant way to weave your memories into stunning photo collages.**

  [![Live Demo](https://img.shields.io/badge/Live%20Application-rizvee.github.io%2FPIXWEAVE-f0a500?style=for-the-badge&logo=github)](https://rizvee.github.io/PIXWEAVE/)
  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
  [![Made with Vanilla JS](https://img.shields.io/badge/Made%20with-Vanilla%20JS-yellow?style=for-the-badge&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
</div>

<br />

PixWeave is a **100% free, static, and offline-capable photo collage maker**. Designed with a focus on absolute privacy, **your photos never leave your device**. Everything runs entirely inside your browser using blazing-fast native web APIs and the power of HTML2Canvas.

---

## ✨ Key Features

- **🔒 Absolute Privacy**: No backend, no uploads, no cloud processing. All image rendering and manipulation is done securely in your browser locally.
- **📱 PWA Ready**: Install PixWeave directly to your desktop or mobile device. Works flawlessly offline!
- **⚡ 38 Stunning Layouts**: From minimal single frames and elegant splits to massive 16-photo mosaic grids, find the exact composition to fit your narrative.
- **🎨 Pro Frames & Filters**: Browse through **20 bespoke frame styles** (Neo, Vintage, Polaroid, etc.) and apply **11 high-quality filters** locally or globally for a curated, premium look.
- **📐 12 Aspect Ratios**: Easily swap between 1:1 Square, 9:16 Story, 16:9 Widescreen, A4 Print, and more with exact dimension recalculations.
- **🖨️ Ultra-Res Export**: Need a print? Export your collages at up to **4x optical resolution** in lossless PNG or compressed JPEG formats.
- **⏪ Deep History Stack**: Made a mistake? Utilize the robust 30-step Undo/Redo history stack bound securely to your session.

## 🚀 Quick Setup (Development)

PixWeave is completely static. No `npm install` or massive build tools are required. 

1. **Clone the repo**
   ```bash
   git clone https://github.com/rizvee/PIXWEAVE.git
   ```
2. **Serve Locally**
   You can use any local server (e.g., Live Server extension in VS Code, Python HTTP server, etc.)
   ```bash
   cd PIXWEAVE
   npx serve .
   # OR
   python3 -m http.server
   ```
3. **Open in Browser** -> Head to `http://localhost:3000`

## 🛠️ Technology Stack

PixWeave keeps it incredibly simple and dependency-free to ensure lightning-fast load times.
- **HTML5** & Semantic Markup for SEO-friendly structure.
- **Vanilla CSS3** mapped via custom CSS Variables and Grid modules for immediate layout switching.
- **Vanilla JavaScript (ES6)** powering the `PixWeaveEditor` state logic mapping.
- **[html2canvas (1.4.1)](https://html2canvas.hertzen.com/)** loaded via CDN as the sole dependency to render the DOM canvas into actual downloadable image data.
- **Google Fonts** (Bebas Neue, DM Sans, Space Mono).

## 🌍 SEO & Architecture Insights

Built to rank, PixWeave correctly leverages:
- Native `sitemap.xml` & `robots.txt` bridging.
- Extensively detailed `manifest.json` handling custom `192x192` and `512x512` homescreen icons.
- JSON-LD Structured Data indicating a `WebApplication` identity.
- Proper Open Graph tags utilizing high-res `og-image.jpg` 1200x630px social previews.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! 
If you find a bug or have a feature idea, please open an issue or create a pull request. We aim to keep PixWeave minimal, so please consider the offline-only constraints before proposing architecture overhauls.

## 📝 License

This project is [MIT](https://opensource.org/licenses/MIT) licensed.

---
<div align="center">
  Crafted with ♥ by <a href="https://rizvee.github.io">Hasan Rizvee</a><br>
  <a href="https://github.com/rizvee">GitHub</a> • <a href="https://rizvee.github.io/PIXWEAVE/">Live App</a>
</div>
