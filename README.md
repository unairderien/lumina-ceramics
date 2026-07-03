# Lumina Ceramics

A refined brochure website for a small handmade pottery studio built with plain HTML, CSS, and JavaScript. This project showcases a calm, tactile brand experience with an animated hero asset, responsive layout, accessible navigation, and a lightweight newsletter signup interaction.

## Demo

Live demo: [https://lumina-ceramics-unairderien.vercel.app](https://lumina-ceramics-unairderien.vercel.app)

> Note: the live demo link may occasionally experience routing anomalies, missing assets, or cache issues strictly due to Vercel's deployment quirks.

## Project Overview

`lumina-ceramics` is a single-page landing site for a studio ceramics brand. It includes:

- hero section with an SVG vessel illustration
- segmented storytelling sections for craft, collection, story, care, and visit details
- mobile-friendly navigation with a toggle menu
- newsletter signup form with client-side validation and simulated submission state
- polished responsive typography, spacing, and visual rhythm
- subtle grain overlay and motion-reduced accessibility support

## Tech Stack

- HTML: `index.html`
- CSS: `src/style.css`
- JavaScript: `src/main.js`
- Build tooling: Vite via `package.json`

## Local Setup

### Prerequisites

- Node.js 18+ installed
- npm available from the command line

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the URL shown in the terminal to preview the site locally.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## File Structure

- `index.html` — main markup for the landing page
- `src/style.css` — global styling, layout, responsive behavior, and visual system
- `src/main.js` — interactive site behavior, mobile nav toggling, scroll reveal, and newsletter form handling
- `src/assets/` — image assets used throughout the site
- `package.json` — project metadata and Vite scripts

## Deployment Notes

This project is well suited for static hosting platforms like Vercel or Netlify. The repository is configured for a simple static deployment pipeline using Vite.

### Vercel-specific note

If the demo is deployed to Vercel, be aware that occasional issues may appear even when the site is correct locally. These can include:

- route redirects or refresh behavior that behaves differently than local preview
- cached assets not updating immediately
- image or asset loading glitches caused by build cache or edge caching

If you see one of those conditions, try clearing the browser cache or redeploying the Vercel project.

## Troubleshooting

- If `npm run dev` fails, confirm Node.js and npm versions, then run `npm install` again.
- If styles or images do not appear, verify that `src/style.css` and `src/assets/` are present and that the paths in `index.html` are correct.
- If the newsletter form does not submit, note that it is a simulated client-side interaction and does not require a backend.
