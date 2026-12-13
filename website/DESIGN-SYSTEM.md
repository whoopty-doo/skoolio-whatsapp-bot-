# Skoolio design system — phase one

## Brand evidence

All seven supplied files were inspected for dimensions, alpha channels and dominant pixel colours. Original PNG artwork is copied unchanged into `public/brand/`.

| Asset | Dimensions | Use |
| --- | --- | --- |
| Master Light PNG | 661 × 98, transparent | Preserved original master |
| Slogan Dark PNG | 660 × 176, transparent | Light-background logo |
| Slogan Light PNG | 660 × 176, transparent | Dark-background logo |
| Both email PNGs | 834 × 417, opaque | Contact details and palette evidence |
| Both 3× slogan JPGs | 1979 × 525, opaque white | Reference; transparent PNGs are preferable on dark backgrounds |

Exact solid colours found in the PNGs: yellow `#EFCA19`, turquoise `#00A7A6`, logo black `#010101`, white `#FFFFFF`. Interface foundations: obsidian `#101114`, soft grey `#F5F7FA`. Purple is a supporting PlaySmart interface colour, not an extracted corporate brand colour.

Original logos retain aspect ratio and artwork. The glasses motif is a CSS viewport onto the original PNG (x=186, y=0, width=234, height=98); no tracing, replacement lettering, recolouring or redrawn logo. Images are small transparent originals, with explicit dimensions to prevent layout shift. Larger product media slots are reserved for responsive Astro image assets once originals are supplied.

## Visual language

Manrope variable display typography; DM Sans variable body typography, locally served. Dark corporate hero and ecosystem, light editorial/product sections, purple learning universe, restrained turquoise management UI, yellow primary actions. Central design tokens live in `src/styles/global.css` via Tailwind's `@theme` and CSS custom properties.

## Components and architecture

- `Brand`: unmodified light/dark original logo.
- `Glasses`: original yellow-glasses motif.
- `Navigation`, `Button`, `Base`: shared navigation, actions, metadata and footer.
- `ProductShowcase`: product cards generated from the central product registry.
- `InteractiveShowcases`: accessible, progressively enhanced PlaySmart and RunSmart tab interfaces.
- `Home`: corporate story and ecosystem, audiences, mission and onboarding.
- `src/config/site.ts`: English/Afrikaans copy, products, features, pricing, downloads, route registry and contact details.
- `src/content/legal`: independent Markdown privacy, terms and account deletion pages per language.

The owner's creative brief is the source of product capabilities. Contact details come from the supplied email image. Commercial pricing remains unconfirmed. Genuine PlaySmart crew artwork and introductions now come from the owner-supplied portals; original asset provenance is in PORTAL-ASSETS.md. Download/setup links are explicitly scoped by audience. The Tina Cowley lesson example stays on its own route. RunSmart charts remain illustrative, without purported live data or performance promises.

## Accessibility and performance

Native links and buttons, visible keyboard focus, skip link, semantic headings, language attributes, ARIA tabs with arrow/Home/End navigation, mobile navigation with Escape dismissal. Reduced-motion preferences disable animation and smooth scrolling. Dashboard motion starts on intersection. Lightweight native TypeScript handles these interactions; React, Motion and Three.js are unnecessary for the current behaviours. No canvas, external imagery, runtime font services or autoplay video.

## Routes and discovery

All requested routes are scaffolded in both languages. Product landing pages use only brief-supplied capabilities. Demo/contact routes offer email and phone links rather than implying an unimplemented booking system. Phase one prioritises the homepage; expanded secondary content and approved legal documents are pending.

Open Graph metadata, Organization structured data, and XML sitemap are generated. Set `PUBLIC_SITE_URL` to the approved deployment URL to enable canonical/hreflang URLs and production sitemap origins. Until then, the sitemap explicitly uses the local preview origin. Preview indexing remains disabled in meta tags, robots.txt and Cloudflare headers.

## Deployment

Existing GitHub build checks and isolated Cloudflare Pages Git integration settings remain in README.md. Native Pages Git integration provides automatic branch previews once the repository is connected. No cloud connection, publication, DNS change, backend integration or remote push is part of this phase-one local build.
