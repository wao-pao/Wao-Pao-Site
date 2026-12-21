# Wao Pao — Design system

## 1. Brand foundation

**Brand:** Wao Pao (the supplied Instagram handle uses “wowpao_official”; retain that exact URL).

**Core thought:** Good food. Good people. Good things happen here.

**Supporting lines:**
- Come hungry. Leave a little happier.
- There's always room for one more at our table.
- A little kindness goes a long way.
- Good people eat here.

**Positioning:** A neighbourhood café/restaurant with an honest love of food and a welcoming community spirit. It should feel like a real, independent place—not a polished chain, charity organisation or delivery app.

### Logo

The approved primary logo is the square “Bun” lockup: heart-shaped steam and a bun bowl above the “Wao Pao” wordmark and the line “Good Food. Good People. Good Things Happen Here.” on a warm cream ground. The canonical source file is `assets/logos/source/wao-pao-logo-bun.png`; the supplied rounded-corner version is `assets/logos/source/wao-pao-logo-bun-rounded.png`.

- **Header:** use the compact bun-and-heart emblem cropped from the Bun logo (`assets/logos/wao-pao-emblem.webp`) beside the existing HTML “wao pao” wordmark. The full stacked lockup is too small to read at header height.
- **Footer:** use the full rounded logo (`assets/logos/wao-pao-logo-rounded.webp`) as a cream tile on the dark footer.
- **Quick links page (`links.html`):** show the full rounded logo prominently and centred above the headline; the footer pairs the compact emblem with the “Wao Pao” name.
- **Favicons and touch icons:** use the emblem tile and full-logo files in `assets/icons/`. Keep the retired `assets/favicon.deprecated.svg` unreferenced.
- Do not stretch, recolour, rotate, add effects to or re-crop the supplied lockups. Use the optimised WebP derivatives on pages and keep the original PNGs untouched in `assets/logos/source/`. The “Good Things Happen” line-art variant and the compressed duplicate are source-only alternates and are not used on the site.
- If an official standalone emblem or horizontal lockup arrives in SVG or high-resolution transparent PNG, prefer it for the header and favicon at the same sizes.

## 2. Visual personality

- Warm, human, optimistic and grounded.
- Contemporary editorial café design with a little playfulness.
- Youthful without becoming childish; family-friendly without looking dated.
- Spacious layouts, expressive serif headlines, small uppercase labels and restrained hand-drawn/food-inspired details.
- Photography should feel candid, appetising and real.

Avoid:
- Dense dashboards, excessive cards, badges, gradients or animations.
- Generic restaurant template tropes and stock-photo-heavy layouts.
- Excessive decorative illustrations competing with food.
- Overly corporate language, charity aesthetics or moralising copy.
- Large blocks of text where a short headline and concise paragraph will work.

## 3. Colour tokens

The CSS variables in `:root` in `styles.css` are the source of truth.

| Token | Hex | Use |
|---|---|---|
| Cream | `#f7f1e7` | Main page background |
| Paper | `#fffaf2` | Menu and content surfaces |
| Ink | `#25231f` | Main text, dark buttons, footer |
| Muted | `#655e54` | Secondary copy on cream and paper |
| Orange | `#d95f36` | Large display accents, decorative marks and illustration details |
| Red | `#bd442d` | Strong accent and price emphasis on light surfaces |
| Accent text | `#b94a25` | Small text links, hover/current accents and labels on cream/paper |
| Yellow | `#f0c65b` | Warm highlight and action colour on dark green |
| Green | `#536b4d` | Community sections, labels, announcement bar |
| Line | `#ddd4c6` | Subtle borders and dividers |

Use the CSS variables rather than introducing near-duplicate colours. Add a token only when there is a clear repeated need.

### Contrast rules

- Use `--accent-text` (not `--orange`) for small accent text and links on cream/paper surfaces. `--accent-text` clears 4.5:1 on both surfaces; `--orange` is about 3.3:1 on cream and belongs to large display text, icons and decoration only.
- `--muted` clears 4.5:1 on cream and paper; keep it for secondary copy, not for decorative labels on tinted illustration backgrounds.
- `--red` clears 4.5:1 on cream and paper and is suitable for prices and strong emphasis.
- On dark green, use white/light copy, yellow for display emphasis (large headings) and dark ink text on yellow buttons.
- Check any new colour pairing against its actual background before shipping. Do not rely on colour alone to indicate state.

## 4. Typography

- Display/headline: **Playfair Display** (500–800), with Georgia fallback.
- Body/UI: **DM Sans** (400–700), with Arial fallback.
- Both are self-hosted latin WOFF2 files in `assets/fonts/`, declared with `@font-face` and `font-display: swap` at the top of `styles.css`. Licence texts (SIL Open Font License) sit beside the files. Do not load fonts from a third-party CDN or add other third-party requests.
- Headlines are expressive, tight and editorial; use italic emphasis sparingly.
- Body copy should be short, calm and comfortably readable.
- Tiny uppercase labels are for section metadata only. Do not use small text for essential instructions.

