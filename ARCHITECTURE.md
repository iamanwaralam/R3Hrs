# R3HRS Platform Architecture

## Current Stack

- React 18
- Vite 5
- React Router
- React Helmet Async
- Static build with post-build SEO prerendering

## Current Folder Structure

```text
r3hrs-platform
├── public
│   ├── images
│   └── robots.txt
├── scripts
│   ├── cleanup-dist-assets.mjs
│   ├── generate-sitemap.mjs
│   └── prerender-seo.mjs
├── src
│   ├── app
│   │   └── routes
│   ├── components
│   │   ├── common
│   │   └── sections
│   ├── constants
│   ├── data
│   ├── features
│   │   ├── acquisition
│   │   ├── commerce
│   │   ├── professionals
│   │   └── retention
│   ├── hooks
│   ├── layouts
│   ├── modules
│   ├── pages
│   ├── services
│   ├── utils
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```

## Route Structure

Primary route definitions live in:

- `src/app/routes/pageConfig.js`
- `src/app/routes/AppRoutes.jsx`

Current published routes:

- `/`
- `/science`
- `/product`
- `/professionals`
- `/blog`
- `/blog/:slug`
- `/authority`
- `/contact`

Arabic-prefixed routes are also generated as unpublished aliases:

- `/ar/...`

These are intentionally not treated as true localized SEO routes until translated content exists.

## Feature Boundaries

The codebase is now separated by feature ownership where useful:

- `src/features/acquisition`
  - hero entry
  - problem definition
  - FAQ experience
  - future AI analysis / report gate boundary

- `src/features/commerce`
  - product showcase
  - proof stack wrapper
  - protocol experience
  - checkout service boundary

- `src/features/professionals`
  - concierge flow section
  - whitepaper access section
  - contact service boundary

- `src/features/retention`
  - vault entry scaffold
  - milestone card
  - adherence meter
  - vault local state service

These feature folders are intentionally light right now. They prepare the codebase for future business logic without changing the current UI model.

## Content and Data Model

Route and section content is stored in `src/data`, not inside page components.

Key files:

- `src/data/home.js`
- `src/data/product.js`
- `src/data/faq.js`
- `src/data/blog.js`
- `src/data/blogMeta.js`
- `src/data/authority.js`
- `src/data/pageMeta.js`

This keeps page components focused on composition rather than content authoring.

## SEO Pipeline

SEO is handled in two layers:

1. Runtime metadata for client-side navigation
   - `src/hooks/usePageSeo.js`
   - `src/components/common/Seo.jsx`

2. Build-time metadata injection for initial HTML
   - `scripts/prerender-seo.mjs`

Metadata definitions are sourced from:

- `src/data/pageMeta.js`
- `src/utils/createSeoConfig.js`
- `src/utils/schema.js`

The build writes route-specific:

- title
- meta description
- canonical
- hreflang
- robots
- Open Graph
- Twitter card tags
- JSON-LD

directly into built HTML files inside `dist/`.

## Sitemap Source of Truth

The sitemap source of truth is:

- `scripts/generate-sitemap.mjs`

It generates:

- `dist/sitemap.xml`

from:

- `src/data/pageMeta.js`

There is no maintained static sitemap file in `public/`.

## Build Flow

`npm run build` executes:

1. `vite build`
2. `scripts/prerender-seo.mjs`
3. `scripts/generate-sitemap.mjs`
4. `scripts/cleanup-dist-assets.mjs`

This means the final deployable output in `dist/` is more than a default Vite build:

- route HTML has prerendered metadata
- sitemap is generated from shared page metadata
- unused heavy support images are removed from the final output

## Services and Environment

The current live service boundaries are minimal and env-driven:

- `src/services/userService.js`
  - contact form submission
  - checkout session initialization

Required production env vars:

- `VITE_CONTACT_FORM_ENDPOINT`
- `VITE_CHECKOUT_URL` or `VITE_CHECKOUT_ENDPOINT`

If these are not configured, the app intentionally falls back to clear user-facing error states instead of pretending the flows are live.

## Notes for Future Implementation

This repo is now structured to support future work without another major reorganization:

- AI analysis
- report gate / lead capture
- professional dossier flows
- retention/vault flows
- richer commerce integration

Those systems are not fully implemented yet, but the feature boundaries are prepared for them.
