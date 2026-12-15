# Ei Phyu Phyu Mon Portfolio

Personal portfolio for entry-level software engineering roles. The site focuses on full-stack projects, API and database integration, AI-enabled systems, debugging, testing and delivery.

## Current Structure

The site is **Ei's specimen lab**: projects live as friendly bugs under a microscope, in Gram stain colours (crystal violet, safranin pink, iodine yellow) on agar cream.

- Hero: a microscope lens of drifting, blinking bugs, with 4× / 10× / 40× magnification (at 40× the specimen in goggles says hi)
- Skills tape scrolling across the page
- Specimens: a slide tray of six projects; picking a slide puts that project's creature under a second lens beside its label card (notes, stack, screenshot, links)
  - Coding Adventure — personal continuation of a collaborative hackathon game
  - Interactive Cell Annotation Platform
  - Spend Wise
  - CryptoChat
  - Instagram Connection Analyzer
  - Can You Pass the ATS?
- Lab notebook: experience and education
- Say hi: email, LinkedIn, GitHub and résumé

Project data lives in `src/data/projects.js`; each project's creature is drawn in `src/components/Creature.jsx`. All motion stops under `prefers-reduced-motion`.

## Tech Stack

- React
- Vite
- Tailwind CSS
- Motion
- JavaScript

## Local Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run lint
npm run build
```
