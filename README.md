# Ei Phyu Phyu Mon Portfolio

Personal portfolio for entry-level software engineering roles. The site focuses on full-stack projects, API and database integration, AI-enabled systems, debugging, testing and delivery.

## Current Structure

The site is **Ei's specimen lab**: projects live as friendly bugs under a microscope, in Gram stain colours (crystal violet, safranin pink, iodine yellow) on agar cream.

- Loading screen (once per session): a pipette drops a bead of stain that splashes into the page
- Hero: a microscope lens of drifting, blinking bugs, with 4× / 10× / 40× magnification (at 40× the specimen in goggles says hi). Bugs scoot away from the cursor and Ei's eyes follow it
- The dive: scrolling past the hero zooms into a lens until it fills the screen
- Skills tape scrolling across the page
- Specimens: pick a slide from the tray (click, or arrow keys) and the glass slide flies onto the microscope stage; the old creature divides in two and becomes the new one. Each project has a label card and a lab report page (`#/lab/<id>`: Aim, Method, Results, Discussion)
  - Coding Adventure — personal continuation of a collaborative hackathon game
  - Interactive Cell Annotation Platform
  - Spend Wise
  - CryptoChat
  - Instagram Connection Analyzer
  - Can You Pass the ATS?
- Lab notebook: an about-me field card, education and experience entries that write themselves in with margin doodles
- Say hi: email, LinkedIn, GitHub and résumé
- Extras: a floating nav, a catch-the-bug game (runaway bugs go in the specimen jar; six unlock the résumé), fluorescence mode (dark, glowing theme) and annotation mode (draw labelled boxes on the page)

Project data and lab report text live in `src/data/projects.js`; each project's creature is drawn in `src/components/Creature.jsx`. A project with `image: null` shows a drawn field sketch until a screenshot is added to `public/projects/`. All motion stops under `prefers-reduced-motion`, and endless loops pause while their section is off screen. Fonts are bundled with the site (Fontsource).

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
