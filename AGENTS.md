# Agent instructions for Wao Pao

These instructions apply to every AI coding agent and automated contributor working in this repository.

## Mission

Maintain a small, welcoming, visually distinctive website for Wao Pao: a neighbourhood café/restaurant built by three brothers who started with a small food cart and a genuine love of food.

The brand promise is **Good food. Good people. Good things happen here.** The website should make people hungry, help them understand the people behind the restaurant, and invite them into its community.

Wao Pao is first a restaurant with a heart—not an NGO, charity campaign, food-delivery marketplace, or corporate chain.

## Read before changing things

1. `README.md` for project structure and setup.
2. `docs/DESIGN.md` for visual identity and interaction rules.
3. `docs/CONTENT_GUIDE.md` for voice, story and factuality rules.
4. `docs/OPERATIONS.md` for menu, contact, image and community-content procedures.
5. `docs/ROADMAP.md` for the intended scope and sequencing.

## Non-negotiable product principles

- Keep the experience calm, warm, editorial and uncluttered.
- Food remains central. Community adds meaning; it must not overwhelm the restaurant.
- Prefer a few useful, maintained features over many speculative features.
- Build for mobile first. Many visitors will arrive from Instagram or a QR code.
- Be honest about missing information. Use clearly labelled placeholders rather than invented addresses, phone numbers, hours, events, prices, reviews or photos.
- Preserve the existing identity and content unless a task explicitly asks for a redesign.
- Do not turn personal acts of kindness or the brothers' difficult experiences into promotional gimmicks.
- Do not introduce online ordering, accounts, payments, databases or a backend unless explicitly requested and separately scoped.

## Technical constraints

- This is a static GitHub Pages site. Use plain HTML, CSS and vanilla JavaScript.
- No build step, package manager, framework, runtime dependency, server or database.
- Keep paths relative so the site works at the GitHub Pages project path and on a future custom domain.
- Keep shared visual styles in `styles.css`; page-specific additions may live in `inner.css`.
- Keep shared browser behaviour in `script.js`. Avoid duplicating logic across pages.
- Use semantic HTML, descriptive page titles, useful meta descriptions, keyboard-accessible controls and visible focus states.
- Use progressive enhancement: content should remain understandable if JavaScript fails.
- Avoid adding third-party scripts, trackers, cookies, embeds or external services without explicit approval.
- External links that open a new tab must use `rel="noopener"`.
- Do not commit secrets, private customer information, unapproved photos or credentials.

## Content and factuality

- The official Instagram account currently supplied by the owner is https://www.instagram.com/wowpao_official/.
- The restaurant address, phone/WhatsApp number and opening hours are not yet confirmed. Keep placeholders until supplied.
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
2. Check navigation across every page.
3. Test menu filters and mobile navigation if touched.
4. Check keyboard access, focus visibility, readable contrast and reduced-motion behaviour.
5. Check at narrow mobile width and desktop width.
6. Check the browser console for errors when browser tooling is available.
7. Update documentation when a design decision, content source, workflow or operational rule changes.
8. Summarise files changed, checks performed, known limitations and anything requiring owner confirmation.

## Pull request / commit expectations

- Use clear, imperative commit messages.
- Avoid unrelated formatting churn or wholesale rewrites.
- Explain the user-facing benefit and any content assumptions.
- Do not claim a page is deployed or visually tested unless it has actually been verified.
- Flag menu and business details that need owner approval.

## Definition of done

A change is complete when it fits the brand, works on mobile and desktop, preserves static hosting, uses accurate approved content, respects privacy, has working links, and includes any necessary documentation.
