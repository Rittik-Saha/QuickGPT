# QuickGPT

An interactive React + Vite AI chat & image generation web app with persistent local state, credit plans, dark mode, and a community image gallery.

## Features

- **Authentication (Local Demo):** Sign up, log in, log out, or continue instantly with the demo account (`admin@example.com` / `password123`).
- **Chat Management:** Create new chats, switch conversations, search chats, delete chats, and persist everything in `localStorage`.
- **Text & Image Modes:**
  - **Text Mode (1 credit):** Smart local Markdown responses with Prism.js syntax highlighting (supports English and Bengali prompts).
  - **Image Mode (2 credits):** Keyword-matched image generation with one-click download and optional publishing to the Community gallery.
  - **Stop Generation:** Cancel an in-progress response without losing credits.
- **Credit Plans:** Browse plans and top up credits directly from the `/credits` page.
- **Community Gallery:** View all seeded and user-published creations at `/community`.
- **Dark / Light Mode:** Persistent theme switcher with full mobile drawer support.

## Getting Started

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Note on Backend / Live AI

This repository currently runs fully client-side using a local demo engine in `src/utils/aiEngine.js` and `localStorage` persistence. To connect a live AI backend (e.g., Gemini/OpenAI) and payment gateway (Stripe), replace the handlers in `src/utils/aiEngine.js` and `src/context/AppContext.jsx`.

