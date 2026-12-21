# Website project decisions

**Last consolidated:** 20 December 2026  
**Updated:** 21 December 2026 (confirmed business details, quick links page, WhatsApp custom dish request, repository transfer, new logo and favicons).  
**Sources:** Website planning conversation on 19–20 December 2026; business details and new feature decisions on 21 December 2026; current repository files and documentation inspected 20–21 December 2026.

## Goal

Create a simple, free or near-zero-cost online presence that Wao Pao can promote itself. The user initially preferred a single-page/static website and wanted to start small, using GitHub Pages where possible. A dedicated menu page and community pages were subsequently included as the project took shape.

## Repository and hosting

- Repository: [wao-pao/Wao-Pao-Site](https://github.com/wao-pao/Wao-Pao-Site) (originally created under `yadav-prakhar` and transferred to the `wao-pao` organisation on 21 December 2026).
- The user wanted the repository created in their own GitHub account so it could be transferred later if needed; it has since been moved to the Wao Pao organisation.
- Hosting target: GitHub Pages, deployed from `main` and the repository root.
- Live project URL: https://wao-pao.github.io/Wao-Pao-Site/
- The repository is public and its default branch is `main`.
- A custom domain is to be bought/connected later; it has not been selected or confirmed.

## Current site architecture

The repository currently contains:
- `index.html` — homepage, story, featured menu, community introduction and visit details.
- `menu.html` — full menu and category filters, with the custom dish request as its own menu group and filter pill at the end.
- `links.html` — quick links page for the table QR code: menu, custom dish request, call, directions and site links.
- `community.html` — Good Samaritan Board, photo wall introduction and Community Table concept.
- `photo-wall.html` — photo wall landing page awaiting approved community photographs.
- `styles.css`, `inner.css`, and `script.js`.
- `assets/` — self-hosted fonts and licences, supplied logo originals (`assets/logos/source/`), optimised WebP logo derivatives, favicons and Apple touch icon (`assets/icons/`), the table QR artwork (`assets/qr/`), and the retired `assets/favicon.deprecated.svg`.

## Implementation sync — 20 December 2026

A review of the repository after the latest site changes confirmed these implementation facts (operational rules live in `AGENTS.md` and `docs/`):

- Fonts are self-hosted in `assets/fonts/` (SIL Open Font License) with `font-display: swap`; the site makes no third-party font, script or tracker requests.
- Accessibility baseline: skip link to `<main id="main" tabindex="-1">`, visible `:focus-visible` outlines, `aria-current`/`aria-pressed`/`aria-expanded`/`aria-controls`, decorative glyphs hidden with `aria-hidden`, `prefers-reduced-motion` support, and `overflow-x: clip` to prevent horizontal page overflow.
- Contrast-driven tokens: `--muted` is `#655e54`, `--orange` is `#d95f36` (large display/decor only), and `--accent-text` is `#b94a25` for small accent text and links on cream/paper.
- Progressive enhancement uses an inline `js` class on `<html>`: all menu items and mobile nav links stay visible without JavaScript, while filter tabs are hidden until script runs. The mobile navigation toggle closes on Escape (returning focus), outside click, link click and breakpoint change.
- All five pages carry unique titles/descriptions plus Open Graph basics (`og:site_name`, `og:title`, `og:description`, `og:type`), `theme-color` and favicon links. Canonical URLs, `og:url` and `og:image` remain unset until the custom domain and approved share imagery exist.
- Every page links the icon set in `assets/icons/` (`favicon.ico`, 16px/32px PNGs and `apple-touch-icon.png`). The old orange “W” favicon is preserved as `assets/favicon.deprecated.svg` and is no longer referenced.
- Headers use the compact bun-and-heart emblem cropped from the approved Bun logo beside the HTML “wao pao” wordmark; footers and the quick links page use the full rounded logo (`assets/logos/wao-pao-logo-rounded.webp`). Source originals remain untouched in `assets/logos/source/`; `.DS_Store` is ignored via `.gitignore`.

## Update — 21 December 2026

- The owner confirmed the public business details: phone/WhatsApp +91 80770 22169, address Vidhya Vihar Phase 2, opposite Suvidha Market, Kargi Chowk, Dehradun, Uttarakhand, and opening hours 8 AM – 12 midnight. Opening days and any weekly closure were not specified; do not claim "open daily".
- Added `links.html`, a mobile-first quick links page intended to be the destination of a QR code on restaurant tables. Primary links: menu, custom dish request on WhatsApp, call and Google Maps directions. Secondary links: story, community, photo wall and Instagram.
- Added custom dish requests: a green callout band at the end of the menu groups (`menu.html`, selectable via its own "Custom dish" pill) and a card on `links.html`, all opening WhatsApp with a prefilled message. This is a static deep link only — no form, backend, payments or online ordering. Copy says staff will let people know what's possible.
- Added "Links" to the footer of every page and updated visit details on `index.html` with tap-to-call, WhatsApp, Google Maps and current hours.
- The table QR code artwork was supplied and stored at `assets/qr/wao-pao-table-qr.png`; it encodes `https://qrfy.io/Uc0vozwRpu`, which resolves to the live `links.html` page. It is a print asset only and is not loaded by the website.

## Update — 21 December 2026 (repository transfer, logo and QR)

- The repository moved from `yadav-prakhar/Wao-Pao-Site` to the [wao-pao organisation](https://github.com/wao-pao/Wao-Pao-Site). GitHub Pages is verified live at https://wao-pao.github.io/Wao-Pao-Site/ and the local `origin` remote points to the new organisation.
- The user confirmed that `Wao Pao Logo - Bun.png` is the actual logo. It is stored at `assets/logos/source/wao-pao-logo-bun.png`; the rounded variant is the supplied app-icon treatment. The “Good Things Happen” line-art variant and the compressed duplicate remain source-only alternates and are not used on the website.
- Compact web derivatives were generated from the canonical logo: `assets/logos/wao-pao-emblem.webp` (heart/bun/bowl emblem for headers) and `assets/logos/wao-pao-logo-rounded.webp` (full rounded logo for footers and `links.html`). Favicons and the Apple touch icon live in `assets/icons/`.
- The old favicon was renamed to `assets/favicon.deprecated.svg` and removed from all page references.
- Table QR generation is complete: the supplied artwork is stored at `assets/qr/wao-pao-table-qr.png` and its shortlink currently redirects to `links.html`. If the final URL changes, update the destination in the QR service rather than editing the artwork.

## Technical constraints

The current implementation direction is:
- Static HTML, CSS and vanilla JavaScript.
- No framework, build step, package manager, server, database or runtime dependency.
- Keep it inexpensive and easy for the restaurant team to maintain.
- Mobile-first, especially for visitors arriving from Instagram or a QR code.
- Preserve the existing visual aesthetic and avoid clutter.
- Do not introduce online ordering, payments, accounts, databases or backend services without an explicit separate decision and operational owner.

These constraints are also recorded in `AGENTS.md`, `docs/OPERATIONS.md` and `docs/ROADMAP.md`.

## Content and missing details

Confirmed by the owner on 21 December 2026:
- Phone / WhatsApp: +91 80770 22169.
- Address: Vidhya Vihar Phase 2, opposite Suvidha Market, Kargi Chowk, Dehradun, Uttarakhand.
- Opening hours: 8 AM – 12 midnight (opening days not specified).

Details still awaiting confirmation or assets:
- Opening days / weekly closure.
- Real restaurant and food photographs.
- Custom domain.

The Instagram URL supplied by the user is https://www.instagram.com/wowpao_official/.

Never replace unconfirmed details with guessed business information, stock photos presented as real, invented testimonials or fabricated event information.

## Community features requested for the website

The user specifically asked to include:
- A dedicated menu page using known menu items and rates.
- A photo wall.
- A Good Samaritan board.
- A community evening dinner / gathering concept.

The community features should fit the existing aesthetic and not clutter the site. The photo wall is a landing/placeholder concept, not a public upload system.
