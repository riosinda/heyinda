# heyinda.me

Indalecio Ríos’s personal site and portfolio. The homepage introduces his work in AI and machine learning and links to Projects, Resume, and contact channels. Projects and Resume currently contain only the shared theme switcher. Astro generates static HTML, CSS, and JavaScript that Cloudflare Workers serves from `dist/` as static assets.

## Requirements

- Git and Node.js 22.23.4 or later in the Node 22 series, with npm. Use `nvm use` if you manage Node with nvm.
- A Cloudflare account is required for production releases. Local development and preview use the tools installed with `npm ci`.

## Run locally

```sh
git clone git@github.com:riosinda/heyinda.git
cd heyinda
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321/) for the Astro development server. To preview the production build, run `npm run preview` and open [localhost:8787](http://localhost:8787/).

| Command | What it does |
| --- | --- |
| `npm ci` | Install the versions in `package-lock.json` |
| `npm run dev` | Start the Astro development server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Build and serve the site locally with Wrangler |
| `npx wrangler deploy --dry-run` | Validate the built Worker package locally |

## Project layout

- `src/pages/` contains the homepage, Projects, and Resume.
- `src/data/site.ts` holds the site copy and links. `src/styles/global.css` holds the theme colors and shared styles.
- `src/layouts/Base.astro` applies the theme at load time. `src/components/` contains the theme switcher and link component.
- `wrangler.jsonc` configures the `heyinda` Worker, its static assets, and the `heyinda.me` custom domain.

## Release

Production releases run in GitHub Actions when a stable version tag such as `v1.0.0` is pushed. The workflow builds the tagged commit and checks that it belongs to `main` before publishing. A merge to `main` makes changes eligible for release.

Use the next unused version after reviewing the current commit on `origin/main`:

```sh
git fetch origin main
git tag -a v1.0.0 origin/main -m 'Release v1.0.0'
git push origin refs/tags/v1.0.0
```

The GitHub `production` environment uses the `CLOUDFLARE_ACCOUNT_ID` variable and the `CLOUDFLARE_API_TOKEN` secret. The `npm run deploy` script builds and invokes Wrangler directly. Use the tagged workflow for normal releases.
