---
name: add-product
description: Add a product to the studio's stage, or refresh its film / demo URL. Use when a new product ships, when a product's front end changes, or when asked to "update the products".
---

# Add or refresh a product

1. Text: one entry in `src/data/products.ts`. Keep `body` under 45 words and claim only what the live site does.
2. Drawing (new product only): a `*-pane` outline in `src/lib/cord/curves.ts` whose core closes on itself
   (`pane` = first and last point of the outline), a scene in `src/data/scenes.ts`, and its id in the
   `products` place of `SPOTS`, in the same order as `PRODUCTS`. Then
   `node --experimental-strip-types scripts/cord-stills.mts`.
3. Film: 7 to 9 s of one telling interaction on the live site, ending where it starts, no sound. Save
   `public/films/<slug>.{webm,mp4,webp}` at 1120x940 and `<slug>-phone.*` at 720x604 (closer crop). The
   poster is the first frame. The outline shows roughly the middle 80%: keep what matters there.
   Under 2 MB each (tests check), and smaller is better.
4. Invented data only: no client names, real customer data or secrets. Do not call a paid or
   quota-limited model to record. Look at the film before committing it.
5. Verify: `pnpm lint && pnpm typecheck && pnpm test --run && pnpm build`, then `pnpm screenshots` with the
   site running on :3105 and look at `docs/screenshots/02-stage.jpg` and `11-mobile-stage.jpg`.
