# emar27181 Gallery Portfolio

**EN** · [JP](./README.ja.md)

## 📖 Project Overview

A gallery portfolio site showcasing emar27181's artwork. Displays various works including illustrations, photography, AI-generated art, and logo designs in an organized manner.

**🌐 Live Site**: https://emar27181-gallery-portfolio.netlify.app

## ✨ Key Features

- **Responsive Gallery**: Adaptive layout with 5 columns (desktop), 3 columns (tablet), 2 columns (mobile)
- **Multi-tag Filter**: Filter works by selecting multiple tags simultaneously (AND search supported)
- **Sort Functionality**: Switch display order by custom, date, title, or category
- **Fullscreen Modal**: Click images for enlarged view, close with background click, Escape key, or × button
- **Dark/Light Theme**: Toggle between themes with theme switcher button
- **Japanese UI**: Fully Japanese-localized user interface

## 🎨 Categories

- **Cat (猫)** - Cat illustrations and photos
- **Illustration (イラスト)** - Characters, dragons, hand studies, etc.
- **Manga (マンガ)** - Anime and manga fan art
- **Photography (写真)** - General photography works
- **Sky (空)** - Sky photography
- **AI** - AI-generated art
- **Generative Art (ジェネラティブアート)** - Logos and designs

## 🛠️ Tech Stack

- **Framework**: Astro 5.0
- **Styling**: CSS Variables (custom theme system)
- **Layout**: Pinterest-style masonry (computed from aspect ratios)
- **Deployment**: Netlify
- **Type Checking**: TypeScript

## 🚀 Development Commands

Run these commands from the project root directory:

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview build locally before deploying |
| `npm run check` | Type check (`astro check`) |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | E2E tests (Playwright). Run `npm run build` first |
| `npm run verify` | All of the above. Run before committing |
| `netlify deploy --prod` | Deploy to Netlify production |

## 📝 License

This project is created for portfolio purposes.

## Interactive demos and reactions

Explore embedded web projects. Like and favorite states are stored locally in the browser. See [content editing](docs/DATA-EDITING.md), [reaction design](docs/REACTIONS.md), [architecture](ARCHITECTURE.md) and [design system](DESIGN.md).
