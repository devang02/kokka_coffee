# Validation

Tested with Node 24.24.0 and npm 11.21.3.

- `npm install`: passed. Lockfile provided for reproducibility with `npm ci`.
- `npm run build`: passed, including TypeScript check and optimized Vite bundle.
- `npm run preview`: HTTP preview served and inspected in headless Chromium.
- Desktop (1440 × 900): five navigation links, hero, full image loading, all five gallery images, day/night toggle, gallery modal, keyboard arrow navigation, Escape-to-close, no horizontal overflow or JavaScript page errors.
- Mobile (390 × 844): responsive header, navigation expansion / close-on-link, no horizontal overflow; visual inspection complete.
- `wrangler deploy --dry-run`: passed; no live deployment or account access.
- Sanity Studio and its live content fetch remain optional and require a newly created Kokka project. Live account integration was not exercised.

All five final approved architecture images, packaging and logo are included as original PNGs alongside optimized WebP display copies.
