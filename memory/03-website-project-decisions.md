# Website project decisions

**Last consolidated:** 20 December 2026  
**Updated:** 21 December 2026 (confirmed business details, quick links page, WhatsApp custom dish request).  
**Sources:** Website planning conversation on 19–20 December 2026; business details and new feature decisions on 21 December 2026; current repository files and documentation inspected 20–21 December 2026.

## Goal

Create a simple, free or near-zero-cost online presence that Wao Pao can promote itself. The user initially preferred a single-page/static website and wanted to start small, using GitHub Pages where possible. A dedicated menu page and community pages were subsequently included as the project took shape.

## Repository and hosting

- Repository: [yadav-prakhar/Wao-Pao-Site](https://github.com/yadav-prakhar/Wao-Pao-Site)
- The user wanted the repository created in their own GitHub account so it could be transferred later if needed.
- Hosting target: GitHub Pages, deployed from `main` and the repository root.
- Expected project URL: https://yadav-prakhar.github.io/Wao-Pao-Site/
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
- `assets/` — favicon plus self-hosted DM Sans and Playfair Display WOFF2 files and OFL licence texts.

## Implementation sync — 20 December 2026

A review of the repository after the latest site changes confirmed these implementation facts (operational rules live in `AGENTS.md` and `docs/`):

- Fonts are self-hosted in `assets/fonts/` (SIL Open Font License) with `font-display: swap`; the site makes no third-party font, script or tracker requests.
- Accessibility baseline: skip link to `<main id="main" tabindex="-1">`, visible `:focus-visible` outlines, `aria-current`/`aria-pressed`/`aria-expanded`/`aria-controls`, decorative glyphs hidden with `aria-hidden`, `prefers-reduced-motion` support, and `overflow-x: clip` to prevent horizontal page overflow.
- Contrast-driven tokens: `--muted` is `#655e54`, `--orange` is `#d95f36` (large display/decor only), and `--accent-text` is `#b94a25` for small accent text and links on cream/paper.
- Progressive enhancement uses an inline `js` class on `<html>`: all menu items and mobile nav links stay visible without JavaScript, while filter tabs are hidden until script runs. The mobile navigation toggle closes on Escape (returning focus), outside click, link click and breakpoint change.
- All five pages carry unique titles/descriptions plus Open Graph basics (`og:site_name`, `og:title`, `og:description`, `og:type`), `theme-color` and favicon. Canonical URLs, `og:url` and `og:image` remain unset until the custom domain and approved share imagery exist.

## Update — 21 December 2026

- The owner confirmed the public business details: phone/WhatsApp +91 80770 22169, address Vidhya Vihar Phase 2, opposite Suvidha Market, Kargi Chowk, Dehradun, Uttarakhand, and opening hours 8 AM – 12 midnight. Opening days and any weekly closure were not specified; do not claim "open daily".
- Added `links.html`, a mobile-first quick links page intended to be the destination of a QR code on restaurant tables. Primary links: menu, custom dish request on WhatsApp, call and Google Maps directions. Secondary links: story, community, photo wall and Instagram.
- Added custom dish requests: a green callout band at the end of the menu groups (`menu.html`, selectable via its own "Custom dish" pill) and a card on `links.html`, all opening WhatsApp with a prefilled message. This is a static deep link only — no form, backend, payments or online ordering. Copy says staff will let people know what's possible.
- Added "Links" to the footer of every page and updated visit details on `index.html` with tap-to-call, WhatsApp, Google Maps and current hours.
- The table QR code itself is not generated or stored yet; generate it from the final deployed URL or custom domain.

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
