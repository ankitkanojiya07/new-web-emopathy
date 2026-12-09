# Empathy Website

The Empathy marketing website, rebuilt from the Claude Artifact design as a real project.

**Built with:** React 19 · Vite · Tailwind CSS v4 · react-icons (Lucide + brand icons)

---

## 1. One-time setup

You need **Node.js** (version 20 or newer).

1. Check if you have it: open **Terminal** and run `node -v`.
2. If you see "command not found", download the **LTS** version from https://nodejs.org and install it.

## 2. Open the project in VS Code

1. Open **VS Code** → **File → Open Folder…** → choose `Desktop/Empathy_website`.
2. Open the built-in terminal: **Terminal → New Terminal** (or press <kbd>Ctrl</kbd> + <kbd>`</kbd>).

## 3. Install dependencies (first time only)

```bash
npm install
```

This downloads React, Vite, Tailwind etc. into a `node_modules` folder (takes ~1 minute).

## 4. Run the website locally

```bash
npm run dev
```

Your browser opens **http://localhost:5173** automatically. Edits you save in VS Code appear instantly.
Press <kbd>Ctrl</kbd> + <kbd>C</kbd> in the terminal to stop it.

## 5. Build the production version

```bash
npm run build      # creates the optimised site in the dist/ folder
npm run preview    # serves dist/ at http://localhost:4173 so you can check it
```

---

## Project structure

```
Empathy_website/
├── index.html               Page title, meta description, favicon, fonts
├── package.json             Dependencies and npm scripts
├── vite.config.js           Vite + React + Tailwind setup
├── vercel.json              Makes every page URL work on Vercel
├── public/                  favicon.svg, robots.txt (copied as-is)
└── src/
    ├── main.jsx             App entry point
    ├── App.jsx              List of all pages (routes)
    ├── router.jsx           Small built-in router (clean URLs, back button, #anchors)
    ├── styles/index.css     Brand colours, fonts, buttons, gradients, animations
    ├── assets/images/       Optimised WebP images
    ├── data/
    │   ├── site.js          Links: app stores, socials, contact, menus, Google Forms
    │   └── content.js       All home-page text: guides, FAQs, testimonials, blog posts…
    ├── hooks/               Scroll-reveal, page titles, click-outside
    ├── components/
    │   ├── layout/          Navbar, MobileMenu, Footer, Layout
    │   ├── ui/              Buttons, Logo, Dropdown, Accordion, Reveal, headings
    │   ├── modals/          "Get the App" modal (opened by every Chat/Call/Book button)
    │   └── home/            One file per home-page section
    └── pages/               Home, guide pages, About, FAQ, Blog, Contact, legal, 404
```

## Common edits

| I want to…                         | Edit this file                         |
| ---------------------------------- | -------------------------------------- |
| Change text, FAQs, testimonials    | `src/data/content.js`                  |
| Add a guide to the carousel        | `GUIDES` in `src/data/content.js`      |
| Change a link, email or WhatsApp   | `src/data/site.js`                     |
| Change brand colours or fonts      | `@theme` block in `src/styles/index.css` |
| Change page title / description    | `index.html` and `useDocumentMeta(...)` in each page |
| Edit the About page / team members | `src/data/about.js` (photos in `src/assets/images/team/`) |
| Add a full blog article            | add `body: ['para 1', 'para 2', …]` to the post in `content.js` |

## Still needed before going live

These were not in the original artifact, so placeholders are used. Nothing is invented.

1. **Team photos** – the About page team photos were taken from the artifact preview at 130px. For sharper photos, replace the files in `src/assets/images/team/` with the originals (same file names, square images).
2. **Counselling Guide photo** – the artifact uses a photo of a man in a blazer that wasn't in the assets folder; the closest photo you supplied is used. Replace `src/assets/images/counselling-guide.webp` with the original (keep the same file name).
3. **Terms, Privacy Policy, Guide Policy** – pages exist but show a "being updated" message. Add the real policy text.
4. **Counselling & Astro guides** in the "Meet the Guides" tabs – no data was in the design; those tabs show a "browse in the app" card until you add guides to `GUIDES.counselling` / `GUIDES.astro`.
5. **Full blog articles** – only titles and opening lines existed; article pages show the opening and a note.
6. **Social share image** – optionally add `public/og-image.jpg` and a `<meta property="og:image">` tag in `index.html`.

## Brand details (matched to the artifact)

- **Logo:** `src/assets/images/logo.svg` (crisp vector redraw of your logo) and `logo-light.svg` (footer version for dark backgrounds). Favicon: `public/favicon.svg`.
- **Fonts:** *Outfit* (headings and body), *Lora Italic* (gradient highlight words), *Inter* (small labels) — loaded from Google Fonts in `index.html`.
- **Colours:** all in the `@theme` block of `src/styles/index.css`.
