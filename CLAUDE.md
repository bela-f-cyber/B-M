remember i always prefer short lines so please get rid of the junks

# Project: static website (no build, no server)

Open `index.html` in a browser.

## Files
- `index.html` – home, "code" style: dark hero with
  typing text + code window, About (value cards →
  about.html), Services, contact card
- Value cards are copied on home + about.html; update both
- `about.html` – story, stats, values, git-log timeline
- Subpages open with a dark `.hero.page-hero` band
  (`<tag />`, typed word + cursor); contact = terminal card
- `lang.js` – EN/HU flags (injected into header) + `HU`
  dictionary keyed by the English text; new text on a
  page → add its Hungarian there. Loaded first on every page
- `cards.js` – tilt + spotlight on `.service-card`
- `services.html` – 2 cards linking to the pages below
- `web-design.html`, `video-editing.html` – left: text +
  showcase (`sites` / `videos` array), right: email form
- `contact.html` – contact form
- `form.js` – sends every `.mail-form` via Web3Forms
  (key in `WEB3FORMS_KEY`); `data-topic` = email subject
- `portfolio.html` – grid of videos/photos + lightbox
- `stilus.css` – all styles, shared by every page
- `media/` – portfolio files (videos, images)

## Portfolio
- Items are listed in the `works` array in `portfolio.html`
- Each: `{ type: "video"|"image", file, title, desc }`
- Missing file → placeholder card

## Conventions
- No inline styles; CSS goes in `stilus.css`
- Exception: `style="--i:N"` = animation order
- `.anim` = fade-up, delayed by `--i`
- `.page-in` = page fade-in on load
- Header is copied in each page; update all 7
- Header = grid: name | logo (`media/logo.svg`) |
  `.header-right` (flags from lang.js + `.menu` dropdown)
- `menu.js` – opens/closes the dropdown (every page)
- Active page link gets `class="active"`
- CSS comments are Hungarian
