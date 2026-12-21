# Wao Pao — Website operations

## 1. Project overview

- Repository: https://github.com/wao-pao/Wao-Pao-Site
- Hosting target: GitHub Pages, static site from the repository root.
- Live site: https://wao-pao.github.io/Wao-Pao-Site/
- Current stack: HTML, CSS and vanilla JavaScript.
- No build step or backend.
- Official Instagram: https://www.instagram.com/wowpao_official/

## 2. Page map

| File | Purpose |
|---|---|
| `index.html` | Homepage, story, featured menu, community introduction, visit details |
| `menu.html` | Full menu, category filters and custom dish request menu group (with its own filter pill) |
| `links.html` | Quick links page for the table QR code: menu, custom dish request, call, directions and site links |
| `community.html` | Photo wall introduction, Good Samaritan Board and Community Table |
| `photo-wall.html` | Community photo wall landing page and consent guidance |
| `styles.css` | Shared site styles, colour tokens, self-hosted font declarations and accessibility/focus states |
| `inner.css` | Interior-page styles and breadcrumb |
| `script.js` | Menu filtering, mobile navigation interactions and the footer year |
| `assets/logos/wao-pao-emblem.webp` | Compact bun-and-heart header emblem derived from the Bun logo |
| `assets/logos/wao-pao-logo-rounded.webp` | Full rounded logo used in footers and on `links.html` |
| `assets/logos/source/` | Supplied original logo PNGs; the Bun lockup is canonical |
| `assets/fonts/` | Self-hosted DM Sans and Playfair Display font files and licence texts |
| `assets/icons/` | Favicon set (`favicon.ico`, 16px and 32px PNGs) and Apple touch icon |
| `assets/qr/wao-pao-table-qr.png` | Table QR print artwork pointing to `links.html` via a shortlink |
| `assets/favicon.deprecated.svg` | Retired orange “W” favicon; kept for history and never referenced |

## 3. Local preview

Open `index.html` directly for a basic preview. For reliable relative-path behaviour, run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

No install command is required.

## 4. GitHub Pages deployment

Repository: https://github.com/wao-pao/Wao-Pao-Site

Configured settings:
- Source: Deploy from a branch.
- Branch: `main`.
- Folder: `/ (root)`.
- Keep `.nojekyll` at the repository root.

Live project URL:
https://wao-pao.github.io/Wao-Pao-Site/

After a commit, allow GitHub Pages to finish its deployment. Verify the live URL and check the Actions/Pages status before reporting that a change is live.

## 5. Fonts, metadata and link previews

- Fonts are self-hosted WOFF2 files in `assets/fonts/`, loaded by the `@font-face` rules at the top of `styles.css` with `font-display: swap`. Keep the SIL Open Font License files alongside them. Do not add a Google Fonts or CDN request.
- Each page must keep its own `<title>`, `<meta name="description">`, `<meta name="theme-color" content="#f7f1e7">`, favicon links and Open Graph basics (`og:site_name`, `og:title`, `og:description`, `og:type`).
- Every page links the icon set from `assets/icons/`: `favicon.ico` (`sizes="any"`), `favicon-32x32.png`, `favicon-16x16.png` and `apple-touch-icon.png`. Favicons use the compact emblem tile so they remain legible in a browser tab; the Apple touch icon uses the full Bun logo on cream. The old `assets/favicon.deprecated.svg` must not be referenced.
- When page content or purpose changes, update the title, meta description and Open Graph copy together so they still describe the page and match approved wording.
- Canonical URLs, `og:url` and `og:image` are not set yet. Add canonical/`og:url` and a share image only after the custom domain and an approved representative image exist, then verify the tags across every page.
- The site intentionally makes no third-party requests: no analytics, trackers, external fonts, embeds or CDN scripts. Check the browser network panel stays same-origin apart from links a visitor chooses to follow.

## 6. Updating business information

Confirmed with the restaurant owners on 21 December 2026:
- Address: Vidhya Vihar Phase 2, opposite Suvidha Market, Kargi Chowk, Dehradun, Uttarakhand.
- Phone / WhatsApp: +91 80770 22169 (India country code +91).
- Opening hours: 8 AM – 12 midnight.
- Opening days: not specified. Do not claim "open daily" until the owners confirm whether there is a weekly closure or holiday schedule.
- Custom domain: not purchased yet.

