# Website project decisions

**Last consolidated:** 20 December 2026  
**Sources:** Website planning conversation on 19–20 December 2026; current repository files and documentation inspected 20 December 2026.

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
- `menu.html` — full menu and category filters.
- `community.html` — Good Samaritan Board, photo wall introduction and Community Table concept.
- `photo-wall.html` — photo wall landing page awaiting approved community photographs.
- `styles.css`, `inner.css`, `script.js`, and `assets/`.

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

The user requested placeholders until real details are supplied for:
- Restaurant address.
- Phone / WhatsApp number.
- Opening hours.
- Real restaurant and food photographs.
- Domain.

The Instagram URL supplied by the user is https://www.instagram.com/wowpao_official/.

Never replace these placeholders with guessed business details, stock photos presented as real, invented testimonials or fabricated event information.

## Community features requested for the website

The user specifically asked to include:
- A dedicated menu page using known menu items and rates.
- A photo wall.
- A Good Samaritan board.
- A community evening dinner / gathering concept.

The community features should fit the existing aesthetic and not clutter the site. The photo wall is a landing/placeholder concept, not a public upload system.
