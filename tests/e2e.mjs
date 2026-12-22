import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { LOCALES, LOCALE_ORDER, SITE } from '../scripts/content.mjs';
import { createStaticServer } from '../scripts/server.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');
const axeSource = await readFile(join(root, 'node_modules/axe-core/axe.min.js'), 'utf8');
const server = createStaticServer(distDir);

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const base = `http://127.0.0.1:${port}`;
const browser = await chromium.launch();

async function newTestContext(options = {}) {
  const context = await browser.newContext(options);
  await context.route('https://www.pvuv.ai/f.js', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/javascript; charset=utf-8',
      body: '/* PVUV analytics stub for tests. */',
    }),
  );
  await context.route('https://in.pvuv.ai/**', (route) => route.abort());
  return context;
}

let passed = 0;
const failures = [];

async function check(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`  ok  ${name}`);
  } catch (error) {
    failures.push({ name, error });
    console.error(`  FAIL ${name}`);
    console.error(`       ${error.message.split('\n')[0]}`);
  }
}

const pages = [
  { code: 'en', path: '/', locale: 'en-US' },
  { code: 'zh-CN', path: '/zh-cn/', locale: 'zh-CN' },
  { code: 'zh-TW', path: '/zh-tw/', locale: 'zh-TW' },
];

const viewports = [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'tablet', width: 768, height: 900 },
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'small-mobile', width: 320, height: 720 },
];

function attachErrorTracking(page) {
  const errors = [];
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('requestfailed', (request) => {
    errors.push(`requestfailed: ${request.url()} ${request.failure()?.errorText || ''}`.trim());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`http-${response.status()}: ${response.url()}`);
  });
  return errors;
}

async function waitForPage(page) {
  await page.waitForFunction(() => document.readyState === 'complete');
  await page.evaluate(async () => {
    await Promise.all(
      [...document.images].map((image) =>
        image.complete
          ? Promise.resolve()
          : new Promise((resolve) => {
              image.addEventListener('load', resolve, { once: true });
              image.addEventListener('error', resolve, { once: true });
            }),
      ),
    );
  });
  await page.waitForTimeout(100);
}

async function openPage(context, url) {
  const page = await context.newPage();
  const errors = attachErrorTracking(page);
  const response = await page.goto(`${base}${url}`, { waitUntil: 'networkidle' });
  assert.equal(response?.status(), 200, `Expected 200 for ${url}`);
  await waitForPage(page);
  return { page, errors };
}

async function listFilesRecursive(dir, prefix = '') {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      files.push(...(await listFilesRecursive(join(dir, entry.name), rel)));
    } else {
      files.push(rel);
    }
  }
  return files;
}

