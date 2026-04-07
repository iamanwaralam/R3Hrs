# R3HRS Platform

Premium React/Vite marketing site for the R3 brand, positioned as a structured follicle recovery system. The project is optimized for an English-first launch with prerendered route-specific metadata, static deployment, and a scalable content/feature structure for future acquisition, commerce, professionals, and retention flows.

## Project Overview

- Framework: React 18 + Vite
- Routing: `react-router-dom`
- SEO: route-specific metadata generated from shared config and injected into built HTML after the Vite build
- Content model: domain-based data files under `src/data`
- Feature boundaries:
  - acquisition
  - commerce
  - professionals
  - retention

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

This runs the full production pipeline:

1. `vite build`
2. `scripts/prerender-seo.mjs`
3. `scripts/generate-sitemap.mjs`
4. `scripts/cleanup-dist-assets.mjs`

## Preview

```bash
npm run preview
```

## SEO Prerender Flow

This project does not rely only on client-side Helmet metadata. Instead, build-time SEO is handled in two layers:

1. Route/page metadata is defined in `src/data/pageMeta.js`
2. Shared metadata logic is built in `src/utils/createSeoConfig.js`
3. `scripts/prerender-seo.mjs` reads those entries and writes route-specific metadata into built HTML files in `dist/`

The result:

- canonical tags are present in the initial HTML
- Open Graph tags are present in the initial HTML
- Twitter card tags are present in the initial HTML
- robots directives are present in the initial HTML
- JSON-LD structured data is present in the initial HTML

## Sitemap Generation

The sitemap source of truth is the build script:

- `scripts/generate-sitemap.mjs`

It generates:

- `dist/sitemap.xml`

from the shared route/content metadata in:

- `src/data/pageMeta.js`

There is intentionally no maintained static `public/sitemap.xml`. If routes or article entries change, rebuild the project so the sitemap stays in sync.

## Required Environment Variables

Create a local `.env` file or configure your deployment platform with the following values.

### Required for contact form delivery

- `VITE_CONTACT_FORM_ENDPOINT`
  - JSON POST endpoint for the contact form
  - expected payload:
    - `name`
    - `email`
    - `message`

### Optional request handling

- `VITE_REQUEST_TIMEOUT_MS`
  - optional frontend request timeout in milliseconds
  - defaults to `10000`

### Required for checkout

Use one of these two options:

- `VITE_CHECKOUT_URL`
  - direct checkout destination URL

or

- `VITE_CHECKOUT_ENDPOINT`
  - JSON POST endpoint that creates or returns a checkout URL

### Optional asset delivery variables

- `VITE_R3_LOGO_URL`
- `VITE_R3_LOGO_SRCSET`
- `VITE_R3_LOGO_SVG_URL`
- `VITE_R3_LOGO_SVG_SRCSET`
- `VITE_R3_PRODUCT_URL`
- `VITE_R3_PRODUCT_SRCSET`
- `VITE_R3_PRODUCT_AVIF_URL`
- `VITE_R3_PRODUCT_AVIF_SRCSET`
- `VITE_R3_PRODUCT_WEBP_URL`
- `VITE_R3_PRODUCT_WEBP_SRCSET`

### Optional page-specific social images

- `VITE_R3_SOCIAL_DEFAULT_URL`
- `VITE_R3_SOCIAL_HOME_URL`
- `VITE_R3_SOCIAL_SCIENCE_URL`
- `VITE_R3_SOCIAL_PRODUCT_URL`
- `VITE_R3_SOCIAL_PROFESSIONALS_URL`
- `VITE_R3_SOCIAL_BLOG_URL`
- `VITE_R3_SOCIAL_AUTHORITY_URL`
- `VITE_R3_SOCIAL_CONTACT_URL`

## Deployment Notes

- Deploy the built `dist/` output as static files.
- Your host must serve route-specific HTML files generated during the build, not rewrite every request to only the root `index.html`.
- `dist/sitemap.xml` is the sitemap that production should serve.
- `public/robots.txt` is copied into the build and points crawlers to `https://r3hair.com/sitemap.xml`.
- Arabic-prefixed routes are treated as unpublished aliases for now:
  - canonicalize to English
  - use `noindex,follow`
  - do not publish Arabic as a true localized SEO variant until translated content exists

## Contact Form Abuse Protection

The frontend includes lightweight anti-spam protection:

- hidden honeypot field
- minimum fill-time check
- graceful success response for obvious bot submissions

Backend expectation for the contact endpoint:

- validate `name`, `email`, and `message`
- implement rate limiting
- implement server-side spam filtering or bot detection
- ignore unexpected hidden-field payloads
- return JSON with a stable `message` field on failure when possible

## Production Validation

Before launch, confirm:

1. `npm run build` passes
2. `dist/` contains route-specific HTML files
3. `dist/sitemap.xml` is generated
4. contact env vars are configured if contact should be live
5. checkout env vars are configured if checkout should be live
6. deployed pages expose the expected canonical, OG, Twitter, robots, and JSON-LD tags in initial HTML
