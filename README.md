# btwidea.com

**Live:** <https://btwidea.com/>

A warm, lightweight home for small ideas incubated at **btwidea.com**. The homepage introduces the incubator, features [PineWhisper](https://pinewhisper.btwidea.com/), reserves room for future PoCs, and answers the practical questions visitors, search engines, and AI assistants tend to ask.

## What is included

- A custom, dependency-free static homepage with an English public interface; Simplified and Traditional Chinese copies are retained but hidden from navigation and indexing.
- Two live projects: PineWhisper and [New Year Wish Jar](https://wishjar.btwidea.com/).
- Indexable, static English Privacy Policy and Terms of Service pages; localized legal copies are retained as noindex pages.
- English at the root URL (`/`) is the only publicly listed language. Chinese and Traditional Chinese pages remain directly accessible but are `noindex`, unlinked from navigation, and excluded from sitemap, `hreflang`, and `llms.txt`.
- A single public language URL (`/`) with canonical tags, English `hreflang`/`x-default`, localized metadata, Open Graph / Twitter cards, and JSON-LD (`WebSite`, `WebPage`, `ItemList`, `FAQPage`).
- `robots.txt`, `sitemap.xml`, `llms.txt`, a web manifest, favicon, apple touch icon, and a custom 404 page.
- Two self-hosted variable Latin fonts and a subset of Noto Serif SC. Fonts and imagery are first-party; PVUV page-view analytics is the only third-party runtime request.
- A single optimized project preview image (`assets/pinewhisper-tree.webp`, ~23 KB).
- Deployed as a Cloudflare Worker with static assets on the `btwidea.com` custom domain; HTTP traffic is permanently redirected to HTTPS.

## Preview locally

```bash
npm install
npm run serve
```

Then open <http://127.0.0.1:4173>.

## Run the checks

The test suite starts its own local server, then covers the public English pages and the retained noindex Chinese routes at desktop, tablet, mobile, and 320 px widths.

```bash
npx playwright install chromium   # first run only
npm test
```

It checks:

- HTTP/browser errors and failed asset requests
- Horizontal overflow and clipping
- Header/navigation collisions and clickable hit targets
- In-page anchors clearing the sticky header
- FAQ behavior
- Keyboard skip link and focus handling
- WCAG checks through axe-core
- Metadata, canonical URLs, `hreflang`, social cards, and JSON-LD
- The English-only public root, hidden-locale deindexing, PVUV presence, and the custom 404 page

## Project structure

```text
.
├── index.html               # Generated: public English / (default)
├── zh-cn/index.html         # Generated: hidden noindex Simplified Chinese
├── zh-tw/index.html         # Generated: hidden noindex Traditional Chinese
├── privacy/, terms/         # Generated: public English legal pages
├── zh-cn/privacy/, zh-cn/terms/  # Hidden noindex legal copies
├── zh-tw/privacy/, zh-tw/terms/  # Hidden noindex legal copies
├── assets/
│   ├── site.css
│   ├── site.js
│   ├── fonts/               # Self-hosted fonts + OFL licenses
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── og-image.png
│   └── pinewhisper-tree.webp
├── src/worker.js            # Cloudflare Worker: HTTP→HTTPS + asset serving
├── scripts/
│   ├── content.mjs          # Copy, links, project cards, metadata
│   ├── legal.mjs            # Localized privacy and terms copy
│   ├── template.mjs         # HTML structure, legal pages, and structured data
│   ├── build.mjs            # Generates pages, sitemap, robots, llms.txt
│   ├── pack.mjs             # Builds the deployment-only dist/ folder
│   ├── server.mjs           # Tiny local static server
│   └── serve.mjs
├── tests/e2e.mjs
├── wrangler.jsonc           # Cloudflare Worker + custom-domain config
├── robots.txt               # Generated
├── sitemap.xml              # Generated
└── llms.txt                 # Generated
```

## Editing content

Most copy, project details, translations, and metadata live in `scripts/content.mjs`. After editing it:

```bash
npm run build
```

Generated HTML files, `sitemap.xml`, `robots.txt`, `llms.txt`, and the hashed CSS/JS references are refreshed. Do not edit the generated HTML files directly.

The two “sprouting” cards are in `locale.projects.cards`. Add another object there to extend the grid; the template already supports a jar/sprout illustration, a state label, and an optional action link. The hero index card copy is kept separately under `locale.hero.art` so it stays balanced with the artwork.

## Deployment

The production site is deployed on Cloudflare as the `btwidea` Worker with static assets and the custom domain `btwidea.com`.

```bash
npm run deploy
```

That command rebuilds the static pages, packs only the deployable files into `dist/`, and runs `wrangler deploy`. The Worker binding and custom-domain route live in `wrangler.jsonc`. `src/worker.js` handles the permanent HTTP → HTTPS redirect before passing requests to the static assets.

Post-deploy checks used:

- `https://btwidea.com/` (English, no suffix)
- `https://btwidea.com/zh-cn/` and `/zh-tw/` (hidden, noindex, direct access only)
- `https://btwidea.com/privacy/` and `https://btwidea.com/terms/` (public English)
- localized legal routes under `/zh-cn/` and `/zh-tw/` (hidden, noindex)
- `https://wishjar.btwidea.com/`
- HTTP apex redirects to HTTPS with `301`
- Unknown routes return the custom 404 page with status `404`
- `/en/` is not published
- `hello@btwidea.com` is routed through Cloudflare Email Routing
- `pinewhisper.btwidea.com` and the apex site remain independent

The apex domain is canonical. `www.btwidea.com` is not currently configured; if enabled later, it should permanently redirect to the apex.

### Still to do outside this repository

Submit `https://btwidea.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and monitor the first crawls. The site is technically ready for indexing (`robots.txt`, sitemap, canonical and `hreflang` tags are live), but search-engine submission requires account access.

## Language and URLs

- **English is the only public language and lives at `/`** with no language suffix. The browser locale and any previously stored language preference do not redirect the entry page.
- The language control displays English only.
- `/zh-cn/` and `/zh-tw/` are retained for direct access and future restoration. They are `noindex`, excluded from the sitemap, carry no hreflang alternates, and are not linked from public navigation or `llms.txt`.
- English legal pages live at `/privacy/` and `/terms/`; localized legal copies follow the same hidden, noindex policy.
- `/` is the only `x-default` and indexed public entry.

## Assets and attribution

- Fraunces and Noto Serif SC are self-hosted under the SIL Open Font License. License files are in `assets/fonts/`.
- The PineWhisper preview illustration comes from the PineWhisper project on `pinewhisper.btwidea.com` and is used as the project's own promotional preview.
- Shared-card artwork is `assets/og-image.png` (1200 × 630).

## Notes

- There is no account system, browser-language redirect, or language-preference redirect; PVUV page-view analytics is the only third-party runtime service.
- PVUV may use first-party cookies or local storage for a random visitor identifier; the homepage FAQ discloses this.
- No CSP or `_headers` policy is currently configured. If a CSP is added, allow `https://www.pvuv.ai` in `script-src` and `https://in.pvuv.ai` in `connect-src`.
- The production apex domain is served entirely over HTTPS; plain HTTP receives a `301` redirect.
- The local end-to-end suite stubs the external PVUV script so test runs do not create analytics traffic.
- Owner-approved exception to the global browser-language rule: this property intentionally presents English only, with Chinese pages retained as hidden noindex copies.
- New Year Wish Jar is now live at `https://wishjar.btwidea.com/`; the hub links to it as a separate project with its own data boundary.
