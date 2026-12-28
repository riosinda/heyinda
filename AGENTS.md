# Working on heyinda.me

- The site is static Astro with TypeScript and plain CSS. Keep the design and English copy consistent with the existing pages. Keep Projects and Resume empty until content is requested.
- Edit copy and links in `src/data/site.ts` and shared colors in `src/styles/global.css`. Reuse the base layout and existing components for site-wide behavior.
- Use Node.js 22.23.4 or later in the Node 22 series and `npm ci`. Use `npm run dev` for development, `npm run build` for the static output, and `npm run preview` for a local Wrangler check. For deployment changes, also run `npx wrangler deploy --dry-run` after building.
- Submit changes through a branch and pull request to `main`. Publish through the GitHub Actions workflow by pushing a new stable `vMAJOR.MINOR.PATCH` tag for a reviewed commit on `main`. Treat pushing a release tag as a production deployment.
- Keep Cloudflare credentials in the GitHub `production` environment. Confirm approval before changing custom domains or DNS, and preserve the existing mail records.