try {
  console.log(`\nBTWIdea local site check (serving dist/) · ${base}`);

  await check('dist hygiene · no internal or markdown files leaked', async () => {
    const files = await listFilesRecursive(distDir);
    assert.ok(files.includes('_headers'), 'dist must include _headers');
    assert.ok(files.includes('assets/btwidea-icon.svg'), 'dist must include btwidea-icon.svg');
    assert.ok(files.includes('assets/btwidea-icon-dark.svg'), 'dist must include btwidea-icon-dark.svg');
    const leaked = files.filter(
      (file) =>
        file.includes('_relay') ||
        file.endsWith('.md') ||
        file.startsWith('.env') ||
        file.startsWith('scripts/') ||
        file.startsWith('tests/'),
    );
    assert.deepEqual(leaked, [], `unexpected internal files in dist/: ${leaked.join(', ')}`);
  });

  for (const target of pages) {
    const context = await newTestContext({
      viewport: { width: 1440, height: 1000 },
      locale: target.locale,
      reducedMotion: 'no-preference',
    });
    const { page, errors } = await openPage(context, target.path);
    const expected = LOCALES[target.code];

    for (const viewport of viewports) {
      await check(`layout · ${target.code} · ${viewport.name}`, async () => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(100);

        const layout = await page.evaluate(() => {
          const box = (selector) => {
            const element = document.querySelector(selector);
            if (!element) return null;
            const rect = element.getBoundingClientRect();
            return {
              left: rect.left,
              right: rect.right,
              top: rect.top,
              bottom: rect.bottom,
              width: rect.width,
              height: rect.height,
            };
          };
          const isVisible = (element) => {
            if (!element) return false;
            const style = getComputedStyle(element);
            const rect = element.getBoundingClientRect();
            return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
          };
          const ids = [...document.querySelectorAll('[id]')].map((element) => element.id);
          const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
          const brokenHashLinks = [...document.querySelectorAll('a[href^="#"]')]
            .map((link) => link.getAttribute('href'))
            .filter((href) => href && href.length > 1 && !document.querySelector(href));
          const brokenImages = [...document.images]
            .filter((img) => !img.complete || img.naturalWidth === 0)
            .map((img) => img.getAttribute('src'));
          const unnamedLinks = [...document.querySelectorAll('a')].filter((link) => {
            const text = (link.getAttribute('aria-label') || link.innerText || '').trim();
            return !text;
          });

          return {
            pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            brand: box('.header-inner .brand'),
            nav: box('.site-nav'),
            navVisible: isVisible(document.querySelector('.site-nav')),
            tools: box('.header-tools'),
            toolsVisible: isVisible(document.querySelector('.header-tools .header-cta')),
            header: box('.site-header'),
            hero: box('.hero'),
            productCard: box('.product-card'),
            duplicateIds,
            brokenHashLinks,
            brokenImages,
            unnamedLinks: unnamedLinks.length,
            headingCount: document.querySelectorAll('h1').length,
          };
        });

        assert.equal(layout.pageOverflow, 0, 'page has horizontal overflow');
        assert.equal(layout.headingCount, 1, 'page must contain exactly one h1');
        assert.equal(layout.duplicateIds.length, 0, `duplicate ids: ${layout.duplicateIds.join(', ')}`);
        assert.equal(layout.brokenHashLinks.length, 0, `broken hash links: ${layout.brokenHashLinks.join(', ')}`);
        assert.equal(layout.brokenImages.length, 0, `broken images: ${layout.brokenImages.join(', ')}`);
        assert.equal(layout.unnamedLinks, 0, 'found unnamed link');
        assert.ok(layout.header && layout.hero && layout.hero.top >= layout.header.bottom - 1, 'header overlaps hero');
        assert.ok(layout.productCard, 'featured product card missing');

        if (layout.navVisible) {
          assert.ok(layout.brand.right <= layout.nav.left - 8, 'brand overlaps nav');
          if (layout.toolsVisible) {
            assert.ok(layout.nav.right <= layout.tools.left - 8, 'nav overlaps header CTA');
          }
        } else if (layout.toolsVisible) {
          assert.ok(layout.brand.right <= layout.tools.left - 8, 'brand overlaps header CTA');
        }
      });
    }

    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(100);

    await check(`seo · ${target.code}`, async () => {
      const meta = await page.evaluate(() => {
        const read = (selector) => document.querySelector(selector)?.getAttribute('content') || '';
        const ld = JSON.parse(document.querySelector('script[type="application/ld+json"]')?.textContent || '{}');
        return {
          title: document.title,
          description: read('meta[name="description"]'),
          robots: read('meta[name="robots"]'),
          canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '',
          alternates: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((el) =>
            el.getAttribute('hreflang'),
          ),
          ogImage: read('meta[property="og:image"]'),
          twitterCard: read('meta[name="twitter:card"]'),
          lang: document.documentElement.lang,
          analytics: [...document.querySelectorAll('script[src="https://www.pvuv.ai/f.js"]')].map((script) => ({
            site: script.getAttribute('data-site'),
            api: script.getAttribute('data-api'),
            defer: script.defer,
            inHead: script.parentElement === document.head,
          })),
          types: (ld['@graph'] || []).map((entry) => entry['@type']),
          projectNames: ((ld['@graph'] || []).find((entry) => entry['@type'] === 'ItemList')?.itemListElement || [])
            .map((entry) => entry.item?.name)
            .filter(Boolean),
        };
      });

      assert.equal(meta.title, expected.meta.title);
      assert.equal(meta.description, expected.meta.description);
      assert.match(meta.robots, expected.isPublic ? /^index/ : /^noindex/);
      assert.equal(meta.canonical, `${SITE.url}${expected.path}`);
      assert.equal(meta.ogImage, SITE.ogImage);
      assert.equal(meta.twitterCard, 'summary_large_image');
      assert.equal(meta.lang, expected.htmlLang);
      assert.deepEqual(meta.analytics, [{ site: 'K7Ev7rzC', api: 'https://in.pvuv.ai', defer: true, inHead: true }]);
      assert.deepEqual(new Set(meta.types), new Set(['Organization', 'WebSite', 'WebPage', 'ItemList']));
      assert.deepEqual(new Set(meta.projectNames), new Set(['BTWIdea for Odoo', 'PayoutSnap', 'Plain16931', 'PlainZPL', 'PineWhisper', 'New Year Wish Jar']));
      assert.deepEqual(
        new Set(meta.alternates),
        expected.isPublic ? new Set(['en', 'x-default']) : new Set(),
      );
    });

    await check(`links & brand contract · ${target.code}`, async () => {
      const links = await page.evaluate(() =>
        [...document.querySelectorAll('a[href]')].map((link) => ({
          href: link.getAttribute('href'),
          target: link.getAttribute('target'),
          rel: link.getAttribute('rel') || '',
        })),
      );
      const odooLinks = links.filter((link) => link.href === SITE.odooUrl);
      assert.ok(odooLinks.length >= 2, 'expected routes to odoo.btwidea.com');
      assert.ok(
        odooLinks.every((link) => link.target === '_blank' && /noopener/.test(link.rel)),
        'odoo links should open safely in new tab',
      );
      const payoutLinks = links.filter((link) => link.href === SITE.payoutSnapUrl);
      assert.ok(payoutLinks.length >= 2, 'expected routes to payoutsnap.com');
      assert.ok(
        payoutLinks.every((link) => link.target === '_blank' && /noopener/.test(link.rel)),
        'payoutsnap links should open safely in new tab',
      );
      const plain16931Links = links.filter((link) => link.href === SITE.plain16931Url);
      assert.ok(plain16931Links.length >= 2, 'expected routes to plain16931.btwidea.com');
      assert.ok(
        plain16931Links.every((link) => link.target === '_blank' && /noopener/.test(link.rel)),
        'plain16931 links should open safely in new tab',
      );
      const plainZplLinks = links.filter((link) => link.href === SITE.plainZplUrl);
      assert.ok(plainZplLinks.length >= 2, 'expected routes to zpl.btwidea.com');
      assert.ok(
        plainZplLinks.every((link) => link.target === '_blank' && /noopener/.test(link.rel)),
        'plainzpl links should open safely in new tab',
      );
      assert.ok(links.some((link) => link.href === SITE.odooDemoUrl), 'missing YouTube demo video link');
      assert.ok(links.some((link) => link.href === SITE.odooSupportUrl), 'missing Odoo support portal link');
      assert.ok(links.some((link) => link.href === SITE.pineWhisperUrl), 'missing PineWhisper timecapsule link');
      assert.ok(links.some((link) => link.href === SITE.wishJarUrl), 'missing Wish Jar link');
      assert.ok(links.some((link) => link.href === `mailto:${SITE.email}`), 'missing hello@btwidea.com link');
      assert.ok(links.some((link) => link.href === `mailto:${SITE.supportEmail}`), 'missing support@btwidea.com link');
      assert.ok(!links.some((link) => link.href?.includes('pinewhisper.btwidea.com')), 'stale pinewhisper subdomain found');
      assert.ok(links.some((link) => link.href === `${expected.path}privacy/`), 'missing privacy link');
      assert.ok(links.some((link) => link.href === `${expected.path}terms/`), 'missing terms link');
      const bodyText = await page.evaluate(() => document.body.innerText);
      assert.doesNotMatch(bodyText, /coming soon|placeholder|open slot/i, 'no fake placeholder cards allowed');
    });

    await check(`anchor offset · ${target.code}`, async () => {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator('.site-nav a[href="#products"]').click();
      await page.waitForTimeout(700);
      const result = await page.evaluate(() => ({
        headerBottom: document.querySelector('.site-header').getBoundingClientRect().bottom,
        sectionTop: document.querySelector('#products').getBoundingClientRect().top,
      }));
      assert.ok(result.sectionTop >= result.headerBottom - 1, 'sticky header overlaps #products');
    });

    await check(`keyboard skip link · ${target.code}`, async () => {
      await page.goto(`${base}${target.path}`, { waitUntil: 'networkidle' });
      await waitForPage(page);
      await page.keyboard.press('Tab');
      const activeClass = await page.evaluate(() => document.activeElement?.className || '');
      assert.match(activeClass, /skip-link/);
      await page.keyboard.press('Enter');
      await page.waitForTimeout(150);
      assert.equal(await page.evaluate(() => document.activeElement?.id || ''), 'main');
    });

    await check(`accessibility (axe) · ${target.code}`, async () => {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.addScriptTag({ content: axeSource });
      const result = await page.evaluate(async () => await window.axe.run(document));
      const violations = result.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target.join(' ')),
      }));
      assert.deepEqual(violations, [], `axe violations: ${JSON.stringify(violations)}`);
    });

    await check(`no browser errors · ${target.code}`, async () => {
      assert.deepEqual(errors, []);
    });

    await context.close();
  }

  await check('SEO files & security headers present', async () => {
    for (const path of ['/robots.txt', '/sitemap.xml', '/llms.txt', '/site.webmanifest', '/assets/og-image.png', '/assets/btwidea-icon.svg', '/assets/btwidea-icon-dark.svg']) {
      const response = await fetch(`${base}${path}`);
      assert.equal(response.status, 200, `${path} should respond 200`);
      await response.arrayBuffer();
    }
    const headersText = await readFile(join(distDir, '_headers'), 'utf8');
    assert.match(headersText, /Content-Security-Policy:/);
    assert.match(headersText, /X-Frame-Options:\s*DENY/);
    assert.match(headersText, /X-Content-Type-Options:\s*nosniff/);
    assert.match(headersText, /Strict-Transport-Security:/);

    const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
    for (const code of LOCALE_ORDER) {
      assert.equal(sitemap.includes(`<loc>${SITE.url}${LOCALES[code].path}</loc>`), LOCALES[code].isPublic);
    }
    const llms = await (await fetch(`${base}/llms.txt`)).text();
    assert.match(llms, /odoo\.btwidea\.com/);
    assert.match(llms, /payoutsnap\.com/);
    assert.match(llms, /plain16931\.btwidea\.com/);
    assert.match(llms, /zpl\.btwidea\.com/);
    assert.match(llms, /timecapsule\.btwidea\.com/);
    assert.match(llms, /support@btwidea\.com/);
  });

  await check('404 page', async () => {
    const context = await newTestContext({ viewport: { width: 390, height: 844 }, locale: 'en-US' });
    const page = await context.newPage();
    const errors = attachErrorTracking(page);
    const response = await page.goto(`${base}/missing-route`, { waitUntil: 'networkidle' });
    assert.equal(response?.status(), 404);
    assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex, follow');
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    assert.ok(await page.locator('a[href="/"]').count() > 0);
    assert.ok(await page.locator(`a[href="${SITE.odooUrl}"]`).count() > 0);
    assert.deepEqual(errors.filter((e) => !e.includes('404')), []);
    await context.close();
  });

  await check('legal pages', async () => {
    const context = await newTestContext({ viewport: { width: 375, height: 812 }, locale: 'en-US' });
    const page = await context.newPage();
    const errors = attachErrorTracking(page);
    for (const code of LOCALE_ORDER) {
      const locale = LOCALES[code];
      for (const kind of ['privacy', 'terms']) {
        const path = `${locale.path}${kind}/`;
        const response = await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
        assert.equal(response?.status(), 200);
        assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), `${SITE.url}${path}`);
        assert.match(await page.locator('meta[name="robots"]').getAttribute('content'), locale.isPublic ? /^index/ : /^noindex/);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0);
      }
    }
    await page.addScriptTag({ content: axeSource });
    const axeResult = await page.evaluate(async () => await window.axe.run(document));
    assert.deepEqual(axeResult.violations.map((v) => v.id), []);
    assert.deepEqual(errors, []);
    await context.close();
  });

  await check('desktop & mobile screenshots saved to .tmp/', async () => {
    const { mkdir } = await import('node:fs/promises');
    await mkdir(join(root, '.tmp'), { recursive: true });
    const context = await newTestContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US' });
    const page = await context.newPage();
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    await waitForPage(page);
    await page.screenshot({ path: join(root, '.tmp/preview-desktop-full.png'), fullPage: true });
    await page.screenshot({ path: join(root, '.tmp/preview-desktop-fold.png'), fullPage: false });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(100);
    await page.screenshot({ path: join(root, '.tmp/preview-mobile-full.png'), fullPage: true });
    await context.close();
  });
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) {
  for (const failure of failures) {
    console.error(`\n${failure.name}\n${failure.error.stack}`);
  }
  process.exitCode = 1;
}
