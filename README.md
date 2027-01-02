# Luna — Split City Guide

React + Vite marketing website for Luna by Split City Guide.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Includes responsive layouts, Croatian and English pages, services, process, FAQ accordion and email enquiry links.

## Structure

- `src/content.js`: all Croatian and English text, the contact email and the site address (`SITE_URL`)
- `src/App.jsx`: page layout
- `src/Scene.jsx`: the night-over-Split illustration and the moon phases
- `scripts/prerender.js`: writes page text and search metadata into the built HTML

Croatian is served at `/`, English at `/en/`.
