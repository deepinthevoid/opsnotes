# Ops Notes

Ops Notes is a public notebook of record documenting how modern systems behave under pressure—focused on power, incentives, failure modes, and accountability.

## Getting started

```sh
npm install
npm run dev
```

Astro starts a dev server at http://localhost:4321.

## Blog structure

Posts live in:

```text
src/content/posts/*.md
```

Each post is a Markdown file with frontmatter:

```yaml
---
title: "Post title"
description: "Short summary used on the list page."
pubDate: 2026-01-30
slug: "post-title" # optional, overrides filename slug
updatedDate: 2026-01-30 # optional
draft: false # optional, default false
tags: ["tag-a", "tag-b"]
---
```

Pages:
- Blog index: `src/pages/blog/index.astro`
- Post page: `src/pages/blog/[slug].astro`
- Content schema: `src/content/config.ts`
- Tags index: `src/pages/tags/index.astro`
- Tag page: `src/pages/tags/[tag].astro`
- RSS feed: `src/pages/rss.xml.js`

## How to write a new post

1) Create a new file in `src/content/posts/`:

```text
src/content/posts/my-new-post.md
```

2) Add frontmatter and content.
3) Run `npm run dev` and visit http://localhost:4321/blog/

## Scheduled posts

Posts with a `pubDate` in the future are treated as scheduled and will not appear on the home page, blog index, tags, or RSS until that date.

## Tags

Add tags in frontmatter and browse them at http://localhost:4321/tags/.

## RSS

The RSS feed is available at http://localhost:4321/rss.xml.
For production, set `SITE` (e.g., in Vercel Environment Variables) to your public domain so feed links are correct.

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
| `npm test` | Run Playwright end-to-end tests |
| `npm run test:ui` | Run Playwright in UI mode |
| `npm run test:debug` | Run Playwright in debug mode |
| `npm run astro ...` | Run Astro CLI commands |

## CI

GitHub Actions runs `npm test` on pull requests and pushes to `main`. Protect `main` by requiring the CI check to pass before merge.
