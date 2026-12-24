# 🍕 FreshBite - Online Food Ordering

A fully functional, frontend-only food ordering website built for the **Data Alcott Systems - Free Web Development Internship Online** (Task ID: WD-EC-001, Student Code: DAS015412).

- **Task link:** https://www.freeinternships.in/blog/
- **Live site:** https://payal-dubey.github.io/freshbite-food-ordering/
- **Demo video:** _add your YouTube link here_

## Tech stack
HTML5 · CSS3 (Grid, Flexbox, media queries) · Vanilla JavaScript · Font Awesome · Google Fonts (Fredoka, Nunito). No database - data lives in JS arrays/objects, with `localStorage` for persistence.

## Pages (single-page, hash routed)
Home · Restaurant Listing · Menu · Product Detail (modal) · Cart · Checkout · Order Tracking · User Account (profile, order history, saved addresses, wishlist) · Login/Register · About · Contact

## Features
**Core:** restaurant categories, food menu, add to cart, quantity adjustment, price calculation, order summary, checkout, simulated login/register.
**Bonus:** veg / non-veg / vegan / gluten-free filters, delivery time selection, simulated order tracking, reviews & ratings, coupons (`FRESH20`, `WELCOME50`, `FREEDEL`), wishlist, simulated payment gateway, search & sorting, reorder.

## Run locally
Just open `index.html` in a browser (no build step). Demo login: `demo@freshbite.com` / `demo123`.

## Design
Orange `#FF6B35`, Cream `#FFF8F0`, Dark Brown `#2D1B12`; fully responsive with a hamburger menu on mobile.

## Screenshots
| Home (desktop) | Home (mobile) |
|---|---|
| ![Home desktop](screenshots/01-home-desktop.png) | ![Home mobile](screenshots/02-home-mobile.png) |

| Menu | Cart | Checkout | Order tracking |
|---|---|---|---|
| ![Menu](screenshots/04-menu-vegan-filter-desktop.png) | ![Cart](screenshots/06-cart-desktop.png) | ![Checkout](screenshots/07-checkout-desktop.png) | ![Tracking](screenshots/09-order-tracking-desktop.png) |

More screenshots are in the [`screenshots/`](screenshots) folder. The project report is in [`report/`](report).

## Files
- `index.html` - structure
- `style.css` - styling and responsive design
- `script.js` - data, cart, routing, forms, checkout, tracking
