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

Current CSS variables in `:root` are the source of truth.

| Token | Hex | Use |
|---|---|---|
| Cream | `#f7f1e7` | Main page background |
| Paper | `#fffaf2` | Menu and content surfaces |
| Ink | `#25231f` | Main text, dark buttons, footer |
| Muted | `#777066` | Secondary copy |
| Orange | `#e66e43` | Primary accent, links, emphasis |
| Red | `#bd442d` | Strong accent and price emphasis |
| Yellow | `#f0c65b` | Warm highlight |
| Green | `#536b4d` | Community sections, labels, announcement bar |
| Line | `#ddd4c6` | Subtle borders and dividers |

Use the CSS variables rather than introducing near-duplicate colours. Add a token only when there is a clear repeated need.

## 4. Typography

- Display/headline: **Playfair Display**, with Georgia fallback.
- Body/UI: **DM Sans**, with Arial fallback.
- Both fonts are self-hosted from `assets/fonts/` (SIL Open Font License). Do not load them from a third-party CDN.
- Headlines are expressive, tight and editorial; use italic emphasis sparingly.
- Body copy should be short, calm and comfortably readable.
- Tiny uppercase labels are for section metadata only. Do not use small text for essential instructions.

## 5. Layout and spacing

- Preserve generous whitespace and clear section hierarchy.
- Use a restrained content width and consistent horizontal page gutters.
- Desktop can use two-column editorial compositions; mobile should collapse into a clear single-column flow.
- Avoid excessive rounded cards. Prefer open layouts, thin borders and warm paper-like surfaces.
- Keep the sticky header useful but compact.
- Keep the announcement strip short; it should not become a rotating promotion banner.
- Full menu pages can be denser than the homepage, but retain clear category grouping and whitespace.

## 6. Components and interaction

### Navigation
- Keep top-level navigation short: Our story, The menu, Our people, Find us.
- “Explore menu” is the primary navigation action.
- Indicate the current page clearly.
- Mobile navigation must be keyboard accessible and expose its expanded/collapsed state.

### Buttons and links
- Use dark ink for primary actions and yellow for actions on dark green.
- Use text links for secondary navigation.
- Keep labels action-oriented and plain.
- Every interactive element needs a visible keyboard focus state.

### Menu
- Present categories in a horizontal, scrollable or wrapping filter row.
- Use readable item names and right-aligned prices.
- Include variants/portion notes only when present in the source.
- Keep menu availability and price caveats visible but unobtrusive.
- Never invent food photography or dietary symbols.

### Community
- The community page should feel warm and inviting, not like a campaign microsite.
- Separate the initiatives clearly: photo wall, Good Samaritan Board and Community Table.
- Explain participation in a few sentences, with privacy/consent guidance.
- Do not use fake customer submissions as decoration.

### Photo wall
- Use real, approved images only.
- Empty placeholder artwork must be recognisable as a placeholder, not mistaken for real customer photographs.
- Captions should be short and only identify people with permission.

## 7. Photography and illustration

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

## 8. Responsive and accessibility standards

- Mobile-first; test at 320–375 px, 768 px and wide desktop.
- Avoid horizontal page overflow. Horizontal menu filter scrolling is acceptable if discoverable.
- Use semantic landmarks and a logical heading hierarchy.
- Use real buttons for actions and anchors for navigation.
- Ensure text contrast and visible focus states.
- Honour `prefers-reduced-motion`.
- Provide meaningful alt text for informative images; decorative art should have empty alt text or be hidden from assistive technology.
- Do not rely on colour alone to communicate state.

## 9. Design review checklist

- Does the page still feel recognisably Wao Pao?
- Is the primary purpose obvious within a few seconds?
- Is there enough whitespace?
- Is food still central?
- Does the mobile layout feel designed rather than merely compressed?
- Are all images genuine, licensed and approved?
- Are all claims and details verified?
