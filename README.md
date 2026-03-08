# AI Prompt Generator — Animation & CG Production

A web-based prompt generator for animation and CG production artists. Build structured prompts for Midjourney, Kling AI, Runway, Stable Diffusion, ComfyUI, Adobe Firefly, and Pika Labs.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Passphrase

Default passphrase: `uni2026`

To change it, edit `src/App.jsx` line 12:

```js
const PASSPHRASE = 'uni2026';
```

## Features

- **7 AI tools** with tool-specific prompt syntax
- **Guided form** with CG/animation-specific presets
- **Live preview** updates as you fill fields
- **Prompt library** with search, tags, and export
- **Built-in templates** for common CG scenarios
- **Dark theme** designed for studio environments

## Deploy

Build for production:

```bash
npm run build
```

Upload the `dist/` folder to any static host:

- **Cloudflare Pages** (free) — drag and drop the `dist/` folder
- **Netlify** — same drag and drop
- **GitHub Pages** — push `dist/` contents to `gh-pages` branch

## Stack

- React (Vite) + TailwindCSS v4
- localStorage for prompt library
- No backend required
