# Saiteja Athmakuri — Developer Portfolio (v2.0)

<div align="center">

[![Version](https://img.shields.io/badge/Version-2.0.0-e11d48?style=for-the-badge)](https://github.com/SAITEJA-012/saiteja-portfolio)
[![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://saitejaathmakuri.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

<br/>

**Version 2.0 — A redesigned, high-performance developer portfolio built with Angular 21, Tailwind CSS, interactive pointer-parallax & Canvas effects, a terminal-style Web3Forms contact payload, and an embedded conversational AI Assistant.**

[Explore Live Demo](https://saitejaathmakuri.vercel.app) • [Report Bug](https://github.com/SAITEJA-012/saiteja-portfolio/issues) • [Connect on LinkedIn](https://linkedin.com/in/saitejaathmakuri/)

</div>

---

## 📌 Overview

This repository houses **v2.0** of the personal portfolio of **Saiteja Athmakuri**, a Database Developer at ShipConsole and Full-Stack Software Engineer based in Hyderabad, India.

The v2.0 release introduces a complete UI and backend refresh: a guardrail-framed editorial layout with a floating pill navigation bar, a pointer-parallax portrait card with floating badges, a sticky scroll-linked career timeline, a macOS terminal-inspired contact form, and **Web3Forms API** integration for reliable serverless email delivery.

---

## 🆕 What's New in v2.0

- **Redesigned Floating Shell & Navigation:** 3-slot floating glass pill header with a sliding active indicator, scroll-spy sync, diagonal guardrail frame, and circular View Transitions theme toggle.
- **New Editorial Hero & Parallax Portrait Card:** Pairs `Outfit` and `Instrument Serif` display typography with a tilted, pointer-parallax portrait card, floating sticker badges, rotating stamp, and hairline impact metrics.
- **Sticky Scroll-Linked Experience Timeline:** Desktop sticky milestone rail synced directly to scroll position, with nested multi-role progression for ShipConsole plus QSpiders and TechOctaNet Services.
- **Terminal Contact Form (`message_payload.sh`):** Interactive macOS-style terminal form with live status feedback, email validation, copy-to-clipboard, and resume download.
- **Migrated Email Backend to Web3Forms:** Replaced FormSubmit with the Web3Forms API across both the terminal contact form and the AI assistant.
- **AI Assistant Hardening & Reliability:** Now verifies email dispatch responses before reporting success (with direct fallback details on failure), escapes HTML / validates link schemes against XSS, and syncs all experience and education details across search and chat.

---

## ✨ Key Features

- **⚡ Modern Angular 21 Standalone Architecture:** Built without `NgModule` overhead for clean modular components and tree-shaking.
- **🎨 Editorial Light/Dark Design System:**
  - Persistent light/dark theme toggle with View Transitions circular reveal (respecting `prefers-reduced-motion`).
  - Typography pairing: **Outfit**, **Instrument Serif** (editorial italic), **Inter**, and **JetBrains Mono**.
- **🤖 Built-in Conversational AI Assistant:**
  - Answers questions about skills (PL/SQL, Java, Spring Boot, AWS), career timeline, education, research, and projects.
  - **Web3Forms Email Dispatch:** Lets visitors send a message directly to `saitejaa.connect@gmail.com` with verified delivery status and error fallback.
  - **XSS-Safe Formatting:** Escapes HTML before rendering markdown links, bold, and italic text.
  - Auto-expanding multi-line input (`Shift+Enter` for newline, `Enter` to send) and one-click `Clear Chat`.
- **💻 Terminal Contact Payload (`message_payload.sh`):** Direct Web3Forms form submission, input validation, copy email button (with clipboard error handling), and resume download.
- **🌌 Interactive Canvas & Motion Effects:**
  - Real-time twinkling star field rendered with HTML5 Canvas 2D (theme-aware).
  - Particle cursor trail that adapts to dark/light mode and automatically disables on touch devices and reduced-motion preferences.
  - Pointer-parallax portrait card and `IntersectionObserver` scroll-reveal animations.
- **🔍 Command Menu / Quick Search (`Ctrl+K` / `⌘K`):** Fuzzy token-based search across projects, experience, skills, education, resume, and contact info (`ESC` to close).
- **📄 Resume Integration:** Direct view and download links for `Saiteja_Database_Developer.pdf`.

---

## 🛠️ Tech Stack & Foundations

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Angular 21](https://angular.dev/) | Standalone components, forms, DOM & scroll orchestration |
| **Language** | [TypeScript 5.9](https://www.typescriptlang.org/) | Strict typing and modern ES features |
| **Styling** | [Tailwind CSS 3.4](https://tailwindcss.com/) | Utility-first responsive layout, custom palettes & dark mode |
| **Icons** | [PrimeIcons 7](https://primeng.org/) | Vector icons for UI controls and actions |
| **Graphics** | HTML5 Canvas 2D API | Theme-aware twinkling star field background |
| **Backend / Email** | [Web3Forms API](https://web3forms.com/) | Serverless contact terminal & AI assistant email dispatch |
| **Deployment** | [Vercel](https://vercel.com/) | Hosting with SPA route rewrites (`vercel.json`) |

---

## 📂 Repository Structure

```text
saiteja-portfolio/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── about/            # Filterable tech stack logos, education & research
│   │   │   ├── ai-assistant/     # Conversational assistant & Web3Forms email flow
│   │   │   ├── contact/          # Terminal contact form (message_payload.sh)
│   │   │   ├── custom-cursor/    # Theme-aware particle cursor trail
│   │   │   ├── experience/       # Sticky scroll-linked career timeline
│   │   │   ├── hero/             # Editorial hero & pointer-parallax portrait card
│   │   │   ├── projects/         # 2-column featured projects grid
│   │   │   └── star-field/       # Interactive background star canvas
│   │   └── app.component.ts      # Floating pill nav, command palette & theme toggle
│   ├── assets/                   # Logo, favicon, icons, portrait & resume PDF
│   ├── index.html                # HTML5 entry with Google Fonts & PrimeIcons
│   ├── main.ts                   # Angular application bootstrapper
│   └── styles.scss               # Global design tokens, rail frame & keyframes
├── angular.json                  # Angular CLI build configurations
├── tailwind.config.js            # Tailwind theme & font family config
├── vercel.json                   # Vercel output directory & SPA rewrites
└── package.json                  # v2.0.0 metadata, dependencies & scripts
```

---

## 🚀 Getting Started Locally

### Prerequisites

- [Node.js](https://nodejs.org/) (`v18.19.0` or higher recommended)
- [npm](https://www.npmjs.com/) (`v9.0.0` or higher)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/SAITEJA-012/saiteja-portfolio.git
   cd saiteja-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm start
   ```
   Open `http://localhost:4200/` in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```
   Production output is generated in `dist/example-app/browser/`.

---

## ☁️ Deployment

Configured for automatic deployment on **Vercel** via [`vercel.json`](./vercel.json):

```json
{
  "outputDirectory": "dist/example-app/browser",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

Every push to `main` triggers a production build and deployment on Vercel.

---

## 📬 Contact & Connect

- **Live Portfolio:** [saitejaathmakuri.vercel.app](https://saitejaathmakuri.vercel.app)
- **Author:** Saiteja Athmakuri
- **Email:** [saitejaa.connect@gmail.com](mailto:saitejaa.connect@gmail.com)
- **LinkedIn:** [linkedin.com/in/saitejaathmakuri](https://linkedin.com/in/saitejaathmakuri/)
- **GitHub:** [@SAITEJA-012](https://github.com/SAITEJA-012)
- **Location:** Hyderabad, India (IST)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE) — feel free to use it as inspiration for your own portfolio.
