# Kokka Coffee

A bespoke rooftop coffee-house website built from the approved Kokka brand guidelines. This is a new project, not an edit to KettleGaram. The original Kokka Cinder (#302024), Mineral Ivory (#EDE5D9), pure white heritage emblem, and Signature ARC / 01 are used throughout.

## Run locally

Requires Node.js 22.21+ (Node 24 recommended) and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:5173. The site runs immediately with built-in content, local fonts and images; no account, CMS, database, environment variables or API keys are needed.

```sh
npm run build
npm run preview
```

Open http://localhost:4173 for the optimized production build. The build is written to `dist/`, which is not committed to Git.

## Stack

Same core stack and package versions as the supplied KettleGaram project: React 19, TypeScript, Vite, Tailwind CSS, React Router, Framer Motion, Cloudflare Workers and an optional separate Sanity Studio. GSAP / Lenis / Three.js were intentionally omitted: this restrained photo-led site does not need a 3D scene. D1, enquiry emails, menu, franchise, online ordering and checkout are intentionally not part of the brief.

## Content and images

- `worker/index.ts`: Cloudflare Worker that serves the static build.
- `studio/`: optional Sanity Studio.
- `TESTING.md`: validation notes.
- `shared/content.ts`: local defaults for home, story, rooftop and visit; optionally supply confirmed address, opening hours, contact email, Instagram and directions URL.
- `src/App.tsx`: single-page experience with sticky responsive navigation, story, Day/Night switch, gallery and visit.
- `src/components/Gallery.tsx`: five final approved interior/exterior views with full-resolution lightbox and keyboard controls.
- `src/style.css`: palette, local typefaces, responsive layout and semicircular Arc geometry.
- `public/images/`: original PNGs and optimized WebP variants of all three approved interior renders, approved entrance and nighttime exterior, approved logo and packaging. Original render colours may differ slightly from the written palette.
- `src/fonts/`: Playfair Display and Jost under SIL Open Font License (licenses included).

The website intentionally uses architectural concept renders instead of claiming that the café is already operating. No invented address, city, opening hours, prices, verified social links or working reservations. Confirm these before going live.

## Optional Sanity content editing

The site is completely usable without Sanity. A dedicated Kokka singleton schema and seed command are provided in `studio/`. Create a new project in Sanity (a public production dataset), enter its new project ID in `studio/project.ts`, and create a root `.env.local` from `.env.example` with the same project ID and dataset. Add the site's local and eventual public URLs to the Sanity project's CORS origins.

```sh
cd studio
npm install
npx sanity login
npm run seed
npm run dev
```

Publish content in the studio. The read-only client fetches published text through Sanity's CDN and falls back to local content if unavailable. Restart Vite after changing the environment config. To deploy the editor, use `npm run deploy` from the studio folder. This setup requires your own Sanity account/project and has not been provisioned automatically.

## Cloudflare Workers deployment

```sh
npm run preview:worker
# open http://localhost:8787
npx wrangler login
npm run deploy
```

The supplied `wrangler.jsonc` and `worker/index.ts` serve Vite's static build. Set up a custom domain in the Cloudflare dashboard if desired. No inherited KettleGaram configuration, database IDs, email addresses, or tokens have been copied. Nothing is deployed automatically.

## Before launch

Obtain trademark clearance, commission a vector master of the approved emblem, verify copy, address, business hours, social and contact details. Use actual photography when opening; remove the concept-image note only once appropriate. If booking or contact form functionality is added later, connect a real backend with privacy controls.
