# AAEM Technologies

Professional Angular landing website for **AAEM Technologies**, an Australian business building websites, mobile apps, custom software, cloud/API systems, and AI automation for small businesses.

Domain: `aaemtechnologies.com`

## Local Setup

```bash
npm install
npm start
```

The local development server runs with Angular CLI. Open the URL printed in the terminal.

## Production Build

```bash
npx ng build --configuration production --output-path dist/cloudflare
```

The production output is generated at:

```text
dist/cloudflare/browser
```

## Cloudflare Pages

Use these Cloudflare Pages settings:

- Framework preset: Angular
- Production branch: main
- Build command: `npx ng build --configuration production --output-path dist/cloudflare`
- Build output directory: `dist/cloudflare/browser`

## Project Notes

- Angular standalone components
- SCSS styling
- Angular routing configured for future pages
- Single-page landing experience with anchor navigation
- Basic SEO and Open Graph meta tags
