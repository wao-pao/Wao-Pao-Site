# Wao Pao website

A lightweight, mobile-first static website for Wao Pao. Built with plain HTML, CSS and vanilla JavaScript so it can be hosted on GitHub Pages with no build step.

**Brand idea:** Good food. Good people. Good things happen here.

## Pages

- `index.html` — homepage, story, featured menu, community introduction and visit details.
- `menu.html` — full menu with category filters and prices transcribed from the supplied menu, plus a WhatsApp request link for custom dishes.
- `links.html` — quick links page for the table QR code: menu, custom dish request, call, directions and site links.
- `community.html` — Good Samaritan Board, photo wall introduction and Community Table concept.
- `photo-wall.html` — photo wall landing page waiting for approved community photographs.

## Project structure

- `styles.css` — design tokens, self-hosted font declarations, shared layout, components and accessibility states.
- `inner.css` — interior-page styles and breadcrumb.
- `script.js` — menu filtering, mobile navigation behaviour and the footer year.
- `assets/` — self-hosted fonts and licences, approved logo files and web derivatives, favicons and the table QR artwork:
  - `assets/fonts/` — DM Sans and Playfair Display WOFF2 files with their licence texts.
  - `assets/logos/` — optimised WebP logo derivatives used by the pages, with the supplied original PNGs kept in `assets/logos/source/`.
  - `assets/icons/` — favicon set (`favicon.ico`, 16px and 32px PNGs) and Apple touch icon.
  - `assets/qr/wao-pao-table-qr.png` — table QR artwork linking to `links.html`.
  - `assets/favicon.deprecated.svg` — retired orange “W” favicon, kept for history and no longer referenced.
- `docs/` — design, content, operations and roadmap guidance.
- `memory/` — durable project decisions and source notes.
- `.github/PULL_REQUEST_TEMPLATE.md` — change verification checklist.

## Accessibility and quality baseline

- Static hosting only: no build step, backend, trackers or third-party requests. Fonts are self-hosted from `assets/fonts/`.
- Every page has a skip link, keyboard-operable navigation and menu filters, visible focus states, semantic headings/landmarks and reduced-motion support.
- Colours follow the contrast rules in `docs/DESIGN.md`; small accent text uses `--accent-text` rather than `--orange`.
- Every page has a unique title, meta description, theme colour, favicon set and Open Graph basics. Canonical URLs and share images wait for the custom domain and approved imagery.
- The approved primary logo is `assets/logos/source/wao-pao-logo-bun.png` (the “Bun” lockup). Pages load only the optimised WebP derivatives; the header uses the compact bun-and-heart emblem and the footer and quick links page use the full rounded logo.
- Content and menu items remain visible and usable if JavaScript is disabled; script only adds filtering, the mobile menu toggle and the footer year.

## Run locally

Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

No install or build command is required.

## Hosting

Repository: https://github.com/wao-pao/Wao-Pao-Site

GitHub Pages uses Deploy from a branch → `main` → `/ (root)`.

Live site: https://wao-pao.github.io/Wao-Pao-Site/

## Project memory

The project history and durable decisions are organised as separate notes in the [memory folder](memory/README.md). Read it when changing the brand, founders' story, menu, website scope or community initiatives.

## Project guidance for contributors and coding agents

Read these before making changes:

- [AGENTS.md](AGENTS.md) — mandatory instructions for AI agents and automated contributors.
- [Design system](docs/DESIGN.md) — visual identity, colours, typography, layout and accessibility.
- [Content and voice guide](docs/CONTENT_GUIDE.md) — brand story, tone, menu and community language.
- [Operations guide](docs/OPERATIONS.md) — local preview, deployment, metadata, menu updates, accessibility checks, photo consent and business details.
- [Product roadmap](docs/ROADMAP.md) — current scope, phased community ideas and explicit non-goals.
- [Pull request template](.github/PULL_REQUEST_TEMPLATE.md) — change summary and verification checklist.

## Business details

Confirmed with the owner on 21 December 2026:

- Phone / WhatsApp: +91 80770 22169
- Address: Vidhya Vihar Phase 2, opposite Suvidha Market, Kargi Chowk, Dehradun, Uttarakhand
- Opening hours: 8 AM – 12 midnight
- Opening days: not specified; avoid claiming "open daily" until confirmed.

## Current details to confirm

- Menu item names, prices and current availability.
- Real food and restaurant photographs, with permission where people are identifiable.
- Opening days and any weekly closure.
- Custom domain (can be connected later).

The table QR artwork is stored at `assets/qr/wao-pao-table-qr.png`. It encodes `https://qrfy.io/Uc0vozwRpu`, which redirects to the live `links.html` page. The site itself never loads the QR image or calls `qrfy.io`; it is a print asset only. Before a print run, confirm the shortlink still resolves to `links.html`, and if the final URL changes, update the destination in the QR service instead of editing the image.

Official Instagram: https://www.instagram.com/wowpao_official/

## Menu notes

Menu prices are in INR and were transcribed from supplied menu photographs. The duplicated Cheese Wada Pao entry is shown once. Confirm spellings, prices, portion options, ingredients and availability with the restaurant before treating the website menu as final.

## Operating principles

- Keep the site static, simple and inexpensive to maintain.
- Food stays central; community is part of the restaurant's personality, not a marketing gimmick.
- Never invent business details, menu claims, customer stories, event dates or testimonials.
- Obtain permission before publishing identifiable customer photos or personal stories; obtain parent/guardian permission for minors.
- Do not add ordering, payments, accounts, public uploads or backend services without an explicit product decision and an operational owner.