Where these details appear:
- `index.html` visit card: address links to the owner-supplied Google Maps place link `https://maps.app.goo.gl/UTke5fBNJmm5o7FE8`, phone uses `tel:+918077022169`, WhatsApp uses `https://wa.me/918077022169`.
- `links.html`: header hours chip, call card, directions card and footer contact block.
- `menu.html`: custom dish callout uses `wa.me/918077022169?text=...`.
- Footer on every page links to `links.html`.

When any detail changes:
1. Update every place listed above, including the prefilled WhatsApp deep links if the number changes.
2. Verify mobile tap targets for phone, WhatsApp and map links.
3. Update this document, `README.md`, `docs/CONTENT_GUIDE.md`, `AGENTS.md` and the relevant memory notes.
4. Remove stale "coming soon" or placeholder language if any remains.

## 7. Menu maintenance

The online menu was transcribed from supplied menu photographs and is not a live POS feed.

Before a menu update:
1. Ask the restaurant for the latest approved menu or a clear photo.
2. Confirm item names, prices, portions and availability.
3. Confirm whether any dishes are seasonal or time-specific.
4. Confirm dietary and allergen information explicitly; never infer it.
5. Update the static menu markup in `menu.html` and, if relevant, the featured menu cards in `index.html`. (`script.js` only filters the existing markup; it does not store menu data.)
6. Check category filters, item counts, price formatting and mobile layout.
7. Check that filter buttons keep `type="button"`, `aria-pressed` and the active check-mark state, and that all menu items remain visible with JavaScript disabled.
8. Record unresolved questions in the change summary.

Do not advertise a dish category (such as Thai) if the current menu does not include confirmed items for it.

### Quick links page and table QR code

`links.html` is a static, single-column link hub intended to be the destination of a QR code placed on restaurant tables.

- The table QR artwork lives at `assets/qr/wao-pao-table-qr.png`. It encodes `https://qrfy.io/Uc0vozwRpu`, which redirects to the GitHub Pages `links.html` URL. It is a print asset only: the site never loads the QR image or makes a request to `qrfy.io`.
- Because the QR uses a shortlink, confirm `https://qrfy.io/Uc0vozwRpu` still resolves to `links.html` before each print run. If the final URL changes, update the destination in the QR redirect service rather than editing the image or regenerating the artwork unnecessarily.
- Keep the page minimal: brand lockup, short welcome, large tap targets, no full site navigation and no third-party requests.
- Primary links are the menu, custom dish request on WhatsApp, call and directions; secondary links cover our story, community, photo wall and Instagram.
- The page must remain usable without JavaScript and pass the same focus, contrast and overflow checks as other pages.
- When adding, removing or renaming a link, update the page copy and check the `aria-labelledby` groups still describe their links.

### Custom dish requests

- The custom dish menu group on `menu.html`, plus the custom dish card on `links.html`, open WhatsApp with a prefilled message: “Hi Wao Pao! I'd like to request a custom dish. Here's what I'm craving: ”.
- This is a static `wa.me` deep link only. It stores nothing on the website, has no form or backend and does not introduce online ordering, payments or delivery.
- Staff confirm availability and reply manually on WhatsApp. Copy must never promise that a requested dish can be made; keep "we'll let you know what's possible" wording.
- If the restaurant changes its WhatsApp number, update every prefilled link on `menu.html` and `links.html`, plus the plain WhatsApp links on `index.html` and `links.html`.

## 8. Photo and community submission workflow

The current photo wall is a designed placeholder built from CSS illustration artwork; it does not accept uploads, uses no real photographs yet and has no database.

A safe manual workflow:
1. Customer asks to share a photo or story.
2. Staff explains where it may appear (in-store wall, website, Instagram) and asks for explicit permission for each intended use.
3. For identifiable minors, obtain parent/guardian permission.
4. Keep the original permission record with the restaurant, not in a public repository.
5. Staff checks the submission for privacy, safety and appropriateness.
6. Crop/resize the approved image and remove unnecessary metadata where practical.
7. Add only the approved image as a local, optimised file with accurate alt text and a short caption.
8. Remove the image promptly if the person withdraws permission.