## 5. Layout and spacing

- Preserve generous whitespace and clear section hierarchy.
- Use a restrained content width and consistent horizontal page gutters.
- Desktop can use two-column editorial compositions; mobile should collapse into a clear single-column flow.
- Avoid excessive rounded cards. Prefer open layouts, thin borders and warm paper-like surfaces.
- Keep the sticky header useful but compact (about 82px desktop, 70px mobile). Anchor targets need the `scroll-padding-top` offset to clear it.
- Keep the announcement strip short; it should not become a rotating promotion banner.
- Full menu pages can be denser than the homepage, but retain clear category grouping and whitespace.
- Prevent horizontal page overflow at every width: `html` and `body` use `overflow-x: clip`, and rotated or oversized decoration must sit inside an `overflow: hidden` container. Do not rely on clipping to hide genuinely broken layout.
- Layout breakpoints live at `max-width: 900px` and `max-width: 680px`; check the 320–375px, 768px and desktop ranges whenever layout changes.

## 6. Components and interaction

### Navigation
- Keep top-level navigation short: Our story, The menu, Our people, Find us.
- The brand link keeps the accessible name “Wao Pao home”; the logo image inside it uses empty `alt=""` text so the name is announced once.
- “Explore menu” is the primary navigation action.
- Indicate the current page with `.current` plus `aria-current="page"` where applicable.
- Every page body starts with a skip link (`Skip to content` → `#main`) and uses `<main id="main" tabindex="-1">`; hide the programmatic focus outline on `main` only.
- On mobile (`≤ 680px`) with JavaScript available, the nav collapses behind a real `<button>` toggle with `aria-controls`, `aria-expanded` and an updated `aria-label` (“Open navigation” / “Close navigation”). Escape closes the menu and returns focus to the toggle; outside clicks, link clicks and resizing above the breakpoint also close it.
- Without JavaScript, the mobile nav links must remain visible and usable as wrapped links; never hide essential navigation behind script-only behaviour.
- Sub-pages may use a breadcrumb (`<nav aria-label="Breadcrumb">` with an ordered list and `aria-current="page"` on the final item), styled in `inner.css`.

### Buttons and links
- Use dark ink for primary actions and yellow for actions on dark green; yellow buttons always use dark ink text.
- Use text links for secondary navigation. Labels should make sense out of context; avoid “click here”.
- Keep labels action-oriented and plain.
- All `a` and `button` elements need a visible `:focus-visible` state (currently a 3px `currentColor` outline with 3px offset). Extend the selector if new interactive control types are added.
- External links opening a new tab must use `target="_blank" rel="noopener"`.
- Decorative glyphs and arrows inside links or buttons carry `aria-hidden="true"`.

### Menu
- Menu data lives in static HTML (`menu.html` and the featured cards in `index.html`); `script.js` only filters the existing markup and never stores menu items.
- Present categories in a real button group (`role="group"` with an `aria-label`) whose buttons use `type="button"` and `aria-pressed`. Style the active tab in `styles.css`.
- Filter tabs are hidden until the inline script adds the `js` class to `<html>` (`.js .menu-tabs`). Without JavaScript, all menu items remain visible and readable.
- Active filter state is not colour-only: the active tab gets a check mark via CSS (`::before`) and `aria-pressed="true"`; filtering toggles the `hidden` attribute on items/groups (`[hidden] { display: none !important }`).
- Homepage tabs sit in a horizontal scroll row; the full menu page tabs wrap (`.menu-tabs-wrap`).
- On the full menu page, the custom dish callout is its own menu group at the end (`data-category="custom"`) and has a matching "Custom dish" pill. The unselected custom pill uses the yellow accent with ink text; when selected it uses the standard green/white active pill state and check mark.
- Use readable item names and right-aligned prices.
- Include variants/portion notes only when present in the source.
- Keep menu availability and price caveats visible but unobtrusive.
- Never invent food photography or dietary symbols.

