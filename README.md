# Ops Notes

Ops Notes is a public notebook of record documenting how modern systems behave under pressure—focused on power, incentives, failure modes, and accountability.

## Getting started

```sh
npm install
npm run dev
```

Astro will start a dev server at http://localhost:4321.

## Project structure

```text
/
├── public/
├── src/
│   ├── components/
│   ├── layouts/
│   └── pages/
├── astro.config.mjs
└── package.json
```

## Deploying to Vercel

1) Push this repo to GitHub.
2) In Vercel, import the repo.
3) Framework preset: **Astro** (Vercel should auto-detect this).
4) Build command: `npm run build`
5) Output directory: `dist`

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start local dev server |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview the build locally |
| `npm run astro ...` | Run Astro CLI commands |
