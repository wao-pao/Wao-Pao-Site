# Wao Pao website

A lightweight, mobile-first static website for Wao Pao. Built with plain HTML, CSS and JavaScript so it can be hosted free on GitHub Pages with no build step or paid services.

## Run locally

Open `index.html` in a browser, or run a local static server:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Publish with GitHub Pages

1. Push the contents of this folder to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. The site will be served at `https://<username>.github.io/<repository>/`.

A custom domain can be added later in the same Pages settings. Add the domain's DNS records at the domain registrar and set the matching CNAME/A records as GitHub instructs.

## Before the public launch

Update the address, phone/WhatsApp number and opening hours in `index.html`. Confirm spellings/prices against the current restaurant menu. The menu cards are intentionally hand-picked highlights; the full source menu should be checked and the remaining categories added when prices are confirmed. Replace the illustrated hero/community art with real restaurant and food photographs when the owners provide approved images.

## Notes

- No backend, analytics, database, paid APIs or ordering system.
- All menu interactions run in the browser.
- The site currently shows contact details as placeholders because verified details were not present in the project source files.
