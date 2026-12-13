# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev`: dev server on http://localhost:3000
- `npm run build`: static export into `out/`

There is no linter, type checker or test suite. The code is plain JavaScript (`.jsx`), with `@/` mapped to the repo root.

## Architecture

A one-page marketing site and order form for a Chennai coffee brand. `next.config.mjs` sets `output: 'export'`, so the result is plain static files: nothing that needs a server at runtime (API routes, server actions, `next/image` default optimisation) will work. Images are plain `<img>` tags pointing at `public/`.

**`data/shop.js` is the single source of content.** Contact details, coffees, prices, offers, grinds, payment methods, reviews, FAQs and WhatsApp messages all live there, and the shop owner edits it directly. Keep new content there with plain-language comments. Empty strings mean "leave this out", so components must handle them. Order matters in two arrays:
- `payments[0]` must be the UPI option: `Order.jsx` compares against it to decide whether to show the payment QR.
- `coffees[0]` is the product featured in `Offers.jsx` and `OfferPopup.jsx`. Coffees are referenced by index throughout.

**Preview and production differ on purpose**, through `NODE_ENV` checks:
- Offers (strip, pop-up, section, order form discount) go through `showOffers`: always on in dev, in the build only when `offersLive` is true.
- `exampleReviews` are dev-only placeholders and must never reach the built site. Only real customer reviews go in `reviews`.
- The offer pop-up opens on every refresh in dev, but once a day in production.

So check `npm run build` output, not just dev, when touching any of these.

**Order flow** (`components/Order.jsx`): there is no backend or payment processing. `OrderProvider` wraps the page in `app/page.jsx` and owns the single order `<dialog>` and all its state. Any component opens it by rendering `<OrderButton>`, optionally with `coffee` (an index) or `offer` (`'first'` or `'packs'`). Submitting opens a `wa.me` link with the order typed out; for UPI payments the dialog then switches to `PayPanel`, which builds a `upi://` QR code for the total. Only one offer applies per order, the largest that fits. The discount rounding is repeated in `Order.jsx`, `Offers.jsx` and `OfferPopup.jsx`, so change it in all three.

**Styling**: Tailwind CSS v4, configured entirely in `app/globals.css` (there is no `tailwind.config`). It defines the colour theme, the shared utilities (`wrap`, `btn`, `field`, `rise`, `reveal`), the `short:` variant for short windows, and the gold effects (`golden`, `btn-gold`, `golden-text`, `brown-sheen`). All animation must respect `prefers-reduced-motion`.

On phones `MobileBar` is the fixed order button; from the `md` breakpoint up `StickyOrder` replaces it.

## Files to ignore

Media files in the repo root are git-ignored originals; the site uses only the copies in `public/`. The root `index.html` is an old single-file version of the page and is not used.