Never upload raw customer submissions, private messages, consent forms or personal details to this public repository.

The website currently has no upload form. Do not add one without agreeing on storage, moderation, consent, retention and deletion procedures.

## 9. Community programme status

These are concepts, not automatically active services:
- Little Things Wall: existing in-store sticky-note board; can be maintained with weekly prompts.
- People of Wao Pao / Photo Wall: planned community memory display; requires approved photos.
- Good Samaritan Board: invite voluntary notes, with no verification or proof.
- Community Table: occasional small dinner/gathering; publish only confirmed event details.
- Pay It Forward: future possibility; do not present as active until the owners establish funding, staff handling and transparent accounting.

## 10. Custom domain

When a domain is purchased:
1. Confirm the exact domain and registrar.
2. Add the custom domain in GitHub Pages settings.
3. Configure the DNS records exactly as GitHub Pages currently instructs.
4. Keep HTTPS enabled once available.
5. Verify apex and/or www behaviour, redirects and certificate status.
6. Update canonical URLs and add `og:url`/`og:image` social metadata once the domain and approved share image exist.
7. Repoint the `qrfy.io` table QR shortlink to the custom-domain `links.html` URL if needed; keep the existing printed artwork working.
8. Keep the GitHub Pages URL working as a fallback where possible.

Do not invent DNS records; use the current instructions shown by GitHub Pages and the registrar.

## 11. Accessibility and quality checks

Run these before reporting a UI change complete:

- [ ] Tab from page load: focus lands on the skip link, activating it moves to `main`, and `main` shows no outline ring when programmatically focused.
- [ ] Every visible link and button has a visible `:focus-visible` outline. If a new interactive control type is added, extend the focus selector in `styles.css`.
- [ ] Mobile navigation at ≤ 680px: toggle is keyboard operable, `aria-expanded` and its label update, Escape closes it and returns focus to the toggle, outside/link clicks close it, and resizing above 680px closes it.
- [ ] Menu filters: buttons expose `aria-pressed`, the active tab shows a check mark as well as colour, filtering hides/shows items or groups, and no items are hidden without JavaScript.
- [ ] Contrast is checked against actual backgrounds using the token rules in `docs/DESIGN.md` (`--accent-text` for small accent text/links on cream/paper; `--orange` only for large display text, icons or decoration).
- [ ] Reduced-motion emulation (`prefers-reduced-motion: reduce`) disables smooth scrolling and transitions.
- [ ] No horizontal page overflow at 320–375 px, 768 px and desktop widths; the rotated ticker and other decorative artwork stay clipped inside their containers.
- [ ] JavaScript disabled: content, menu items and mobile nav links remain visible and navigable; filter tabs may be hidden.
- [ ] No third-party requests in the network panel; fonts and logo assets load locally from `assets/`.
- [ ] Brand links keep the accessible name “Wao Pao home” and logo images load without layout shift at 320–375 px, 768 px and desktop.
- [ ] Quick links page: primary cards and secondary rows are large, tappable targets at 320–375 px, focus outlines remain visible on dark and green cards, and all `wa.me`, `tel:` and map links resolve as intended.
- [ ] Page title, meta description and Open Graph tags still match the page.
- [ ] Browser console has no errors.

## 12. Launch checklist

- [x] Address, phone/WhatsApp and hours confirmed (21 December 2026).
- [ ] Opening days / weekly closure confirmed.
- [ ] Menu prices and item names reconfirmed.
- [ ] Real restaurant/food photographs approved.
- [ ] Customer photos and stories have explicit permission.
- [ ] Instagram link verified.
- [ ] All internal links work.
- [ ] Mobile navigation and menu filters work.
- [ ] Accessibility and quality checks above pass.
- [ ] Page metadata is complete and consistent.
- [ ] No placeholder contact information is mistaken for real information.
- [x] GitHub Pages deployment verified at https://wao-pao.github.io/Wao-Pao-Site/.
- [x] Table QR code stored at `assets/qr/wao-pao-table-qr.png`; its shortlink resolves to the deployed `links.html` page.
- [ ] Custom domain connected only after it is purchased.
