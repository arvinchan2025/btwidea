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

const localeSitemapEntries = LOCALE_ORDER.map((code) => {
  const locale = LOCALES[code];
  const alternates = LOCALE_ORDER.map((altCode) => {
    const alt = LOCALES[altCode];
    const hreflang = altCode === 'zh-TW' ? 'zh-Hant' : altCode;
    return `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${SITE.url}${alt.path}" />`;
  }).join('\n');
  return `  <url>
    <loc>${SITE.url}${locale.path}</loc>
    <lastmod>${buildDate}</lastmod>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.url}/" />
    <changefreq>weekly</changefreq>
    <priority>${code === 'en' ? '1.0' : '0.9'}</priority>
  </url>`;
});

const legalSitemapEntries = LEGAL_KINDS.flatMap((kind) =>
  LOCALE_ORDER.map((code) => {
    const locale = LOCALES[code];
    const alternates = LOCALE_ORDER.map((altCode) => {
      const alt = LOCALES[altCode];
      const hreflang = altCode === 'zh-TW' ? 'zh-Hant' : altCode;
      return `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${SITE.url}${legalPath(alt, kind)}" />`;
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
  `# btwidea

> btwidea.com is a small, multilingual greenhouse for lightweight ideas: no-login toys and useful little tools that are quick to try and easy to share. The current featured project is PineWhisper.

## Key facts

- btwidea.com is an index and introduction site for independent PoCs (proof-of-concept projects).
- No login is required. There are no cross-project accounts.
- The homepage loads PVUV for page-view analytics; PVUV may use first-party cookies or local storage for a random visitor identifier. There is no login or cross-project account system.
- Each project lives on its own subdomain with its own data boundary. Read each project's own page for its data practices and rules.
- Languages: English (default, at the root URL), Simplified Chinese, Traditional Chinese.

## Projects

- [PineWhisper](${SITE.pineWhisperUrl}): A no-login illustrated Christmas tree. Hosts grow a tree in about ten seconds; friends hang a charm and leave a sealed whisper. Whispers unlock on 25 December 2026 at 00:00 UTC. Public PNG posters and looping GIFs are supported.
- [New Year Wish Jar](${SITE.wishJarUrl}): A no-login paper jar for wishes that open at 00:00 on 1 January 2027 in the owner's chosen time zone. Free in Phase 1; available in English, Spanish, Simplified Chinese, and Traditional Chinese.

## Language versions

- [English](${SITE.url}/)
- [Simplified Chinese](${SITE.url}/zh-cn/)
- [Traditional Chinese](${SITE.url}/zh-tw/)

## Site documents

- [Privacy Policy](${SITE.url}/privacy/) · [简体中文](${SITE.url}/zh-cn/privacy/) · [繁體中文](${SITE.url}/zh-tw/privacy/)
- [Terms of Service](${SITE.url}/terms/) · [简体中文](${SITE.url}/zh-cn/terms/) · [繁體中文](${SITE.url}/zh-tw/terms/)

## Contact

- Email: ${SITE.email}
- Project feedback and ideas are welcome.

Last updated: ${buildDate}
`,
);

await write(
  '.nojekyll',
  '',
);

console.log(`done · css ${cssVersion} · js ${jsVersion}`);
