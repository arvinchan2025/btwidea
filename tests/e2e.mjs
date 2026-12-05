import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { LOCALES, LOCALE_ORDER, SITE } from '../scripts/content.mjs';
import { createStaticServer } from '../scripts/server.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const axeSource = await readFile(join(root, 'node_modules/axe-core/axe.min.js'), 'utf8');
const server = createStaticServer(root);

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
    await document.fonts.ready;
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
  await page.waitForTimeout(150);
}

async function openPage(context, url) {
  const page = await context.newPage();
  const errors = attachErrorTracking(page);
  const response = await page.goto(`${base}${url}`, { waitUntil: 'networkidle' });
  assert.equal(response?.status(), 200, `Expected 200 for ${url}`);
  await waitForPage(page);
  return { page, errors };
}

const results = {};

try {
  console.log(`\nbtwidea local site check · ${base}`);

  for (const target of pages) {
    const context = await newTestContext({
      viewport: { width: 1440, height: 1000 },
      locale: target.locale,
      reducedMotion: 'no-preference',
    });
    const { page, errors } = await openPage(context, target.path);
    const expected = LOCALES[target.code];
    const consoleErrors = errors;

    for (const viewport of viewports) {
      await check(`layout · ${target.code} · ${viewport.name}`, async () => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(120);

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
          const brand = box('.header-inner .brand');
          const nav = box('.site-nav');
          const navVisible = isVisible(document.querySelector('.site-nav'));
          const tools = box('.header-tools');
          const header = box('.site-header');
          const hero = box('.hero');
          const card = box('.featured-card');
          const image = box('.featured-image-wrap img');
          const title = document.querySelector('.featured-title');
          const ids = [...document.querySelectorAll('[id]')].map((element) => element.id);
          const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
          const brokenHashLinks = [...document.querySelectorAll('a[href^="#"]')]
            .map((link) => link.getAttribute('href'))
            .filter((href) => href && href.length > 1 && !document.querySelector(href));
          const hiddenImages = [...document.images].filter(
            (imageElement) => !imageElement.complete || imageElement.naturalWidth === 0,
          );
          const unnamedLinks = [...document.querySelectorAll('a')].filter((link) => {
            const text = (link.getAttribute('aria-label') || link.innerText || '').trim();
            const imageAlt = [...link.querySelectorAll('img')].some((img) => (img.getAttribute('alt') || '').trim());
            return !text && !imageAlt;
          });

          return {
            pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            brand,
            nav,
            navVisible,
            tools,
            header,
            hero,
            card,
            image,
            titleScrollWidth: title?.scrollWidth || 0,
            titleClientWidth: title?.clientWidth || 0,
            duplicateIds,
            brokenHashLinks,
            hiddenImages: hiddenImages.map((item) => item.getAttribute('src')),
            unnamedLinks: unnamedLinks.length,
            headingCount: document.querySelectorAll('h1').length,
          };
        });

        assert.equal(layout.pageOverflow, 0, 'page has horizontal overflow');
        assert.equal(layout.headingCount, 1, 'page must contain exactly one h1');
        assert.equal(layout.duplicateIds.length, 0, `duplicate ids: ${layout.duplicateIds.join(', ')}`);
        assert.equal(layout.brokenHashLinks.length, 0, `broken in-page links: ${layout.brokenHashLinks.join(', ')}`);
        assert.equal(layout.hiddenImages.length, 0, `images not loaded: ${layout.hiddenImages.join(', ')}`);
        assert.equal(layout.unnamedLinks, 0, 'found a link without an accessible name');
        assert.ok(layout.brand, 'brand is missing');
        assert.ok(layout.tools, 'header tools are missing');
        assert.ok(layout.hero, 'hero is missing');
        assert.ok(layout.card, 'featured card is missing');
        assert.ok(layout.header && layout.hero.top >= layout.header.bottom - 1, 'header overlaps the top of the hero');
        assert.ok(
          layout.titleScrollWidth <= layout.titleClientWidth + 1,
          `featured title overflows (${layout.titleScrollWidth} > ${layout.titleClientWidth})`,
        );
        assert.ok(
          layout.brand.right <= (layout.navVisible ? layout.nav.left : layout.tools.left) - 8,
          'brand overlaps the next header item',
        );
        if (layout.navVisible) {
          assert.ok(layout.nav.right <= layout.tools.left - 8, 'navigation overlaps the header tools');
        }
        assert.ok(
          layout.image && layout.card && layout.image.left >= layout.card.left && layout.image.right <= layout.card.right,
          'featured image extends outside its card',
        );

        if (viewport.width <= 560) {
          assert.equal(
            await page.locator('.header-cta').evaluate((element) => getComputedStyle(element).display),
            'none',
            'compact header still shows the full CTA',
          );
        }

        const visibleHitTargets = await page.evaluate(() => {
          const selectors = ['.header-inner a', '.hero-actions a'];
          return selectors
            .flatMap((selector) => [...document.querySelectorAll(selector)])
            .filter((element) => {
              const style = getComputedStyle(element);
              const rect = element.getBoundingClientRect();
              return (
                style.display !== 'none' &&
                style.visibility !== 'hidden' &&
                rect.width > 0 &&
                rect.height > 0 &&
                rect.top >= 0 &&
                rect.bottom <= innerHeight
              );
            })
            .map((element) => {
              const rect = element.getBoundingClientRect();
              const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
              return {
                label: (element.innerText || element.getAttribute('aria-label') || '').trim(),
                hit: hit === element || element.contains(hit),
              };
            });
        });
        assert.ok(visibleHitTargets.length >= 2, 'header and hero navigation should be visible');
        assert.ok(
          visibleHitTargets.every((item) => item.hit),
          `a visible link is covered: ${visibleHitTargets.find((item) => !item.hit)?.label || 'unknown'}`,
        );
      });
    }

    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(120);

    await check(`seo · ${target.code}`, async () => {
      const meta = await page.evaluate(() => {
        const read = (selector) => document.querySelector(selector)?.getAttribute('content') || '';
        const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
        const alternates = [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((link) => ({
          hreflang: link.getAttribute('hreflang'),
          href: link.getAttribute('href'),
        }));
        const ld = JSON.parse(document.querySelector('script[type="application/ld+json"]')?.textContent || '{}');
        return {
          title: document.title,
          description: read('meta[name="description"]'),
          robots: read('meta[name="robots"]'),
          canonical,
          alternates,
          ogTitle: read('meta[property="og:title"]'),
          ogDescription: read('meta[property="og:description"]'),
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
          faqCount: (ld['@graph'] || []).find((entry) => entry['@type'] === 'FAQPage')?.mainEntity?.length || 0,
        };
      });

      assert.equal(meta.title, expected.meta.title);
      assert.equal(meta.description, expected.meta.description);
      assert.match(meta.robots, /index/);
      assert.equal(meta.canonical, `${SITE.url}${expected.path}`);
      assert.equal(meta.ogTitle, expected.meta.ogTitle);
      assert.equal(meta.ogDescription, expected.meta.ogDescription);
      assert.equal(meta.ogImage, SITE.ogImage);
      assert.equal(meta.twitterCard, 'summary_large_image');
      assert.equal(meta.lang, expected.htmlLang);
      assert.deepEqual(meta.analytics, [{ site: 'K7Ev7rzC', api: 'https://in.pvuv.ai', defer: true, inHead: true }]);
      assert.deepEqual(new Set(meta.types), new Set(['WebSite', 'WebPage', 'ItemList', 'FAQPage']));
      assert.deepEqual(new Set(meta.projectNames), new Set(['PineWhisper', 'New Year Wish Jar']));
      assert.equal(meta.faqCount, expected.guide.faqs.length);
      assert.deepEqual(
        new Set(meta.alternates.map((item) => item.hreflang)),
        new Set(['zh-CN', 'zh-Hant', 'en', 'x-default']),
      );
    });

    await check(`external & local link contract · ${target.code}`, async () => {
      const links = await page.evaluate(() => {
        return [...document.querySelectorAll('a[href]')].map((link) => ({
          href: link.getAttribute('href'),
          target: link.getAttribute('target'),
          rel: link.getAttribute('rel') || '',
          text: link.innerText.trim(),
        }));
      });
      const pineLinks = links.filter((link) => link.href?.startsWith(SITE.pineWhisperUrl.replace(/\/$/, '')));
      assert.ok(pineLinks.length >= 3, 'expected multiple routes into PineWhisper');
      assert.ok(
        pineLinks.every((link) => link.target === '_blank' && /noopener/.test(link.rel)),
        'PineWhisper links should open safely in a new tab',
      );
      const wishJarLinks = links.filter((link) => link.href?.startsWith(SITE.wishJarUrl.replace(/\/$/, '')));
      assert.ok(wishJarLinks.length >= 1, 'expected a route into New Year Wish Jar');
      assert.ok(
        wishJarLinks.every((link) => link.target === '_blank' && /noopener/.test(link.rel)),
        'New Year Wish Jar links should open safely in a new tab',
      );
      assert.ok(
        links.some((link) => link.href === `${expected.path}privacy/`),
        'missing localized privacy footer link',
      );
      assert.ok(
        links.some((link) => link.href === `${expected.path}terms/`),
        'missing localized terms footer link',
      );
      assert.ok(links.some((link) => link.href === `mailto:${SITE.email}`), 'missing feedback email');
      assert.ok(links.every((link) => !link.href || /^(#|mailto:|https:\/\/|\/)/.test(link.href)), 'unexpected link protocol');
    });

    await check(`anchor offset · ${target.code}`, async () => {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator('.hero-actions a[href="#projects"]').click();
      await page.waitForTimeout(850);
      const result = await page.evaluate(() => {
        const header = document.querySelector('.site-header').getBoundingClientRect();
        const section = document.querySelector('#projects').getBoundingClientRect();
        return { headerBottom: header.bottom, sectionTop: section.top };
      });
      assert.ok(result.sectionTop >= result.headerBottom - 1, 'sticky header covers the anchored section');
    });

    await check(`FAQ details · ${target.code}`, async () => {
      const details = page.locator('.faq-item');
      assert.equal(await details.count(), expected.guide.faqs.length);
      assert.equal(await details.nth(0).getAttribute('open'), '');
      assert.equal(await details.nth(1).getAttribute('open'), null);
      await details.nth(1).locator('summary').click();
      assert.equal(await details.nth(1).evaluate((element) => element.open), true);
      assert.equal(await details.nth(1).locator('.faq-answer').isVisible(), true);
    });

    await check(`keyboard skip link · ${target.code}`, async () => {
      await page.goto(`${base}${target.path}`, { waitUntil: 'networkidle' });
      await waitForPage(page);
      await page.keyboard.press('Tab');
      const active = await page.evaluate(() => ({
        className: document.activeElement?.className || '',
        tag: document.activeElement?.tagName || '',
      }));
      assert.match(active.className, /skip-link/);
      await page.keyboard.press('Enter');
      await page.waitForTimeout(200);
      const focusedId = await page.evaluate(() => document.activeElement?.id || '');
      assert.equal(focusedId, 'main');
    });

    await check(`accessibility · ${target.code}`, async () => {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.addScriptTag({ content: axeSource });
      const result = await page.evaluate(async () => await window.axe.run(document));
      const violations = result.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        nodes: violation.nodes.map((node) => node.target.join(' ')),
      }));
      assert.deepEqual(violations, [], `axe violations: ${JSON.stringify(violations)}`);
    });

    await check(`run without browser errors · ${target.code}`, async () => {
      assert.deepEqual(consoleErrors, []);
    });

    results[target.code] = { page };
    await context.close();
  }

  await check('local server · robots, sitemap and machine index', async () => {
    for (const path of ['/robots.txt', '/sitemap.xml', '/llms.txt', '/site.webmanifest', '/assets/og-image.png']) {
      const response = await fetch(`${base}${path}`);
      assert.equal(response.status, 200, `${path} should respond 200`);
      assert.ok((response.headers.get('content-type') || '').length > 0, `${path} should have a content type`);
      await response.arrayBuffer();
    }
    const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
    for (const code of LOCALE_ORDER) {
      assert.ok(sitemap.includes(`<loc>${SITE.url}${LOCALES[code].path}</loc>`), `sitemap missing ${code}`);
    }
    const robots = await (await fetch(`${base}/robots.txt`)).text();
    assert.match(robots, /Sitemap: https:\/\/btwidea\.com\/sitemap\.xml/);
    for (const bot of ['GPTBot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']) {
      assert.match(robots, new RegExp(`User-agent: ${bot}\\s+Allow: /`), `missing explicit allow group for ${bot}`);
    }
    assert.match(await (await fetch(`${base}/llms.txt`)).text(), /PineWhisper/);
  });

  await check('404 page', async () => {
    const context = await newTestContext({ viewport: { width: 390, height: 844 }, locale: 'en-US' });
    const page = await context.newPage();
    const errors = attachErrorTracking(page);
    const response = await page.goto(`${base}/this-page-does-not-exist`, { waitUntil: 'networkidle' });
    assert.equal(response?.status(), 404);
    assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex, follow');
    assert.match(await page.title(), /404/);
    assert.equal(await page.locator('a[href="/"]').count() > 0, true);
    assert.equal(await page.locator('script[data-site="K7Ev7rzC"]').count(), 1);
    assert.equal(
      await page.locator('script[data-site="K7Ev7rzC"]').evaluate((script) => script.defer && script.parentElement === document.head),
      true,
    );
    assert.deepEqual(errors.filter((error) => !error.includes('404')), []);
    await context.close();
  });

  await check('localized legal pages', async () => {
    const context = await newTestContext({ viewport: { width: 375, height: 812 }, locale: 'en-US' });
    const page = await context.newPage();
    const errors = attachErrorTracking(page);

    for (const code of LOCALE_ORDER) {
      const locale = LOCALES[code];
      for (const kind of ['privacy', 'terms']) {
        const path = `${locale.path}${kind}/`;
        const response = await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
        assert.equal(response?.status(), 200, `${path} should respond 200`);
        assert.equal(await page.locator('html').getAttribute('lang'), locale.htmlLang);
        assert.match(await page.title(), new RegExp(kind === 'privacy' ? 'Privacy|隐私|隱私' : 'Terms|条款|條款'));
        assert.equal(
          await page.locator('link[rel="canonical"]').getAttribute('href'),
          `${SITE.url}${path}`,
        );
        assert.match(await page.locator('meta[name="robots"]').getAttribute('content'), /index/);
        assert.equal(await page.locator('script[data-site="K7Ev7rzC"]').evaluate((script) => script.parentElement === document.head), true);
        assert.equal(await page.locator('.footer-legal a').count(), 2);
        const visibleTextLength = await page.evaluate(() => document.body.innerText.trim().length);
        assert.ok(visibleTextLength > 800, `${path} has too little visible text (${visibleTextLength})`);
        assert.equal(await page.locator('meta[property="og:title"]').getAttribute('content').then((value) => Boolean(value)), true);
        assert.equal(await page.locator('meta[property="og:image"]').getAttribute('content').then((value) => Boolean(value)), true);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0);
      }
    }

    await page.addScriptTag({ content: axeSource });
    const axeResult = await page.evaluate(async () => await window.axe.run(document));
    assert.deepEqual(axeResult.violations.map((violation) => violation.id), []);
    assert.deepEqual(errors, []);
    await context.close();
  });

  await check('English is the default for first-time visitors at /', async () => {
    for (const locale of ['en-US', 'zh-CN', 'zh-TW', 'zh-HK', 'ja-JP']) {
      const context = await newTestContext({ locale });
      const page = await context.newPage();
      await page.goto(`${base}/`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(100);
      assert.equal(new URL(page.url()).pathname, '/', `${locale} should stay on /`);
      assert.equal(await page.locator('html').getAttribute('lang'), 'en');
      assert.equal(await page.title(), LOCALES.en.meta.title);
      await context.close();
    }
  });

  await check('language switch routes and preference persistence', async () => {
    const context = await newTestContext({ locale: 'en-US' });
    const page = await context.newPage();
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.lang-switch a[data-lang="en"]').getAttribute('aria-current'), 'page');

    await page.locator('.lang-switch a[data-lang="zh-CN"]').click();
    await page.waitForLoadState('networkidle');
    assert.equal(new URL(page.url()).pathname, '/zh-cn/');
    assert.equal(await page.locator('html').getAttribute('lang'), 'zh-CN');
    assert.equal(await page.locator('.lang-switch a[data-lang="zh-CN"]').getAttribute('aria-current'), 'page');
    assert.equal(await page.evaluate(() => localStorage.getItem('btwidea-language')), 'zh-CN');

    await page.locator('.lang-switch a[data-lang="zh-TW"]').click();
    await page.waitForLoadState('networkidle');
    assert.equal(new URL(page.url()).pathname, '/zh-tw/');
    assert.equal(await page.locator('html').getAttribute('lang'), 'zh-Hant-TW');
    assert.equal(await page.evaluate(() => localStorage.getItem('btwidea-language')), 'zh-TW');

    await page.locator('.lang-switch a[data-lang="en"]').click();
    await page.waitForLoadState('networkidle');
    assert.equal(new URL(page.url()).pathname, '/');
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    assert.equal(await page.evaluate(() => localStorage.getItem('btwidea-language')), 'en');

    // A saved non-English choice is applied on a later unprefixed visit.
    await page.locator('.lang-switch a[data-lang="zh-TW"]').click();
    await page.waitForLoadState('networkidle');
    await page.goto(`${base}/?source=test#projects`, { waitUntil: 'networkidle' });
    assert.equal(page.url(), `${base}/zh-tw/?source=test#projects`);

    // The explicit English choice keeps the default route unprefixed on reload.
    await page.locator('.lang-switch a[data-lang="en"]').click();
    await page.waitForLoadState('networkidle');
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    assert.equal(new URL(page.url()).pathname, '/');
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');

    // A saved preference must not override an explicitly prefixed URL.
    await page.evaluate(() => localStorage.setItem('btwidea-language', 'zh-TW'));
    await page.goto(`${base}/zh-cn/`, { waitUntil: 'networkidle' });
    assert.equal(new URL(page.url()).pathname, '/zh-cn/');

    const oldRoute = await fetch(`${base}/en/`);
    assert.equal(oldRoute.status, 404, 'the old /en/ route should not be published');
    await context.close();
  });

  await check('visual viewports produce screenshots', async () => {
    // Screenshots are intentionally kept in the ignored .tmp/ folder for local review.
    const { mkdir } = await import('node:fs/promises');
    await mkdir(join(root, '.tmp'), { recursive: true });
    for (const target of pages) {
      const context = await newTestContext({
        viewport: { width: 1440, height: 1000 },
        locale: target.locale,
      });
      const page = await context.newPage();
      await page.goto(`${base}${target.path}`, { waitUntil: 'networkidle' });
      await waitForPage(page);
      await page.screenshot({ path: join(root, `.tmp/final-${target.code}-desktop.png`), fullPage: false });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(150);
      await page.screenshot({ path: join(root, `.tmp/final-${target.code}-mobile.png`), fullPage: false });
      await context.close();
    }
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
