# ElectroLens ⚡

**See Electricity. Understand Everything.**

An interactive, offline electrical & electronics engineering learning platform. No API keys, no paid services, no backend — everything runs from a local, hand-written knowledge base.

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

The build output goes to `dist/`.

## What's inside

- **`src/data/topics.js`** — the local knowledge base: 70 verified topics across Electrical Basics, Power Systems, Electrical Machines, Electronics, Real World Electricity and Electrical Safety. Every explanation, step, formula and safety note is static, human-authored content — nothing is generated at runtime.
- **`src/components/ElectricalAnimation.jsx`** — animated SVG diagrams (13 types: circuit, wave, transformer, motor, induction, diode, capacitor, inductor, fuse, MCB, earthing, generation chain, and a generic pulse network) that visually explain each mechanism and highlight in sync with the step list.
- **`src/pages/Home.jsx`** — hero, search, category browser, popular topics.
- **`src/pages/Topics.jsx`** — full topic explorer with search + category filtering.
- **`src/pages/TopicDetail.jsx`** — the dedicated result page (`/topic/:id`): visual explanation → step-by-step → real-world example → key takeaways → formula → safety note → related topics.
- **`src/components/SearchBar.jsx`** — local keyword search with live suggestions (case-insensitive, keyword + category matching, no exact-match fallback message when nothing is found).

## Design

Dark navy/cyan/purple "circuit board" aesthetic — glassmorphism cards, glowing traces, a circuit-grid background, and Space Grotesk / Inter / JetBrains Mono typography. Fully responsive from mobile to desktop.

## Notes

- Uses `react-router-dom` for routing (`/`, `/topics`, `/topic/:id`).
- `framer-motion` is installed and available but the animations are implemented in plain CSS/SVG for performance — feel free to swap in Framer Motion where you'd like richer page-transition choreography.
- Google Fonts are loaded via a `<link>` tag in `index.html`; if you need a fully offline build with zero external requests, self-host the three font families instead.

---

Built for Electrical Engineering Students ⚡ — Created by **Omji Rajput**
