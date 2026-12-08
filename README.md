# Portfolio

A software engineer portfolio with a darkroom / film theme and layered parallax, built with React and Vite.

## Run locally

    npm install
    npm run dev

then open http://localhost:5173

## Edit content

- `src/data.js`: name, email, links, timeline, projects and skills
- `src/components/`: one file per section (Hero, About, FilmStrip, Work, Toolbox, Contact)
- `src/styles.css`: styles

## How the parallax works

`src/useParallax.js` runs one animation loop that writes CSS variables: `--mx`/`--my` (mouse position),
`--p` on every `[data-scene]` element (scroll position relative to the viewport centre) and `--pin` on the pinned film strip.
Any element with the `layer` class moves using two inline variables:

- `--d`: mouse depth in px (bigger = closer to you; negative = moves the other way)
- `--s`: scroll speed in px per screen height (negative = moves up faster than the page)

For example `<div className="layer" style={{ "--d": 30, "--s": -200 }}>`.
Hero prints (`<Print>`) take the same values as props and can be dragged.
All of this is switched off for visitors who ask their system for reduced motion.

## Build and deploy

    npm run build

This outputs a static site in `dist/`. On Vercel or Netlify, import the repo: they detect Vite automatically (build command `npm run build`, output folder `dist`).
# Ved-Rakholia
