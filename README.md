# Nesting Tree — website prototype

Marketing website for **Nesting Tree**, a residential developer in Panvel / Navi Mumbai
(founded 2016, backed by K.D. Construction). Built as a polished, responsive, animated
**prototype**: real copy wired into a finished front-end, with photography and a
production logo as clearly-marked placeholders.

## Tech stack

- **Astro** (`output: 'static'`) — zero-JS by default; interactivity ships as small React islands.
- **Tailwind CSS v4** via `@tailwindcss/vite`, **CSS-first** — all design tokens live in
  `@theme` inside [`src/styles/global.css`](src/styles/global.css). There is **no** `tailwind.config.js`.
- **React 19** islands for the bits that need it: mobile nav, hero, count-up stats,
  gallery lightbox, enquiry form.
- **Motion** (`motion/react`) for scroll-reveal, hover and transitions — every animation
  respects `prefers-reduced-motion`.
- **TypeScript** (strict).
- Deploy target: **Cloudflare Pages** (no server runtime, no secrets).

## Commands

All commands run from the project root:

| Command              | Action                                                        |
| -------------------- | ------------------------------------------------------------- |
| `npm install`        | Install dependencies                                          |
| `npm run dev`        | Start the dev server at `http://localhost:4321`               |
| `npm run build`      | Type-check (`astro check`) and build the static site to `dist/` |
| `npm run preview`    | Preview the production build locally                          |
| `npm run gen:images` | Regenerate the branded SVG placeholder images                 |

## Project structure

```
public/
  favicon.svg, logo-full.svg, logo-mark.svg, og-default.svg   # placeholder brand assets
  robots.txt
  images/                                                     # placeholder photography (SVG)
src/
  components/        # BaseLayout, Header, Footer, Hero, Gallery, EnquiryForm, …
  content/projects/  # one JSON file per project (the content collection)
  content.config.ts  # projects collection schema (glob loader)
  lib/               # site.ts (nav + contact facts), projects.ts (helpers)
  pages/             # routes — see below
  styles/global.css  # Tailwind import + @theme design tokens
scripts/
  generate-placeholders.mjs   # writes the SVG placeholder images
```

### Routes

`/` · `/about` · `/projects` · `/projects/[slug]` (one page per project) · `/gallery` ·
`/customers` · `/careers` · `/contact`, plus a `404`. The sitemap and per-page meta/OG/JSON-LD
are generated automatically.

## Editing content

- **Projects** are data entries in [`src/content/projects/`](src/content/projects/). Add a
  JSON file (matching the schema in [`src/content.config.ts`](src/content.config.ts)) and it
  becomes a card on `/projects` and its own detail page — no code changes needed.
- **Contact details, nav and brand copy** live in [`src/lib/site.ts`](src/lib/site.ts).
- **Design tokens** (colours, fonts, radii, shadow) live in the `@theme` block in
  [`src/styles/global.css`](src/styles/global.css).

## Swapping in real assets

Every placeholder is listed in [`IMAGES_TODO.md`](IMAGES_TODO.md) with the path and what
replaces it. Photography placeholders are `.svg`; when real photos arrive, drop in the files
and update the extension in the referenced data/page. The logo is rendered inline
([`src/components/Logo.astro`](src/components/Logo.astro)) so the site never depends on a logo
file shipping — replace that component (or the `/logo-*.svg` files) when the production SVG lands.

## Deploy to Cloudflare Pages

This is a fully static site, so deployment needs no adapter.

**Option A — Git integration (recommended):**

1. Push the repo to GitHub/GitLab.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Cloudflare rebuilds on every push.

**Option B — Direct upload with Wrangler:**

```sh
npm run build
npx wrangler pages deploy dist
```

After choosing a domain, update `site` in [`astro.config.mjs`](astro.config.mjs) and the
`Sitemap:` line in [`public/robots.txt`](public/robots.txt) so canonical URLs, the sitemap
and Open Graph tags use the real domain.
