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
- Product photography is real and licensed: see Photography below.
- Discount codes: `PETAL10` (10% off), `GIFTBOX` (15% off over $60).

## Photography

Every image in this store is a real photograph from [Unsplash](https://unsplash.com), used under the
[Unsplash License](https://unsplash.com/license): free for commercial and non-commercial use, no
permission needed. The files are downloaded into this repo (`assets/img/`) at 900x1125, cropped and
compressed, and served from the repo itself, so nothing is hotlinked. Each photo was picked to match
the product it sits on, and photos showing another brand's packaging were rejected. The same list is
rendered in the store at `/credits`.

| File | Product | Photographer | Photo page |
|---|---|---|---|
| `s2-p01.jpg` | Peach Blossom Notebook | [@marissacristina](https://unsplash.com/@marissacristina) | https://unsplash.com/photos/empty-spiral-notebook-near-keyboard-and-pen-vdaJJbls3xE |
| `s2-p02.jpg` | Garden Party Sticker Sheet | [@esteejanssens](https://unsplash.com/@esteejanssens) | https://unsplash.com/photos/notebook-with-stickers-0QZf51wbuQc |
| `s2-p03.jpg` | Sherbet Washi Tape Set | [@nicolealmendrada](https://unsplash.com/@nicolealmendrada) | https://unsplash.com/photos/decorative-washi-tapes-with-various-patterns-on-a-white-background-TimXQ65-98c |
| `s2-p04.jpg` | Cloud Ceramic Mug | [@dreamcatchlight](https://unsplash.com/@dreamcatchlight) | https://unsplash.com/photos/white-ceramic-mug-on-white-table-u_jt9A7FADk |
| `s2-p05.jpg` | Soft Blue Letter Set | [@lereverdo](https://unsplash.com/@lereverdo) | https://unsplash.com/photos/a-white-envelope-with-a-red-stamp-on-it-rKluCY7dPN4 |
| `s2-p06.jpg` | Pastel Gel Pen Set | [@_allieastorga_](https://unsplash.com/@_allieastorga_) | https://unsplash.com/photos/a-stack-of-pens-sitting-on-top-of-each-other-F2gePrhUQZo |
| `s2-p07.jpg` | Little Joy Gift Box | [@oakandmaystockshop](https://unsplash.com/@oakandmaystockshop) | https://unsplash.com/photos/a-present-wrapped-in-pink-ribbon-on-a-floral-background-M27fkn-HYzE |
| `s2-p08.jpg` | Desk Calendar 2027 | [@behy_studio](https://unsplash.com/@behy_studio) | https://unsplash.com/photos/a-desk-calendar-sitting-on-top-of-a-wooden-table-1RAcSEKpVRw |
| `s2-p09.jpg` | Pressed Flower Bookmarks | [@erol](https://unsplash.com/@erol) | https://unsplash.com/photos/an-open-book-with-a-blue-ribbon-on-a-white-sheet-A-GMtMnQmqM |
| `s2-p10.jpg` | Strawberry Enamel Pin | [@salvadorr](https://unsplash.com/@salvadorr) | https://unsplash.com/photos/a-lighthouse-pin-is-displayed-on-a-white-surface-X6wdeDw3YsQ |
| `s2-p11.jpg` | Daisy Chain Tote | [@brandomakesbranding](https://unsplash.com/@brandomakesbranding) | https://unsplash.com/photos/a-white-bag-hanging-on-a-white-door-AFCo5H6rFEE |
| `s2-p12.jpg` | Sticky Note Booklet | [@nate_dumlao](https://unsplash.com/@nate_dumlao) | https://unsplash.com/photos/yellow-sticky-notes-on-white-wall-zIgmSQdTIpA |
| `s2-p13.jpg` | Birthday Card Set | [@siora18](https://unsplash.com/@siora18) | https://unsplash.com/photos/just-for-you-card-AWC4fr4NQ9E |
| `s2-p14.jpg` | Gingham Pen Pouch | [@markusspiske](https://unsplash.com/@markusspiske) | https://unsplash.com/photos/assorted-color-pencil-and-pens-inside-pencil-case-fWDZ2bhhuc8 |
| `s2-hero.jpg` | Studio image | [@aliona_zahrai](https://unsplash.com/@aliona_zahrai) | https://unsplash.com/photos/yellow-and-purple-notebooks-with-gold-clips-and-a-pencil-3Sd_ip0OkC0 |
| `s2-edit.jpg` | Studio image | [@cmrcn_](https://unsplash.com/@cmrcn_) | https://unsplash.com/photos/hands-wrapping-brown-paper-gifts-with-red-ribbon-72J7m5LM7bE |
