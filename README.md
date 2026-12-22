# Nithyasri P.V. Portfolio

A responsive personal portfolio built with HTML, CSS, and vanilla JavaScript. Vite is used only for local development and static builds.

## Run locally

Use Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Customize

- Page content and metadata: `index.html`
- Interactions: `src/main.js`
- Styling: `src/style.css`
- Photos and resume PDF: `public/`

## Publish

GitHub Actions deploys the site from `main` to GitHub Pages: https://nithyasrivengatesan.github.io/portfolio1/

For Vercel, import this repository with the project root as the Root Directory. The root `vercel.json` configures `npm ci`, `npm run build`, and `dist` as the output directory.
