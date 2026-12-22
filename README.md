# Paper Petal

A fictional stationery and small-gifts studio, built as a storefront demonstration: catalogue, cart, wishlist, checkout and a staff dashboard, in English and Arabic.

**Live:** https://paper-petal-rho.vercel.app
**Dashboard:** https://paper-petal-rho.vercel.app/admin (not linked on the site; passcode below)

![Home](screenshots/desktop-home.png)

## What is in it

- 14 products across notebooks, stickers, pens, gifts, desk and cards, with options (ruling, colour, wrap).
- Shop with category chips, search, sort and price filters.
- Product pages with gallery, options, quantity and details.
- Cart drawer, cart page, discount codes, wishlist, account and order history.
- Demo checkout: details, address and a demo payment step. No payment is taken, no card details are collected, orders stay in the browser.
- Staff dashboard at `/admin`: orders and status, product add/edit/delete with a trash bin, storefront banner, discount codes.
- English default, full Arabic RTL version in El Messiri. Light and dark theme, remembered.
- Installable PWA with an offline shell.

## Stack

Plain HTML, CSS and JavaScript. No build step and no dependencies, so it deploys as static files. Cart, wishlist, orders and dashboard changes live in `localStorage`.

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Dashboard

`/admin` opens a passcode gate. The demo passcode is `petal-desk`. The gate is client-side only: it keeps the page out of the way, it is not real security. A production version needs an authenticated API.

## Notes

- Fictional brand, fictional products, fictional copy.
- Every image is generated for this project, not stock photography.
- Discount codes: `PETAL10` (10% off), `GIFTBOX` (15% off over $60).
