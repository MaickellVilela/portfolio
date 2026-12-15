# Maickell Vilela — Portfolio

Personal site: positioning, one case study in depth (NOW), career history and resume.
Statically generated with Nuxt and published on GitHub Pages under `/portfolio/`.

## Stack

- Nuxt 4 (static generation, `app/` directory), Vue 3, TypeScript
- Tailwind CSS 4 through `@tailwindcss/vite`; design tokens live in `app/assets/css/main.css`
- Nuxt Content 3 for the Thinking section (Markdown in `content/thinking`)
- Self-hosted variable fonts through Fontsource (Instrument Sans, Geist Mono)
- No analytics, no third-party scripts, no client-side data fetching

Node 22 or later (developed on Node 24, which the Content module's native SQLite connector needs).

## Commands

```bash
npm install
npm run dev         # http://localhost:3000/portfolio/
npm run build       # static site in .output/public (also checks every internal link)
npm run preview     # serves the built site at http://127.0.0.1:4173/portfolio/
npm run typecheck
```

The build fails on any broken internal link (`nitro.prerender.failOnError`), so it doubles as the link check.

## Structure

```
app/
  assets/css/main.css   tokens (@theme), themes, type roles, print rules
  components/           header, footer, status tag, page head
  components/case/      building blocks of a case study (chapter, figure, rail, decision log)
  composables/          usePageSeo (title, canonical, Open Graph), useThinking
  data/                 site.ts (identity, navigation), work.ts (cases, history), now.ts (NOW case data)
  pages/                one file per page
content/thinking/       articles (Markdown)
design/directions/      the visual directions explored, and why one was chosen
public/                 images, icons, Open Graph images, robots.txt, sitemap.xml
```

## Adding a case study

1. Add an entry to `caseStudies` in `app/data/work.ts` with `published: true`.
2. Create `app/pages/work/<slug>.vue` from the components in `app/components/case` (`work/now.vue` is the reference).
3. Put its images in `public/work/<slug>/` and add the page to `public/sitemap.xml`.

An entry without `published: true` is never linked or listed. There are no placeholder pages.

## Adding an article

Create `content/thinking/<slug>.md`:

```md
---
title: Title of the note
description: One or two sentences, also used as the meta description.
date: 2027-01-15
draft: true
topics: [product, ai]
---
```

While `draft: true` is set the article is visible only in `npm run dev`. The Thinking section, its
navigation link and its pages are generated only once at least one article has no `draft` flag.
Add published articles to `public/sitemap.xml`.

## Colour themes

Utilities such as `bg-paper`, `text-ink` and `border-rule` read CSS variables, so a section changes
ground by adding one class: `.theme-dark` (ink ground) or `.theme-now` (the NOW product's ground,
used only inside its case study and its feature block).

## Hosting

GitHub Pages serves the site from `/portfolio/`. The base path comes from `NUXT_APP_BASE_URL`
(default `/portfolio/`); set it to `/` together with `NUXT_PUBLIC_SITE_URL` for a custom domain, and update the absolute
URLs in `public/sitemap.xml` and `public/robots.txt`.
`public/.nojekyll` is required so Pages serves the `_nuxt` directory.

Publishing is automatic: a push to `master` runs `.github/workflows/deploy.yml`, which type-checks, builds and
commits `.output/public` to the `gh-pages` branch. Pages keeps serving that branch, so the address does not change.
