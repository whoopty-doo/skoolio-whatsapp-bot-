# Skoolio website

Independent static Astro + TypeScript + Tailwind CSS website. The existing Worker and backend are not part of this build.

## Local development

```sh
cd website
npm ci
npm run dev
```

Open http://localhost:4321 (Afrikaans: /af/). `npm run build` checks TypeScript and produces `dist/`. `npm run preview` serves that build.

## Editing

- `src/config/site.ts`: bilingual copy, navigation, product section registry.
- `src/styles/global.css`: shared design tokens, responsive layouts, animation and reduced-motion support.
- `src/components/`: navigation, brand, buttons, homepage, original CSS illustration and interactive activity preview.
- `src/content/legal/*.md`: separate English/Afrikaans privacy and terms files, rendered through Astro content collections (including account deletion). Replace pending placeholders with approved documents and update the schema status when policies are approved.
- `src/pages/[...path].astro`: intentionally pending detail pages; replace with verified content as the site expands.

Fonts are bundled locally. No analytics, cookies or account/backend integrations are introduced. Images are local; public Skoolio videos are loaded on user request. PlaySmart uses original portal artwork and character introductions. RunSmart remains a labelled interface concept. A published Tina Cowley lesson example appears only on its own Learning World page.

## Content provenance and launch work

Product capabilities and corporate positioning come from the owner's supplied phase-one creative brief. The seven supplied brand assets were inspected; exact palette values and asset usage are documented in DESIGN-SYSTEM.md. No pricing, testimonials, certifications, partnerships, statistics or real product media are invented. Additional product media, approved policy text and fuller secondary-page content remain pending. Contact email and phone are from the supplied email-signature image.

Set `PUBLIC_SITE_URL` to the approved preview/production URL for sitemap and canonical/hreflang metadata. The local fallback for sitemap URLs is http://localhost:4321. Indexing is disabled in `site.preview`, `public/robots.txt` and `public/_headers`; update all three only for an approved launch. Central pricing/download values intentionally remain empty.

## Automatic GitHub → Cloudflare Pages deployment

The existing repository provides Git version control. A path-filtered GitHub workflow checks this website on pushes and pull requests. No commit, push or cloud project creation has been performed by the initial build.

Connect this GitHub repository to a **new, isolated Cloudflare Pages project** using Pages Git integration:

| Setting | Value |
| --- | --- |
| Root directory | `website` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION=22` |
| Build watch include path | `website/*` |
| Production branch | Select the website's approved release branch |

Git integration automatically builds commits and provides branch/PR previews. Start on the generated pages.dev address. Do not attach the production domain during design review. No Astro Cloudflare server adapter is needed: this project outputs static files compatible with Pages. The existing root Wrangler configurations belong to the backend and must not be used to deploy this website.

Cloudflare reference: https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/
Static build configuration: https://developers.cloudflare.com/pages/configuration/build-configuration/

External setup remains pending until the GitHub branch and new Pages project are connected. This preparation does not alter DNS, email, APIs, Workers, or backend infrastructure.

## Browser verification

With the dev server running, `node scripts/browser-check.mjs` checks desktop and mobile overflow, homepage links, menu interactions, keyboard tabs, PlaySmart and RunSmart tabs, Afrikaans content and Markdown rendering in local Chrome. Screenshots are written to ignored `artifacts/`. The script uses Node's built-in WebSocket and a temporary Chrome profile. Set `PREVIEW_URL` to use another local port. Chrome's default macOS path is used.

Design system, brand provenance and phase-one architecture: [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

Original asset provenance and parent/centre scope: [PORTAL-ASSETS.md](PORTAL-ASSETS.md).
