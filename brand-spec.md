# Leopis Digital brand and redesign record

## Source and assets

- Authoritative source: `leopis1988/leopisdigital`, branch `main`.
- Live identity reference: <https://leopisdigital.com/>.
- Original logo: `logo.png` (preserved unchanged). The site header uses its optimized derivative at `images/webp/logo.webp`.
- Real product photos are catalog-linked. Optimized local derivatives live under `images/webp/`; source originals remain under `images/sheet/`.
- The current source HTML, CSS, and actual storefront are the UI reference. No screenshot asset is stored in this repo.

## Brand system observed in the source

- Core palette: deep navy `#0d327f`, blue `#1558ca`, gold `#f5a623`, ink `#18263b`, muted blue-gray `#65758b`, and pale blue-gray `#f3f7fc`.
- Typography: Montserrat for the Latin storefront, with Noto Sans Sinhala and Noto Sans Tamil for localized text.
- Visual cues: deep-blue commerce surfaces, gold primary actions, crisp white product cards, rounded search and filter controls, genuine product photography, and clear WhatsApp ordering.
- Brand essence: an approachable Sri Lankan online retailer for shoppers who want to browse a broad product range and confirm order details directly.

## Redesign · Preserve

**Preserve:** logo and brand colors; catalog facts, real product images, current review sources and counts; route slugs and anchors; shop 1–5 segmentation; product search and filters; the persisted cart; checkout/payment choices; WhatsApp order handoff; campaign and featured sections; English, Sinhala and Tamil; accessibility semantics; Supabase configuration; policy and delivery wording.

**Improve:** mobile search/cart layout, spacing and hierarchy, readable catalog cards with uncropped product photos, touch target sizes, keyboard focus, reduced-motion handling, and loading weight for locally hosted images. Technical SEO changes remain evidence-based and do not add business or policy claims.

**Remove:** no page, catalog fact, review, policy, storefront feature, or existing content block is removed by this work.

**Protected contracts:** all JavaScript hooks, element IDs, URL structure, persistent-state keys, catalog schema, payment/order flow, language controls, public business claims, external service settings, and `CNAME` remain unchanged.

## Design read and implementation dials

- Artifact: production static e-commerce storefront and generated product/category pages.
- Audience: Sri Lankan shoppers browsing on mobile and desktop.
- Visual language: brand-faithful, editorial retail hierarchy with a stable catalog grid.
- Mode: Redesign · Preserve; high brand fidelity, moderate visual variance, low-motion feedback, commerce-level information density, and high dependence on authentic product imagery.
- Decisions: preserve the existing navy/blue/gold system, Montserrat plus Sinhala/Tamil support, rounded input controls, and the current product grid; use restrained elevation, clearer spacing, hover/focus feedback, and no decorative fabricated stats.

## Before-and-after risk record

- Highest-risk change: CSS can unintentionally alter the existing search/cart/filter flow on narrow screens; keep DOM and IDs intact and validate source hooks and responsive rules.
- Image risk: WebP re-encoding can lose detail or transparency. Derivatives are capped at 1200 px and quality 82; originals are retained, and sample output was visually checked.
- Rollback: revert the relevant stylesheet, metadata, generator, or catalog-reference commit. Restoring original image URLs does not require deleting originals or changing external services.
