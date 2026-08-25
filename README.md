# Frontierly Website

Static single-page site built from `frontierly-website-prompt.md`. Plain HTML/CSS/JS, no build step — deploys as-is to Cloudflare Pages (or any static host).

## Files

- `index.html` — all page content/sections
- `css/style.css` — design system (colors, type, layout, responsive rules)
- `js/main.js` — mobile nav toggle, footer year, before/after slider, contact form placeholder

## Decisions made on the open questions

| Question | Decision | Why |
|---|---|---|
| One page vs. multi-page | One-page scroll | Matches the prompt's technical notes |
| Pricing shown? | No — "Book a call" only | Qualifies leads before quoting |
| Slider vs. auto-loop for before/after | Draggable slider | More tactile, no timing to tune |
| Logo mark | Wordmark only | No mark provided yet |

Revisit any of these any time — nothing here is structurally hard to change.

## Still placeholder (per the prompt's "Content status")

- Before/After screenshots in the "Our Work" section — currently styled placeholder blocks (`.placeholder-before` / `.placeholder-after` in `style.css`). Swap in real images by replacing the `<div class="placeholder-shot">` markup with `<img>` tags.
- Case study caption text and result metric
- Testimonials (not yet on the page at all)
- Contact form destination — it currently just shows an alert on submit (see bottom of `js/main.js`). Point it at a form backend (Formspree, Cloudflare Pages Functions, etc.) or swap for a "Book a call" link (Calendly/etc.) once you decide.
- Footer social/legal links
- Contact email (`hello@frontierly.com` is a placeholder — swap in `index.html` footer and hero CTA mailto)

## Local preview

Just open `index.html` in a browser — no server needed. Or, for a local server:

```
npx serve .
```

## Deploying to Cloudflare Pages

Point Cloudflare Pages at this folder with no build command and `/` as the output directory — it's static already.
