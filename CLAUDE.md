# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install
npm start                                  # ng serve
npm test                                   # ng test (Vitest + jsdom)
npx ng test --include "src/app/app.spec.ts"  # single spec file
npx ng build --configuration production --output-path dist/cloudflare   # Cloudflare Pages build
```

Cloudflare Pages settings: preset Angular, production branch `main`, output directory `dist/cloudflare/browser`. Domain: `aaemtechnologies.com`. Deploys automatically from AAEM-Technologies/aaem-website.

## Architecture

Single-page marketing landing site for AAEM Technologies (Angular 21, standalone components, SCSS, no NgModules).

- `src/app/app.html` composes the page from section components in `src/app/components/` (`header`, `hero`, `services`, `portfolio`, `about`, `contact`, `footer`). Each component has its own `.ts/.html/.scss` trio.
- Navigation is anchor-based (`#home`, `#services`, `#portfolio`, `#about`, `#contact`). `app.routes.ts` only redirects everything to `''`; the router is present for future pages. A new section needs a component, an entry in `app.ts` imports and `app.html`, and a `navItems` entry.
- All copy (nav items, services, projects, contact details) is typed constants in `src/app/models/site-content.ts`. Edit content there rather than in templates.
- Global styles in `src/styles.scss`; static assets (favicons, `images/`, `app-ads.txt`) in `public/`. SEO/Open Graph tags are in `src/index.html`.
- Prettier: 100-column width, single quotes, Angular parser for HTML.
