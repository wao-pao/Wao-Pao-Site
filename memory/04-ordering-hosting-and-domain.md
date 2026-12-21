# Ordering, hosting and domain exploration

**Last consolidated:** 20 December 2026  
**Updated:** 21 December 2026 (custom dish WhatsApp requests, table QR links page and business details confirmed; repository moved to the `wao-pao` organisation).  
**Sources:** Website and domain conversation on 19 December 2026; subsequent project scope decisions; owner answers on 21 December 2026.

## Online ordering: problem raised

The user asked how a static website could let customers order while the restaurant retained control over the ordering process.

The conversation explored a lightweight approach rather than building an ordering backend:
- Use WhatsApp with a prefilled message containing selected items, quantities and a preferred pickup time.
- Let the restaurant confirm availability and accept or decline the order manually.
- If needed, limit order slots or set a pre-order cutoff.
- State pickup timings and whether delivery is or is not offered only after the restaurant confirms its actual process.
- A simple Google Form was mentioned as another possible intake route.
- Payment links through providers such as Razorpay or Instamojo were discussed only as a possible later addition.

**Status:** These were recommendations, not a confirmed implementation. The current repository instructions explicitly say not to add online ordering, payments, accounts or a backend without an explicit product decision and an operational owner.

## Update — 21 December 2026

- The owner supplied the public business details: phone/WhatsApp +91 80770 22169, address Vidhya Vihar Phase 2, opposite Suvidha Market, Kargi Chowk, Dehradun, Uttarakhand, and opening hours 8 AM – 12 midnight (opening days not specified).
- Approved a quick links page (`links.html`) to become the destination of a QR code on restaurant tables, with the menu, custom dish request, call, directions and site links.
- Approved **custom dish requests** via a prefilled static WhatsApp deep link on the menu page and links page. Staff reply manually to confirm what is possible. This is not full online ordering, payment or a backend; the earlier ordering ideas remain unconfirmed and out of scope until separately decided.
- The table QR code artwork is stored at `assets/qr/wao-pao-table-qr.png`. It encodes `https://qrfy.io/Uc0vozwRpu`, which redirects to the live `links.html` page. The site does not load the QR or call the shortlink host.

## Hosting

The user wanted to start free and preferably use GitHub Pages. Free static hosting was the preferred starting point; no paid hosting purchase was decided.

- Repository: https://github.com/wao-pao/Wao-Pao-Site (transferred from `yadav-prakhar` to the `wao-pao` organisation on 21 December 2026).
- Live site: https://wao-pao.github.io/Wao-Pao-Site/
- The repository is set to publish from `main` / root via GitHub Pages, and the deployment has been verified live. Re-check the live URL after future pushes before claiming a change is deployed.

## Domain research

The user asked for the cheapest domain options. Names explored included:
- `waopao.in`
- `waopao.com`
- `waopao.co.in`
- `eatwaopao.in`
- `waopaofoods.in`
- `orderwaopao.in`

The earlier research mentioned a MilesWeb promotional first-year `.in` price of ₹1 with a three-year registration requirement, and a Domain India `.co.in` price around ₹475/year. These were time-sensitive quoted offers, not verified current prices and not a purchase decision.

The discussion also treated free GitHub Pages / Cloudflare Pages hosting as a way to avoid paying for hosting separately.

**Status:** No domain has been selected or purchased. Re-check registrar pricing, renewal rates, tax and minimum registration term before recommending a purchase.
