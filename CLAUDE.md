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

- `src/pages/Index.tsx` is the whole site: a fixed top `Navbar` (glass bar, scroll-spy, ⌘K search, theme toggle, mobile Sheet menu) over one `<main>` that stacks Hero, CaseStudies (id `work`), Experience, Skills, Projects, Certifications (id `education`, also holds Education), About and Contact, then Footer. Sections share the `Section` frame (`src/components/Section.tsx`). `NotFound` handles every other route.
- Content is hard-coded in each section component, as module-level arrays such as `experiences`, `projects` and `skillCategories`. There is no CMS or API. To change site content, edit those arrays. `CaseStudies` and `SystemMap` hold only facts the owner confirmed, so leave a field out rather than guess it. Shared constants live in `src/lib/site.ts` (name, email, GitHub, LinkedIn, section list, `goTo`, `copyEmail`), so the email is edited there only.
- `src/components/ui/` is generated shadcn/ui code (config in `components.json`); Tabs, Sheet, Dialog, Command, Button and Sonner are in use, the rest is unused.
- Design tokens live in `src/index.css` as HSL variables with a light theme in `:root` and a dark theme in `.dark` (next-themes, class strategy, system default). `--primary` is amber and is used as a fill; use `text-signal` for amber text, because it is darker in light mode to keep 4.5:1 contrast. Fonts are Bricolage Grotesque (`font-display`, headings) and Geist (`font-sans`, body). Shared classes: `.panel`, `.chip`, `.bg-grid`, `.map-node`. The only automatic motion is the `.trace` SVG draw in `SystemMap`, which respects reduced motion. `CommandMenu` is the Ctrl/⌘+K palette.
- `App.tsx` wraps the router in providers (Helmet, React Query, Tooltip, toasters). React Query is set up but no component uses it.
- SEO metadata lives in two places: static tags in `index.html` and `<Helmet>` in `Index.tsx`. Helmet overrides the title and description at runtime, so edit both. The canonical URL there is `https://jahid.dev`, while the site is deployed at `jahid114.github.io`.
- TypeScript is deliberately loose (`strict: false`, `strictNullChecks: false`), so don't expect the compiler to catch null errors.

## Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`. The repo is `jahid114/jahid114.github.io` (a user site served at the domain root, so Vite needs no `base`). The repo's Pages source must stay set to "GitHub Actions". Routing uses `BrowserRouter`, and the workflow copies `dist/index.html` to `dist/404.html` so unknown paths still load the app. Any new client-side route will rely on that fallback.
