# Awesome Maps

Interactive choropleth world atlas. Pick an indicator, pick a region, click a country — get the data.

**Live:** https://okyanusatlas.github.io/awesome-maps/

## Indicators

- GDP (PPP) — IMF 2026
- GDP (PPP) per capita — IMF 2026
- GDP (nominal) — IMF 2026
- GDP (nominal) per capita — IMF 2026

Each indicator has its own colour-tier breakpoints and pulls Capital, Currency (ISO 4217), the headline value, and Population into the country popup.

## Regions

World, Africa, Europe, Asia, North America, South America, Oceania. Transcontinental countries appear in both regions they span (Russia, Turkey, Cyprus, Egypt). Other regions are hidden when a region is selected.

## Stack

- Vite + React + TypeScript
- `react-simple-maps` for the choropleth (D3 projections under the hood)
- Natural Earth 1:10m country boundaries — UN/ISO de jure view, with Kosovo and Northern Cyprus grafted in as separate features. Simplified + quantized to ~580 KB gzipped.
- Deployed to GitHub Pages via the workflow in `.github/workflows/deploy.yml`.

## Run locally

```sh
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173/awesome-maps/`).

URL state survives refresh: `#map=<id>&region=<id>` — useful for deep-linking specific views.

## Deploy

Push to `main`. The workflow builds and publishes to GitHub Pages. The `vite.config.ts` `base` is overridden by the workflow with the actual repository name.

## Data sources

- IMF World Economic Outlook (Oct 2025 release, 2026 estimates) — via Wikipedia consolidated tables.
- Population — Wikipedia "List of countries and dependencies by population" (most recent figures available at extraction time).
- Boundaries — Natural Earth 1:10m via `nvkelso/natural-earth-vector`.

A local copy of the raw fetched datasets lives under `data/sources/` and is git-ignored. The processed, in-app data is in `src/data/countries.ts`, `src/data/gdpNominal2026.ts`, and `src/data/currencies.ts`.

## Notes

- Northern Cyprus (TRNC) GDP is an internal estimate — IMF does not publish figures for unrecognized states.
- Region membership for transcontinental countries is editorial; see the comment block above `COUNTRIES` in `src/data/countries.ts`.
