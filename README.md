# BOOKORA — Premium Editorial Online Bookstore Template

**Designed by PixelCoderStudio at Megamart.**

BOOKORA is a commercial-ready React + Vite + Tailwind CSS online bookstore template featuring editorial typography (`Playfair Display` + `DM Sans`), warm tactile book cloth covers, curated mood collections, live filtering across 42 fictional books, a complete reading journal, interactive shopping bag, wishlist persistence, and a 5-step demonstration checkout powered strictly by frontend React Context + `localStorage`.

---

## Complete Site Map (one unified storefront)

| Route | Page |
|---|---|
| `/` | Home: hero, marquee, stats, mood cards, bestsellers, editor's pick, new arrivals, offer, gallery, authors, community |
| `/books` | Catalog: search, genre, price, rating, availability, sort, grid/list, load more |
| `/books/:slug` | Book detail: gallery, format, quantity, reviews, recently viewed, related books |
| `/bestsellers` | Discover: Top 20 ranking |
| `/collections` · `/collections/:slug` | Editorial collections and detail pages |
| `/authors` · `/authors/:slug` | Author directory and profiles |
| `/reviews` | Reader reviews hub with distribution, filters and submission |
| `/wishlist` | Saved books (localStorage) |
| `/cart` | Shopping bag with coupons and totals |
| `/checkout` | 5-step demonstration checkout |
| `/account` | Demo profile, orders, addresses, preferences |
| `/about` | Brand story and mission |
| `/journal` · `/journal/:slug` | Reading journal (15 articles) |
| `/contact` | Contact form, FAQ, shipping and returns |

Global layers present on every page: announcement bar, navbar with mobile drawer, search overlay, bag drawer, quick view, toasts, back-to-top, and footer.

## Features Overview

- **Editorial Design System**: Cream paper ground (`#FAF7F0`), ink charcoal (`#24211F`), coral (`#F07862`), forest green (`#254D3D`), mustard (`#E9B94F`), blush (`#F3DAD6`).
- **42 Curated Sample Books** across 11 categories (`Fiction`, `Romance`, `Mystery`, `Fantasy`, `Science Fiction`, `Business`, `Self-Development`, `Biography`, `History`, `Children's Books`, `Education`).
- **Bespoke Cover Renderer (`BookCoverArt.tsx`)**: Displays full-bleed art jackets for flagship editions and clothbound foil-stamped typographic hardcovers with spine lighting and SVG motifs for every book.
- **Instant Search Overlay**: Live results across books, authors, collections, and journal articles.
- **Shopping Bag & Drawer**: Format-aware pricing (`Paperback`, `Hardcover`, `Signed Edition`, `Audiobook`), dynamic totals, free shipping threshold bar ($55), and working demo coupon codes (`BOOKORA15`, `CHAPTER10`, `FREESHIP`).
- **5-Step Demonstration Checkout**: Full validation, shipping address, delivery selection, order review, demo payment selector, and persisted order confirmation.
- **Customer Account Area (Demo)**: Editable profile, demo order history, saved addresses, reading preferences, wishlist summary, and a one-click `Reset Demo Data` button.
- **Reading Journal**: 15 sample essays with featured story hero, search, category filters, and long-form reading progress indicator.

---

## Quick Start

### 1. Installation

```bash
npm install
```

### 2. Development Server

```bash
npm run dev
```

### 3. Production Build

```bash
npm run build
```

The production-ready static bundle is output to `dist/`.

---

## Deployment

### Vercel
1. Push this project to GitHub / GitLab / Bitbucket.
2. Import the repository inside Vercel.
3. Framework preset: **Vite** (`npm run build`, output directory `dist`).
4. Add a `vercel.json` rewrite rule (`/* -> /index.html`) so client-side React Router routes refresh cleanly.

### Netlify
1. Run `npm run build` or connect your repository.
2. Build command: `npm run build` · Publish directory: `dist`.
3. Add a `_redirects` file in `public/` containing `/* /index.html 200` for SPA deep-link routing.

---

## Customization Guide

- **Books Catalog**: Edit `src/data/books.ts` to add, remove, or modify books, pricing, formats, descriptions, and color palettes.
- **Authors Directory**: Edit `src/data/authors.ts`.
- **Editorial Collections & Mood Cards**: Edit `src/data/collections.ts`.
- **Reading Journal Articles**: Edit `src/data/articles.ts`.
- **Brand Colors & Typography**: Update theme variables in `src/index.css` and Google Fonts links in `index.html`.
- **Images**: Replace flagship artwork inside `public/images/` and update portrait/editorial URLs in the data files.
- **Demo Coupons**: Edit `AVAILABLE_COUPONS` inside `src/context/StoreContext.tsx`.

---

## Resetting LocalStorage Demo Data

Users can click **Reset Demo Data** inside `/account`, or manually clear keys prefixed with `bookora_` in browser DevTools (`Application -> Local Storage`).

---

## Demo Limitations

- **No backend, database, Firebase, or Supabase** is connected.
- **No real payments or authentication** occur anywhere inside this template.
- All book titles, reviews, orders, coupons, and newsletter signups are illustrative demonstration content persisted locally in the visitor's browser.

---

## License Placeholder

`[Insert your PixelCoderStudio / Megamart commercial license terms here.]`
"# bookora" 
