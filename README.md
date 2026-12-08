# GNORA website

Complete existing website source, exported from the authenticated Wix site on 8 December 2026. The current website is plain HTML, CSS and browser JavaScript; those deployed files are its editable source. It has no dependency installation or compilation requirement.

- Website: https://gnora-1-avocadots-0709.wix-site-host.com/
- Repository: https://github.com/Avocadots-CY/GNORA
- `site/`: all 195 original Wix files, including English and Greek pages, route aliases, responsive styles, graphics, SEO files and integration code.
- `scripts/`: dependency-free checks, byte-preserving build, local preview and Wix snapshot comparison.
- `docs/`: reconciliation record and manual release instructions.

## Develop and check

Use Node.js 22 or later. No API key, npm install or separate Wix sign-in is required for local development.

```sh
git pull --ff-only origin main
node scripts/check.mjs
node scripts/build.mjs
node scripts/preview.mjs
```

Open http://127.0.0.1:4173/en/index.html and /el/index.html. Edit the existing files under `site/`. Check desktop and mobile layouts, navigation, language switching, content, animations and SEO. Blog and forms use the existing Wix backend; localhost behavior may differ because of allowed origins. Do not submit a real contact form during a casual preview.

The build copies all source bytes to ignored `dist/` and writes `artifacts/release-manifest.json`. Nothing is published. If npm is available, `npm run check`, `npm run build`, and `npm run preview` are equivalent. There are no dependencies and no lockfile is needed.

Save intended changes to `main` and push normally. GitHub retains source/history; Wix continues hosting the site. Publishing requires the explicit instruction **Push live** and the procedure in [docs/PUBLISHING.md](docs/PUBLISHING.md).

Wix Blog posts, form definitions, media referenced by public Wix URLs, and service configuration continue to live in the existing Wix backend. This repository preserves their integration code and public identifiers, not private account data or submissions. Public OAuth client and form IDs are intentionally retained. No credentials are required in the repository.
