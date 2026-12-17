# atomy-family

Product QR codes, multilingual product pages, and messaging tools for Mom's Atomy business.

## What's here

- `dashboard/` is Mom's private site (family tree, contacts, messaging). See `dashboard/README.md`.

- `site/` is the website, published free on GitHub Pages.
  - `site/products.json` holds every product: its Atomy link and its text in each language. **This is the only file you edit to add or change a product.**
  - `site/p/?id=<product-id>` shows one product, with a language switcher and a "Buy on Atomy" button.
  - `site/qr/` is created on each publish: a QR code (SVG and PNG) per product and a printable sheet at `/qr/`.
- `scripts/build_qr.py` makes the QR codes. `scripts/check_links.py` checks the Atomy links.
- `.github/workflows/deploy.yml` republishes the site whenever `main` changes.
- `.github/workflows/check-links.yml` checks the Atomy links every Monday and opens a GitHub issue (which emails you) if any break.

## Why QR codes point at our site instead of straight at Atomy

If Atomy changes a product URL, we fix one line in `products.json` and every printed QR code keeps working.

## Adding a product

Copy an entry in `site/products.json`, give it a new `id` (lowercase, dashes, never change it once printed), paste the Atomy product URL into `atomyUrl`, and fill in the text for each language.