### Quick links page and custom dish request
- `links.html` is a QR-first utility page: single narrow column (max ~580 px), brand lockup, no site navigation or announcement strip, and large full-width tap targets. Primary cards use ink for the menu, green for the WhatsApp custom dish card and paper for call/directions; secondary links share one paper list with dividers. It must work without JavaScript and make no third-party requests.
- The custom dish request is a full-width green callout band at the end of the menu groups on `menu.html` (spanning both menu columns on desktop) with a yellow button, not a standard dark button. It appears alongside the "Everything" pill and can be filtered to with its own "Custom dish" pill. The same CTA appears on `links.html` as a green card.
- The menu card on `links.html` links to `menu.html#menu`, landing on the menu section with the "Everything" pill rather than the top of the page.
- Copy invites a conversation and never promises the dish can be made. Mechanics are a prefilled `wa.me` deep link only; no form, backend or ordering system.
- Contrast on green surfaces: use `#ffe9a8` for small labels, `#fff8eb` for body copy and reserve yellow for large display text, arrows or dark-ink buttons. On links cards, focus outlines use ink so they stay visible against the cream page; over the green callout, the button focus outline uses cream.

### Community
- The community page should feel warm and inviting, not like a campaign microsite.
- Separate the initiatives clearly: photo wall, Good Samaritan Board and Community Table.
- Explain participation in a few sentences, with privacy/consent guidance.
- Do not use fake customer submissions as decoration.

### Photo wall
- Use real, approved images only.
- Empty placeholder artwork must be recognisable as a placeholder, not mistaken for real customer photographs.
- Captions should be short and only identify people with permission.
- Placeholder frames on `photo-wall.html` are illustrative CSS artwork and stay clearly labelled as waiting space.

## 7. Photography and illustration

Current pages use CSS illustrations and abstract placeholder artwork only; there are no real food or customer photographs in the repository yet.

Preferred:
- Real dishes photographed in natural light.
- The actual restaurant, staff and founders, with their permission.
- Candid community moments, with explicit consent.
- Simple illustrated motifs for temporary placeholders.

Avoid:
- Generic stock photos presented as Wao Pao dishes or premises.
- AI-generated images presented as real people, real customers or actual dishes.
- Unlicensed images.
- Photos containing identifiable bystanders without consent.

Implementation notes:
- Decorative artwork and glyphs use `aria-hidden="true"`; meaningful illustrations use `role="img"` with a concise `aria-label`. When real `<img>` elements are added, give informative images accurate `alt` text and decorative ones `alt=""`.
- Keep image and font assets local to the repository; do not embed third-party images or scripts.

## 8. Metadata and link previews

Every page carries the same baseline metadata and must keep it in sync when content changes:

- `lang="en"`, UTF-8 charset, responsive viewport and `<meta name="theme-color" content="#f7f1e7">`.
- A unique `<title>` and `<meta name="description">` describing that page's purpose.
- Open Graph basics: `og:site_name` (“Wao Pao”), `og:title`, `og:description` and `og:type` (“website”). OG copy should match the page's approved wording and meaning.
- Favicon set from `assets/icons/`: link `favicon.ico` (`sizes="any"`), `favicon-32x32.png`, `favicon-16x16.png` and `apple-touch-icon.png` on every page.

Canonical URLs, `og:url` and `og:image` are not set yet. Add them only when the custom domain and approved share imagery exist; do not hard-code a domain assumption. Keep asset paths relative so the site works from the GitHub Pages project path and a future custom domain.

## 9. Responsive and accessibility standards

- Mobile-first; test at 320–375 px, 768 px and wide desktop.
- Avoid horizontal page overflow (`overflow-x: clip` on `html` and `body`). Horizontal menu filter scrolling is acceptable if discoverable; the full menu page wraps its filters.
- Use semantic landmarks (`header`, `nav`, `main`, `footer`), logical heading hierarchy and real `<button>` elements for actions. Anchors are for navigation.
- Ensure text contrast via the token rules above and visible `:focus-visible` focus states on all interactive elements.
- Provide the skip link on every page; ensure `main` is focusable with `tabindex="-1"` and does not show an outline when targeted programmatically.
- Honour `prefers-reduced-motion`: smooth scrolling is disabled and transitions are removed in the reduced-motion media query. Do not add motion that ignores this setting.
- Use ARIA only where it adds meaning (`aria-current`, `aria-pressed`, `aria-expanded`, `aria-controls`, group labels, labelled illustrations); hide decorative characters and art from assistive technology.
- Do not rely on colour alone to communicate state (for example, the active menu filter also shows a check mark and exposes `aria-pressed`).
- Progressive enhancement is required: without JavaScript all page content, menu items and mobile nav links remain visible and usable; the page reads logically in DOM order.

## 10. Design review checklist

- Does the page still feel recognisably Wao Pao?
- Is the primary purpose obvious within a few seconds?
- Is there enough whitespace?
- Is food still central?
- Does the mobile layout feel designed rather than merely compressed?
- Are all images genuine, licensed and approved?
- Are all claims and details verified?
- Does the skip link work, and are keyboard focus states visible on every control?
- Do contrast, reduced-motion behaviour and overflow checks pass?
- Does the page still make sense with JavaScript disabled?
- Are title, description, Open Graph metadata and documentation up to date?
