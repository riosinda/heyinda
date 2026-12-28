# heyinda.me

Indalecio Ríos’s personal site. Astro builds static pages that Cloudflare Workers serves as static assets.

Use Node 22 as specified in `.nvmrc` and install dependencies with `npm ci`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Astro development server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Build and serve locally with Wrangler |
| `npm run deploy` | Build and publish to Cloudflare Workers |

Edit the text and links in `src/data/site.ts`. Edit theme colors in `src/styles/global.css`.
