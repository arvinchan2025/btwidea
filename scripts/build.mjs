import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALES, LOCALE_ORDER, SITE } from './content.mjs';
import { LEGAL, LEGAL_KINDS } from './legal.mjs';
import { render404, renderLegalPage, renderPage } from './template.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFile(join(root, path), 'utf8');
const write = async (path, content) => {
  await mkdir(dirname(join(root, path)), { recursive: true });
  await writeFile(join(root, path), content, 'utf8');
};

const hashOf = (value) => createHash('sha1').update(value).digest('hex').slice(0, 10);

const css = await read('assets/site.css');
const js = await read('assets/site.js');
const cssVersion = hashOf(css);
const jsVersion = hashOf(js);
const buildDate = new Date().toISOString().slice(0, 10);
const legalPath = (locale, kind) => `${locale.path}${kind}/`;
const PUBLIC_LOCALE_ORDER = LOCALE_ORDER.filter((code) => LOCALES[code].isPublic);

for (const code of LOCALE_ORDER) {
  const locale = LOCALES[code];
  await write(locale.outFile, renderPage(locale, cssVersion, jsVersion));
  console.log(`built ${locale.outFile}`);
}

for (const code of LOCALE_ORDER) {
  const locale = LOCALES[code];
  for (const kind of LEGAL_KINDS) {
    const page = LEGAL[code][kind];
    const outFile = `${locale.path === '/' ? '' : locale.path}${kind}/index.html`.replace(/^\//, '');
    await write(outFile, renderLegalPage(locale, kind, page, cssVersion, jsVersion));
    console.log(`built ${outFile}`);
  }
}

await write('404.html', render404(cssVersion));

const localeSitemapEntries = PUBLIC_LOCALE_ORDER.map((code) => {
  const locale = LOCALES[code];
  const alternates = PUBLIC_LOCALE_ORDER.map((altCode) => {
    const alt = LOCALES[altCode];
    return `    <xhtml:link rel="alternate" hreflang="${alt.htmlLang}" href="${SITE.url}${alt.path}" />`;
  }).join('\n');
  return `  <url>
    <loc>${SITE.url}${locale.path}</loc>
    <lastmod>${buildDate}</lastmod>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.url}/" />
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>`;
});

const legalSitemapEntries = LEGAL_KINDS.flatMap((kind) =>
  PUBLIC_LOCALE_ORDER.map((code) => {
    const locale = LOCALES[code];
    const alternates = PUBLIC_LOCALE_ORDER.map((altCode) => {
      const alt = LOCALES[altCode];
      return `    <xhtml:link rel="alternate" hreflang="${alt.htmlLang}" href="${SITE.url}${legalPath(alt, kind)}" />`;
    }).join('\n');
    return `  <url>
    <loc>${SITE.url}${legalPath(locale, kind)}</loc>
    <lastmod>${buildDate}</lastmod>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.url}${legalPath(LOCALES.en, kind)}" />
    <changefreq>monthly</changefreq>
    <priority>0.4</priority>
  </url>`;
  }),
);
const sitemapEntries = [...localeSitemapEntries, ...legalSitemapEntries];

await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries.join('\n')}
</urlset>
`,
);

await write(
  'robots.txt',
  `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`,
);

await write(
  'llms.txt',
  `# BTWIdea

> BTWIdea (btwidea.com) is an independent software studio building practical, zero-bloat B2B tools, focused web utilities, and commercial Odoo addons.

## Products

- [BTWIdea for Odoo](${SITE.odooUrl}): Commercial Odoo addons designed for clean installation, predictable behavior, and real production workflows.
- [Product Demo Video](${SITE.odooDemoUrl}): Video walkthrough on YouTube.
- [Odoo Addon Support](${SITE.odooSupportUrl}): Dedicated documentation and technical support portal.
- [PayoutSnap](${SITE.payoutSnapUrl}): Free, no-login fee calculators for online sellers (starting with the 2026 U.S. eBay calculator).
- [Plain16931](${SITE.plain16931Url}): Zero-upload browser-based EN 16931 e-invoice pre-check (XRechnung / ZUGFeRD) with plain-English error fixes.
- [PlainZPL](${SITE.plainZplUrl}): Zero-upload browser-based ZPL thermal label viewer and batch PDF/ZIP converter, available in English and Portuguese (PT-BR).

## Earlier Experiments

- [PineWhisper](${SITE.pineWhisperUrl}): Standalone no-login illustrated tree where friends hang charms and leave sealed notes.
- [New Year Wish Jar](${SITE.wishJarUrl}): Standalone no-login paper jar for wishes sealed until the start of the new year.

## Key Facts

- Each product and experiment runs on its own subdomain with its own data boundary and documentation.
- Public language: English at \`/\`. Localized legacy pages under \`/zh-cn/\` and \`/zh-tw/\` are \`noindex\` and excluded from navigation and sitemap.

## Site Documents

- [Privacy Policy](${SITE.url}/privacy/)
- [Terms of Service](${SITE.url}/terms/)

## Contact

- General & partnerships: ${SITE.email}
- Odoo addon support: ${SITE.supportEmail} (${SITE.odooSupportUrl})

Last updated: ${buildDate}
`,
);

await write('.nojekyll', '');

console.log(`done · css ${cssVersion} · js ${jsVersion}`);
