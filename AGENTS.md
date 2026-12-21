# Agent instructions for Wao Pao

These instructions apply to every AI coding agent and automated contributor working in this repository.

## Mission

Maintain a small, welcoming, visually distinctive website for Wao Pao: a neighbourhood café/restaurant built by three brothers who started with a small food cart and a genuine love of food.

The brand promise is **Good food. Good people. Good things happen here.** The website should make people hungry, help them understand the people behind the restaurant, and invite them into its community.

Wao Pao is first a restaurant with a heart—not an NGO, charity campaign, food-delivery marketplace, or corporate chain.

## Read before changing things

1. `README.md` for project structure and setup.
2. `docs/DESIGN.md` for visual identity, tokens, components and accessibility rules.
3. `docs/CONTENT_GUIDE.md` for voice, story and factuality rules.
4. `docs/OPERATIONS.md` for menu, metadata, contact, image and community-content procedures.
5. `docs/ROADMAP.md` for the intended scope and sequencing.
6. `memory/README.md` for durable brand, menu and community decisions and their context.
7. `.github/PULL_REQUEST_TEMPLATE.md` for the change verification checklist.

## Non-negotiable product principles

- Keep the experience calm, warm, editorial and uncluttered.
- Food remains central. Community adds meaning; it must not overwhelm the restaurant.
- Prefer a few useful, maintained features over many speculative features.
- Build for mobile first. Many visitors will arrive from Instagram or a QR code.
- Be honest about missing information. Use clearly labelled placeholders rather than invented addresses, phone numbers, hours, events, prices, reviews or photos.
- Preserve the existing identity and content unless a task explicitly asks for a redesign.
- Do not turn personal acts of kindness or the brothers' difficult experiences into promotional gimmicks.
- Do not introduce online ordering, accounts, payments, databases or a backend unless explicitly requested and separately scoped. Custom dish requests use a static prefilled WhatsApp deep link only; the restaurant confirms availability and replies manually.
- Do not regress accessibility or contrast: keep the skip link, keyboard-operable controls, visible focus states, reduced-motion support and readable text.

## Technical constraints

- This is a static GitHub Pages site. Use plain HTML, CSS and vanilla JavaScript.
- No build step, package manager, framework, runtime dependency, server or database.
- Keep paths relative so the site works at the GitHub Pages project path and on a future custom domain.
- Keep shared visual styles in `styles.css`; page-specific additions may live in `inner.css`.
- Keep shared browser behaviour in `script.js`. Avoid duplicating logic across pages.
- Use semantic HTML, descriptive unique page titles, useful meta descriptions and the existing metadata baseline: `theme-color`, favicon and Open Graph basics (`og:site_name`, `og:title`, `og:description`, `og:type`). Update all of them when a page's purpose or content changes. Do not add canonical/`og:url`/`og:image` until the domain and approved share image exist.
- Self-host fonts in `assets/fonts/` via the `@font-face` rules in `styles.css`. Do not load Google Fonts, CDNs, images or other external requests.
- Use CSS tokens from `:root` and follow the contrast rules in `docs/DESIGN.md`: `--accent-text` for small accent text and links on cream/paper; `--orange` for large display text, icons and decoration only. Never rely on colour alone to communicate state.
- Keep the accessibility baseline on every page: skip link targeting `<main id="main" tabindex="-1">`, visible `:focus-visible` states, semantic landmarks and headings, real `<button>` elements for actions, `aria-current`/`aria-pressed`/`aria-expanded` where relevant, hidden decorative glyphs, and `prefers-reduced-motion` support.
- Use progressive enhancement via the inline `js` class on `<html>`: without JavaScript, page content, menu items and mobile nav links must remain visible and usable (menu filter tabs may be hidden until script runs).
- Avoid adding third-party scripts, trackers, cookies, embeds or external services without explicit approval.
- External links that open a new tab must use `rel="noopener"`.
- Do not commit secrets, private customer information, unapproved photos or credentials.

## Content and factuality

- The official Instagram account currently supplied by the owner is https://www.instagram.com/wowpao_official/.
- Confirmed business details (owner, 21 December 2026): address Vidhya Vihar Phase 2, opposite Suvidha Market, Kargi Chowk, Dehradun, Uttarakhand; phone/WhatsApp +91 80770 22169; hours 8 AM – 12 midnight. Opening days are not confirmed — do not claim "open daily".
- The domain name is not yet selected. Do not hard-code assumptions about it.
- The restaurant began on 2 April; it started as a small cart and grew into a café/restaurant. The founders are three brothers.
- Tell the founders' story with dignity and restraint. Emphasise love of food, perseverance, hospitality, respect and looking out for people. Do not embellish or sensationalise incidents.
- The menu is transcribed from supplied menu photographs. Confirm spelling, prices, availability, dietary claims and current items with the restaurant before presenting them as final.
- Never invent testimonials, customer stories, community members, photographs, event dates, event outcomes or awards.
- Do not label food vegetarian, vegan, Jain, gluten-free, halal or allergen-safe unless the restaurant confirms it.

## Community and privacy safeguards

- Obtain explicit permission before publishing an identifiable person's photo, name, story, quote or nomination.
- For anyone under 18, obtain permission from a parent or legal guardian.
- Do not publish private, sensitive, identifying or potentially humiliating information from community notes.
- Moderate public submissions before display. Remove harassment, hate, threats, personal contact details, accusations and unsafe content.
- Never ask people to prove that they have done a good deed.
- Do not condition discounts or rewards on proof of kindness.
- For any future pay-it-forward programme, protect recipients' dignity: no public identification, no proof-of-hardship requirement, discreet staff handling and transparent accounting.
- Do not imply a community dinner is scheduled until the team confirms its date, capacity, price (if any), booking method and accessibility details.

## Change workflow

Before editing:
1. Inspect the existing page, styles and scripts relevant to the task.
2. Check these docs for existing decisions.
3. Identify whether the requested change is content-only, visual, interaction, or operational.
4. Keep the change as small as possible.

After editing:
1. Check all relative links and asset paths.
2. Check navigation across every page, including `aria-current` and active filter states.
3. Test menu filters and mobile navigation if touched: keyboard operation, `aria-pressed`/`aria-expanded`, Escape closes the mobile menu and returns focus.
4. Check keyboard access from the skip link, visible focus states, contrast against the actual background, `prefers-reduced-motion`, and no horizontal page overflow at 320–375 px, 768 px and desktop widths.
5. Confirm content and navigation still make sense with JavaScript disabled, and check for unintended third-party network requests.
6. Check the browser console for errors when browser tooling is available.
7. Keep page metadata (`title`, description, `og:*`, `theme-color`) and documentation in sync when content or decisions change. Update `docs/DESIGN.md`, `docs/OPERATIONS.md` or the relevant `memory/` note when a design decision, content source, workflow or operational rule changes.
8. Summarise files changed, checks performed, known limitations and anything requiring owner confirmation.

## Pull request / commit expectations

- Use clear, imperative commit messages.
- Avoid unrelated formatting churn or wholesale rewrites.
- Explain the user-facing benefit and any content assumptions.
- Do not claim a page is deployed or visually tested unless it has actually been verified.
- Flag menu and business details that need owner approval.

## Definition of done

A change is complete when it fits the brand, works on mobile and desktop, preserves static hosting with no third-party requests, uses accurate approved content, respects privacy and accessibility, has working links and accurate metadata, and includes any necessary documentation.
