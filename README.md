# GOTHELLICA — Gothic / Grunge E-commerce

A complete, working storefront for **GOTHELLICA**: dark editorial design
(90s music magazine × photocopied zine), product catalogue, product pages
with sizes & personalization, a persistent cart, wishlist, and a demo
checkout ready for a real payment provider.

## Run it

No build step, no dependencies. Serve the folder over HTTP:

```bash
# from this folder — any static server works
python -m http.server 8000
# then open http://localhost:8000
```

(ES modules don’t load from `file://`, hence the local server.)

## Stack

Vanilla HTML/CSS/JS with ES modules and hash routing — chosen because the
project started empty and this runs anywhere (Netlify, Vercel, GitHub
Pages, any static host) with zero install.

## Structure

```
index.html            App shell: header, footer, cart drawer
css/main.css          Design system (tokens, components, responsive)
js/
  data.js             Product catalogue, categories, prices  ← edit products here
  cart.js             Cart + wishlist persistence (localStorage)
  ui.js               Product cards, cart drawer, toasts, reveals
  app.js              Router + header/search/menu wiring
  cursor.js           Custom cursor (desktop pointers only)
  journal.js          Journal article data (placeholder drafts)
  quickview.js        Quick-view modal
  pages/
    home.js           Hero, collections, featured, manifesto, journal, Instagram, newsletter
    shop.js           Catalogue: filter / search / sort
    product.js        Product detail: gallery, sizes, customization review
    checkout.js       Checkout form + order summary (demo)
    wishlist.js       Saved pieces page
    cartpage.js       Full cart page
    journal.js        Journal list + article pages
    collection.js     Collection campaign pages
```

## Key features

- **Routing:** `#/` home, `#/shop?cat=&q=&sort=`, `#/product/:id`, `#/checkout`
- **Shop:** category pills, personalized-only filter, live search, 5 sort modes, empty state
- **Product pages:** gallery with thumbnails, required size selection, quantity,
  customization field for personalized pieces, related products, mobile sticky buy bar
- **Cart:** slide-out drawer, keyed by variant + customization, quantities,
  free-shipping progress bar, persists in `localStorage`
- **Checkout:** validated form, shipping methods, live order summary.
  ⚠️ **Demo only — no payment provider is configured**, so no payment is
  processed. `submitOrder()` in `js/pages/checkout.js` is the integration
  point: POST the order payload to your backend / payment provider
  (Stripe, PayPal, …) there.
- **Design:** Anton + Cormorant Garamond + Inter, film grain, torn-paper
  manifesto, scanlines, photocopied (monochrome→colour hover) product imagery,
  plus a slow ambient-glow background and analog page-transition flashes
- **Phase 2:** custom cursor (fine-pointer only), quick-view modal, wishlist
  page (`#/wishlist`), full cart page (`#/cart`), sold-out states, required
  personalization with a live review line, editorial typography bands,
  The Underground Journal (`#/journal`, `#/journal/:slug`), collection
  campaign pages (`#/collection/:cat`), Instagram section, branded 404

## Adding products

Push an object into `PRODUCTS` in `js/data.js` — fields: `id`, `name`,
`category` (`clothing`/`jewelry`/`accessories`), `price`, `images` (1–3),
`sizes` (array or `null`), `personalized`, `featured`, `badge`
(`"new"`/`"limited"`/`null`), `description`, `details`.
