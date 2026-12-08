# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Vite dev server on port 8080 (binds `::`)
- `npm run build` — production build to `dist/`
- `npm run lint` — ESLint
- `npm run preview` — serve the built `dist/`

There is no test runner configured. Use `npm` (`package-lock.json` is the only lockfile). Node version is pinned to 26 via `.nvmrc` and `engines`.

## Architecture

A single-page personal portfolio: Vite + React 18 + TypeScript + Tailwind + shadcn/ui, with the `@/` alias mapped to `src/`.

- `src/pages/Index.tsx` is the whole site. It lays out a sticky left rail (`Navbar`, which is also the mobile top bar) beside one content column, and stacks the sections in this order: Hero, CaseStudies (id `work`), Experience, Skills, Projects, Certifications (id `education`, also holds Education), About, Contact, Footer. `NotFound` handles every other route.
- Content is hard-coded in each section component, as module-level arrays such as `experiences`, `projects` and `skillCategories`. There is no CMS or API. To change site content, edit those arrays. `CaseStudies` holds only facts the owner confirmed, so leave a field out rather than guess it. The email address `jahidctgcse@gmail.com` is repeated in Navbar and Contact, so update both.
- `src/components/ui/` is generated shadcn/ui code (config in `components.json`) that the current design no longer uses; the sections are plain Tailwind. Don't reintroduce cards, gradients or section pills.
- Design tokens live in `src/index.css` as HSL variables: paper background, ink text, one ultramarine `--primary`. Fonts are Familjen Grotesk (`font-sans`, headings and UI) and Source Serif 4 (`font-serif`, body). The only motion is the hero SVG diagram drawing once (`.trace`), and it respects reduced motion.
- `App.tsx` wraps the router in providers (Helmet, React Query, Tooltip, toasters). React Query is set up but no component uses it.
- SEO metadata lives in two places: static tags in `index.html` and `<Helmet>` in `Index.tsx`. Helmet overrides the title and description at runtime, so edit both. The canonical URL there is `https://jahid.dev`, while the site is deployed at `jahid114.github.io`.
- TypeScript is deliberately loose (`strict: false`, `strictNullChecks: false`), so don't expect the compiler to catch null errors.

## Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`. The repo is `jahid114/jahid114.github.io` (a user site served at the domain root, so Vite needs no `base`). The repo's Pages source must stay set to "GitHub Actions". Routing uses `BrowserRouter`, and the workflow copies `dist/index.html` to `dist/404.html` so unknown paths still load the app. Any new client-side route will rely on that fallback.
