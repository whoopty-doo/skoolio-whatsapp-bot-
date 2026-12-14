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
- `src/content/legal/*.md`: published PlaySmart policies migrated from WordPress, rendered through Astro content collections. Edit each policy independently. English source documents are shared by both language routes; Afrikaans pages explicitly identify the English content until published translations are available. See [LEGAL-MIGRATION.md](LEGAL-MIGRATION.md) for original URLs, source metadata and update instructions.
- `src/pages/[...path].astro`: intentionally pending detail pages; replace with verified content as the site expands.

Fonts are bundled locally. No analytics, cookies or account/backend integrations are introduced. Images are local; public Skoolio videos are loaded on user request. PlaySmart uses original portal artwork and character introductions. RunSmart remains a labelled interface concept. A published Tina Cowley lesson example appears only on its own Learning World page.

## Content provenance and launch work

Product capabilities and corporate positioning come from the owner's supplied phase-one creative brief. The seven supplied brand assets were inspected; exact palette values and asset usage are documented in DESIGN-SYSTEM.md. No pricing, testimonials, certifications, partnerships, statistics or real product media are invented. The published PlaySmart legal policies were migrated from WordPress on 14 December 2026. These remain specifically PlaySmart policies; they are not relabelled as policies for every Skoolio product. Additional product media and fuller secondary-page content remain pending. Contact email and phone are from the supplied email-signature image.

Set `PUBLIC_SITE_URL` to the approved preview/production URL for sitemap and canonical/hreflang metadata. The local fallback for sitemap URLs is http://localhost:4321. Indexing is disabled in `site.preview`, `public/robots.txt` and `public/_headers`; update all three only for an approved launch. Central pricing/download values intentionally remain empty.

## Automatic GitHub → Cloudflare Pages deployment

The website is versioned in `whoopty-doo/skoolio-whatsapp-bot-`, on branch `website/skoolio-preview-20261213`. A path-filtered GitHub workflow checks this website on pushes and pull requests.

Cloudflare Pages project `skoolio-website-preview` is connected to that branch through native GitHub integration:

| Setting | Value |
| --- | --- |
| Root directory | `website` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION=22` |
| Build watch include path | `website/*` |
| Production branch | `website/skoolio-preview-20261213` (preview project only) |
| Site URL | `https://skoolio-website-preview.pages.dev` |
| Production environment variable | `PUBLIC_SITE_URL=https://www.skoolio.co.za` |
| Preview environment variable | `PUBLIC_SITE_URL=https://skoolio-website-preview.pages.dev` |
| Environment variable | `ASTRO_TELEMETRY_DISABLED=1` |

Git integration is configured to build commits and provide branch/PR previews, but automatic push triggering has not yet been verified (see status below). Start on the generated pages.dev address. Do not attach the production domain during design review. No Astro Cloudflare server adapter is needed: this project outputs static files compatible with Pages. The existing root Wrangler configurations belong to the backend and must not be used to deploy this website.

Cloudflare reference: https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/
Static build configuration: https://developers.cloudflare.com/pages/configuration/build-configuration/

Cloudflare accepted the GitHub source configuration and successfully cloned and built the website when a deployment was explicitly triggered through the Pages API. Two subsequent Git pushes did not create automatic deployments. Check/reconnect the Cloudflare GitHub application and its repository access in the dashboard, then verify a website commit produces a successful push-triggered deployment. Do not treat automatic deployment as complete until this succeeds.

Cloudflare's term "production branch" identifies the branch served at this project's pages.dev address. On 14 December 2026, the owner explicitly approved switching `www.skoolio.co.za` with the current unfinished pages and legal placeholders. The `www` custom domain is attached to Pages, and the production site URL is configured. DNS cutover remains pending: the available Cloudflare OAuth login has Pages access but no DNS-record access. No DNS, mail, apex-domain, or application-subdomain records were changed. Search indexing remains disabled while content is unfinished.

To complete the approved cutover, use Cloudflare's custom-domain setup for this project, or update only the existing `www` website DNS record to `CNAME www → skoolio-website-preview.pages.dev` (proxied). Record its previous value first for rollback. Preserve all other records, including the apex, mail and application subdomains. Verify Pages reports the custom domain active and that `https://www.skoolio.co.za/` serves the new site over HTTPS. Do not declare the switch complete until these checks pass.

The first Git-backed Pages deployment succeeded on 13 December 2026. The preview responds over HTTPS with `X-Robots-Tag: noindex, nofollow`. GitHub's website and existing support-platform checks both passed. The domain's authoritative nameservers are already Cloudflare; website cutover belongs there, not in xneelo's DNS editor. The existing production website remains in place until the pending DNS cutover is completed.

## Browser verification

With the dev server running, `node scripts/browser-check.mjs` checks desktop and mobile overflow, homepage links, menu interactions, keyboard tabs, PlaySmart and RunSmart tabs, Afrikaans content and Markdown rendering in local Chrome. Screenshots are written to ignored `artifacts/`. The script uses Node's built-in WebSocket and a temporary Chrome profile. Set `PREVIEW_URL` to check another local port or the hosted preview. Chrome's default macOS path is used.

Design system, brand provenance and phase-one architecture: [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

Original asset provenance and parent/centre scope: [PORTAL-ASSETS.md](PORTAL-ASSETS.md).
