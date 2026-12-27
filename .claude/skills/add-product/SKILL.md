---
name: add-product
description: Add a product to the studio's product wall, or refresh its screenshot / demo URL. Use when a new product repo ships, when a product gets deployed, or when asked to "update the wall".
---

# Add or refresh a product

1. Edit `src/data/products.ts` only — one entry per product: `slug`, `name`, `meaning`, `category`,
   `oneLiner` (≤ 160 chars, outcome first), 3 `highlights`, `demoUrl` (or `null`), `repoUrl`
   (`https://github.com/KHERCHOUCHE-ANOUAR/<slug>`), `accent` (hex) and a `pastel` class.
2. Screenshot: copy the product's best hero shot from `../<slug>/docs/screenshots/`, resized to
   1600 px wide: `sips -Z 1600 <src>.png --out public/products/<slug>/01-hero.png` (macOS) or
   ImageMagick `convert -resize 1600x`. Set `screenshot: "/products/<slug>/01-hero.png"`.
   No screenshot yet → `screenshot: null` (a placeholder card renders).
3. Never put client names, real customer data or secrets in a screenshot. Look at it first.
4. Update the "6 open-source agentic products" stat in `src/components/Hero.tsx` if the count changed.
5. Verify: `pnpm lint && pnpm build`, then `pnpm screenshots` with the site running on :3105 and look at
   `docs/screenshots/02-products-wall.png`.
