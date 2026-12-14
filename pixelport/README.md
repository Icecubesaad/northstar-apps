# PixelPort

A React + Vite single-page portfolio with client-side routing, a locally managed photo collection, search, and category filters. All included artwork is synthetic local SVG; there are no remote image dependencies.

## Run locally

Requires Node.js 20+ and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Run functional tests with `npm test`; production assets build with `npm run build`.

## Photo collection

Use **Gallery → Add a photograph** to create a photo entry. Each card can be edited or deleted. Collection data persists in browser `localStorage` under `pixelport.photos.v1`; new entries use a bundled local illustration. Search matches title, location, and description; the collection menu filters categories. Required fields, maximum lengths, supported categories, and year bounds are validated by the form.

## Routes and configuration

No environment variables or external services are required. Routes are `/` (home), `/gallery`, `/photo/:id`, and `/about`. A missing photo returns to the gallery. The nginx container returns `ok` at `/health` and falls back to `index.html` for client routes.

## Docker

`docker build -t pixelport .` runs the functional suite and creates the Vite production bundle. The nginx image serves it on port 80 with history fallback.
