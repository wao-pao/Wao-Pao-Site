# Wao Pao — Website operations

## 1. Project overview

- Repository: https://github.com/yadav-prakhar/Wao-Pao-Site
- Hosting target: GitHub Pages, static site from the repository root.
- Current stack: HTML, CSS and vanilla JavaScript.
- No build step or backend.
- Official Instagram: https://www.instagram.com/wowpao_official/

## 2. Page map

| File | Purpose |
|---|---|
| `index.html` | Homepage, story, featured menu, community introduction, visit details |
| `menu.html` | Full menu and category filters |
| `community.html` | Photo wall introduction, Good Samaritan Board and Community Table |
| `photo-wall.html` | Community photo wall landing page and consent guidance |
| `styles.css` | Shared site styles and design tokens |
| `inner.css` | Supporting styles for interior pages |
| `script.js` | Menu filtering and shared navigation interactions |
| `assets/favicon.svg` | Site favicon |
| `assets/fonts/` | Self-hosted DM Sans and Playfair Display font files and licence texts |

## 3. Local preview

Open `index.html` directly for a basic preview. For reliable relative-path behaviour, run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

No install command is required.

## 4. GitHub Pages deployment

Repository: https://github.com/yadav-prakhar/Wao-Pao-Site

Expected configuration:
- Source: Deploy from a branch.
- Branch: `main`.
- Folder: `/ (root)`.
- Keep `.nojekyll` at the repository root.

Expected project URL:
https://yadav-prakhar.github.io/Wao-Pao-Site/

After a commit, allow GitHub Pages to finish its deployment. Verify the live URL and check the Actions/Pages status before reporting that a change is live.

## 5. Updating business information

The following details must be supplied and confirmed by the restaurant owners:
- Full public-facing address, including city and postal code.
- Public phone / WhatsApp number.
- Opening days and hours, including holiday caveats if needed.
- Any booking or group-dining contact method.
- Custom domain (when purchased).

When details are confirmed:
1. Update the visit section in `index.html`.
2. If appropriate, add address and contact links to the footer or relevant pages without crowding navigation.
3. Verify mobile tap targets for phone and map links.
4. Remove stale “coming soon” language.
5. Update this document if the operational process changes.

## 6. Menu maintenance

The online menu was transcribed from supplied menu photographs and is not a live POS feed.

Before a menu update:
1. Ask the restaurant for the latest approved menu or a clear photo.
2. Confirm item names, prices, portions and availability.
3. Confirm whether any dishes are seasonal or time-specific.
4. Confirm dietary and allergen information explicitly; never infer it.
5. Update the static menu markup in `menu.html` and, if relevant, the featured menu cards in `index.html`. (`script.js` only filters the existing markup; it does not store menu data.)
6. Check category filters, item counts, price formatting and mobile layout.
7. Record unresolved questions in the change summary.

Do not advertise a dish category (such as Thai) if the current menu does not include confirmed items for it.

## 7. Photo and community submission workflow

The current photo wall is a designed placeholder; it does not accept uploads and has no database.

A safe manual workflow:
1. Customer asks to share a photo or story.
2. Staff explains where it may appear (in-store wall, website, Instagram) and asks for explicit permission for each intended use.
3. For identifiable minors, obtain parent/guardian permission.
4. Keep the original permission record with the restaurant, not in a public repository.
5. Staff checks the submission for privacy, safety and appropriateness.
6. Crop/resize the approved image and remove unnecessary metadata where practical.
7. Add only the approved image and a short caption.
8. Remove the image promptly if the person withdraws permission.

Never upload raw customer submissions, private messages, consent forms or personal details to this public repository.

The website currently has no upload form. Do not add one without agreeing on storage, moderation, consent, retention and deletion procedures.

## 8. Community programme status

These are concepts, not automatically active services:
- Little Things Wall: existing in-store sticky-note board; can be maintained with weekly prompts.
- People of Wao Pao / Photo Wall: planned community memory display; requires approved photos.
- Good Samaritan Board: invite voluntary notes, with no verification or proof.
- Community Table: occasional small dinner/gathering; publish only confirmed event details.
- Pay It Forward: future possibility; do not present as active until the owners establish funding, staff handling and transparent accounting.

## 9. Custom domain

When a domain is purchased:
1. Confirm the exact domain and registrar.
2. Add the custom domain in GitHub Pages settings.
3. Configure the DNS records exactly as GitHub Pages currently instructs.
4. Keep HTTPS enabled once available.
5. Verify apex and/or www behaviour, redirects and certificate status.
6. Update canonical URLs and social metadata if those are added.
7. Keep the GitHub Pages URL working as a fallback where possible.

Do not invent DNS records; use the current instructions shown by GitHub Pages and the registrar.

## 10. Launch checklist

- [ ] Address, phone/WhatsApp and hours confirmed.
- [ ] Menu prices and item names reconfirmed.
- [ ] Real restaurant/food photographs approved.
- [ ] Customer photos and stories have explicit permission.
- [ ] Instagram link verified.
- [ ] All internal links work.
- [ ] Mobile navigation and menu filters work.
- [ ] No placeholder contact information is mistaken for real information.
- [ ] GitHub Pages deployment is successful.
- [ ] Custom domain connected only after it is purchased.
