import { LOCALES, LOCALE_ORDER, SITE } from './content.mjs';

const esc = (value = '') =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const jsonForHtml = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');
const hrefFor = (url) => esc(url);
const legalPath = (locale, kind) => `${locale.path}${kind}/`;
const PUBLIC_LOCALE_ORDER = LOCALE_ORDER.filter((code) => LOCALES[code].isPublic);
const UPDATED_DATE_ISO = '2026-12-20';

const pvuvAnalyticsTag = `<script defer src="https://www.pvuv.ai/f.js"
        data-site="K7Ev7rzC"
        data-api="https://in.pvuv.ai"></script>`;

const iconArrow = `
  <svg class="icon icon-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M4.25 11.75 11.75 4.25M5.5 4.25h6.25V10.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

const iconPlay = `
  <svg class="icon icon-play" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M4.5 3.25v9.5L12.75 8 4.5 3.25Z" fill="currentColor"/>
  </svg>`;

const iconMail = `
  <svg class="icon icon-mail" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <rect x="2" y="3.5" width="12" height="9" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/>
    <path d="m2.5 4.5 5.5 4 5.5-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

const brandLockup = (variant = 'header') => {
  const src = variant === 'footer' ? SITE.iconLight : SITE.iconDark;
  return `<img class="brand-icon" src="${src}" width="28" height="28" alt="" aria-hidden="true">
          <span class="brand-name">BTWIdea</span>`;
};

function faviconLinks() {
  return `<link rel="icon" href="${SITE.iconDark}" type="image/svg+xml">
    <link rel="icon" href="${SITE.iconLight}" type="image/svg+xml" media="(prefers-color-scheme: dark)">
    <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
    <link rel="manifest" href="/site.webmanifest">`;
}

function header(locale, isLegal = false) {
  const ui = locale.ui;
  return `
    <header class="site-header" data-header>
      <div class="container header-inner">
        <a class="brand" href="${hrefFor(locale.path)}" aria-label="${esc(ui.homeLabel)}">
          ${brandLockup('header')}
        </a>

        ${
          isLegal
            ? ''
            : `<nav class="site-nav" aria-label="${esc(ui.primaryNavLabel)}">
          <a href="#products">${esc(ui.productsNav)}</a>
          <a href="#principles">${esc(ui.principlesNav)}</a>
          <a href="#experiments">${esc(ui.experimentsNav)}</a>
        </nav>`
        }

        <div class="header-tools">
          ${
            isLegal
              ? `<a class="header-cta header-cta--subtle" href="${hrefFor(locale.path)}">
            <span>${esc(ui.homeLabel)}</span>
            ${iconArrow}
          </a>`
              : `<a class="header-cta" href="mailto:${SITE.email}">
            ${iconMail}
            <span>${esc(ui.headerCta)}</span>
          </a>`
          }
        </div>
      </div>
    </header>`;
}

function heroCard(locale) {
  const card = locale.hero.card;
  const f = locale.products.featured;
  const items = locale.products.items || [];
  const rows = [
    {
      label: f.category,
      title: f.name,
      detail: f.host,
      href: f.href,
      external: true,
      state: 'Live',
      tone: 'live',
    },
    ...items.map((item) => ({
      label: item.category,
      title: item.name,
      detail: item.host,
      href: item.href,
      external: Boolean(item.external),
      state: 'Live',
      tone: 'live',
    })),
    {
      label: card.archiveLabel,
      title: card.archiveTitle,
      detail: card.archiveDetail,
      href: '#experiments',
      external: false,
      state: card.archiveState,
      tone: 'muted',
    },
  ];

  return `
    <aside class="studio-card" aria-label="${esc(card.header)}">
      <div class="studio-card-head">
        <span class="mono-label">${esc(card.header)}</span>
        <span class="status-pill status-pill--live"><i aria-hidden="true"></i>${esc(card.badge)}</span>
      </div>
      <ul class="studio-list">
        ${rows
          .map(
            (row) => `
          <li>
            <a class="studio-row" href="${hrefFor(row.href)}"${
              row.external ? ' target="_blank" rel="noopener noreferrer"' : ''
            }>
              <span class="studio-row-copy">
                <span class="studio-row-label">${esc(row.label)}</span>
                <strong>${esc(row.title)}</strong>
                <small>${esc(row.detail)}</small>
              </span>
              <span class="studio-row-meta studio-row-meta--${esc(row.tone)}">
                <span>${esc(row.state)}</span>
                ${iconArrow}
              </span>
            </a>
          </li>`,
          )
          .join('')}
      </ul>
      <div class="studio-card-foot">
        <span class="mono-label">${esc(card.footer)}</span>
        <span class="studio-dot-line" aria-hidden="true"></span>
      </div>
    </aside>`;
}

function hero(locale) {
  const h = locale.hero;
  return `
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="hero-kicker">
            <span class="kicker-dot" aria-hidden="true"></span>
            <span>${esc(h.kicker)}</span>
          </p>
          <h1 class="hero-title" id="hero-title">
            ${esc(h.title)}<span class="accent-dot" aria-hidden="true">${esc(h.titlePeriod)}</span>
          </h1>
          <p class="hero-lede">${esc(h.lede)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#products">
              <span>${esc(h.primaryCta)}</span>
              ${iconArrow}
            </a>
            <a class="btn btn-secondary" href="mailto:${SITE.email}">
              ${iconMail}
              <span>${esc(h.secondaryCta)}</span>
            </a>
          </div>
          <ul class="hero-micro" aria-label="Studio focus">
            ${h.micro.map((item) => `<li>${esc(item)}</li>`).join('')}
          </ul>
        </div>
        ${heroCard(locale)}
      </div>
    </section>`;
}

function utilityCard(locale, item, isSingle) {
  const extAttrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';
  const srNote = item.external ? `<span class="sr-only"> (${esc(locale.ui.newTab)})</span>` : '';
  return `
        <article class="utility-card${isSingle ? ' utility-card--wide' : ''}">
          <div class="utility-copy">
            <div class="product-meta">
              <span class="mono-label">${esc(item.category)}</span>
              <span class="meta-dot" aria-hidden="true"></span>
              <span class="status-pill status-pill--live"><i aria-hidden="true"></i>${esc(item.state)}</span>
            </div>
            <h3 class="utility-title">${esc(item.name)}</h3>
            <p class="utility-description">${esc(item.description)}</p>
            ${
              item.tags?.length
                ? `<ul class="utility-tags" aria-label="${esc(item.name)} highlights">${item.tags
                    .map((tag) => `<li>${esc(tag)}</li>`)
                    .join('')}</ul>`
                : ''
            }
          </div>
          <div class="utility-action">
            <span class="utility-host">${esc(item.host)}</span>
            <a class="btn btn-secondary" href="${hrefFor(item.href)}"${extAttrs}>
              <span>${esc(item.ctaLabel)}</span>
              ${iconArrow}
              ${srNote}
            </a>
          </div>
        </article>`;
}

function productsSection(locale) {
  const p = locale.products;
  const f = p.featured;
  const items = p.items || [];
  const isSingle = items.length === 1;
  return `
    <section class="section products" id="products" aria-labelledby="products-title">
      <div class="container">
        <header class="section-head">
          <div>
            <p class="eyebrow">${esc(p.eyebrow)}</p>
            <h2 class="section-title" id="products-title">${esc(p.title)}</h2>
          </div>
          <p class="section-note">${esc(p.note)}</p>
        </header>

        <article class="product-card" aria-labelledby="featured-product-title">
          <div class="product-copy">
            <div class="product-meta">
              <span class="mono-label">${esc(f.category)}</span>
              <span class="meta-dot" aria-hidden="true"></span>
              <span class="status-pill status-pill--live"><i aria-hidden="true"></i>${esc(f.live)}</span>
            </div>

            <h3 class="product-title" id="featured-product-title">${esc(f.name)}</h3>
            <p class="product-tagline">${esc(f.tagline)}</p>
            <p class="product-description">${esc(f.description)}</p>

            <ul class="product-highlights">
              ${f.highlights
                .map(
                  (item) => `
              <li>
                <span class="highlight-index">${esc(item.number)}</span>
                <div>
                  <strong>${esc(item.title)}</strong>
                  <p>${esc(item.description)}</p>
                </div>
              </li>`,
                )
                .join('')}
            </ul>

            <div class="product-actions">
              <a class="btn btn-accent" href="${hrefFor(f.href)}" target="_blank" rel="noopener noreferrer">
                <span>${esc(f.primaryCta)}</span>
                ${iconArrow}
                <span class="sr-only"> (${esc(locale.ui.newTab)})</span>
              </a>
              <a class="btn btn-outline" href="${hrefFor(SITE.odooDemoUrl)}" target="_blank" rel="noopener noreferrer">
                ${iconPlay}
                <span>${esc(f.demoCta)}</span>
                <span class="sr-only"> (${esc(locale.ui.newTab)})</span>
              </a>
            </div>
          </div>

          <div class="product-visual">
            <div class="visual-bar">
              <span class="visual-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="mono-label mono-label--light">${esc(f.visualDomain)}</span>
            </div>

            <div class="visual-center">
              <img class="visual-mark" src="${SITE.iconLight}" width="56" height="56" alt="" aria-hidden="true">
              <p class="visual-wordmark">BTWIdea <span>for Odoo</span></p>
              <p class="visual-subtitle">${esc(f.visualSubtitle)}</p>
            </div>

            <a class="visual-demo-link" href="${hrefFor(SITE.odooDemoUrl)}" target="_blank" rel="noopener noreferrer">
              <span class="visual-demo-icon" aria-hidden="true">${iconPlay}</span>
              <span class="visual-demo-copy">
                <small>${esc(f.visualDemoLabel)}</small>
                <strong>${esc(f.visualDemoTitle)}</strong>
                <span>${esc(f.visualDemoMeta)}</span>
              </span>
              <span class="visual-demo-arrow" aria-hidden="true">${iconArrow}</span>
              <span class="sr-only"> (${esc(locale.ui.newTab)})</span>
            </a>
          </div>
        </article>

        ${
          items.length
            ? `<div class="utility-grid${isSingle ? ' utility-grid--single' : ''}">
          ${items.map((item) => utilityCard(locale, item, isSingle)).join('')}
        </div>`
            : ''
        }
      </div>
    </section>`;
}

function principlesSection(locale) {
  return `
    <section class="principles-section" id="principles" aria-label="${esc(locale.principles.label)}">
      <div class="container">
        <div class="principles-grid">
          ${locale.principles.items
            .map(
              (item) => `
          <div class="principle">
            <span class="principle-index">${esc(item.number)}</span>
            <h2>${esc(item.title)}</h2>
            <p>${esc(item.description)}</p>
          </div>`,
            )
            .join('')}
        </div>
      </div>
    </section>`;
}

function experimentsSection(locale) {
  const e = locale.experiments;
  return `
    <section class="section experiments" id="experiments" aria-labelledby="experiments-title">
      <div class="container">
        <div class="experiments-head">
          <div>
            <p class="eyebrow eyebrow--muted">${esc(e.eyebrow)}</p>
            <h2 class="experiments-title" id="experiments-title">${esc(e.title)}</h2>
          </div>
          <p class="experiments-note">${esc(e.note)}</p>
        </div>

        <div class="experiments-grid">
          ${e.items
            .map(
              (item) => `
          <article class="experiment-card">
            <div class="experiment-top">
              <h3>${esc(item.name)}</h3>
              <span class="experiment-kind">${esc(item.kind)}</span>
            </div>
            <p>${esc(item.description)}</p>
            <a class="experiment-link" href="${hrefFor(item.href)}" target="_blank" rel="noopener noreferrer">
              <span>${esc(item.host)}</span>
              ${iconArrow}
              <span class="sr-only"> (${esc(locale.ui.newTab)})</span>
            </a>
          </article>`,
            )
            .join('')}
        </div>
      </div>
    </section>`;
}

function footer(locale) {
  const f = locale.footer;
  const year = new Date().getFullYear();
  return `
    <footer class="site-footer">
      <div class="container footer-main">
        <div class="footer-brand">
          <a class="brand brand--light" href="${hrefFor(locale.path)}" aria-label="${esc(locale.ui.homeLabel)}">
            ${brandLockup('footer')}
          </a>
          <p>${esc(f.tagline)}</p>
        </div>

        <div class="footer-channels">
          <div class="footer-col">
            <p class="footer-col-label">${esc(f.generalTitle)}</p>
            <a class="footer-email" href="mailto:${SITE.email}">
              <span>${esc(SITE.email)}</span>
              ${iconArrow}
            </a>
            <p class="footer-col-note">${esc(f.generalText)}</p>
          </div>

          <div class="footer-col">
            <p class="footer-col-label">${esc(f.supportTitle)}</p>
            <a class="footer-email" href="mailto:${SITE.supportEmail}">
              <span>${esc(SITE.supportEmail)}</span>
              ${iconArrow}
            </a>
            <a class="footer-portal" href="${hrefFor(SITE.odooSupportUrl)}" target="_blank" rel="noopener noreferrer">
              <span>${esc(f.supportPortalLabel)}</span>
              ${iconArrow}
              <span class="sr-only"> (${esc(f.supportPortalHost)}, ${esc(locale.ui.newTab)})</span>
            </a>
          </div>
        </div>
      </div>

      <div class="container footer-bottom">
        <div class="footer-meta">
          <span data-copyright="${esc(f.copyright)}">${esc(f.copyright.replace('{year}', String(year)))}</span>
          <nav class="footer-legal" aria-label="${esc(f.legalLabel)}">
            <a href="${hrefFor(legalPath(locale, 'privacy'))}">${esc(f.privacy)}</a>
            <span aria-hidden="true">·</span>
            <a href="${hrefFor(legalPath(locale, 'terms'))}">${esc(f.terms)}</a>
          </nav>
        </div>
        <a class="back-top" href="#top">${esc(f.backTop)} <span aria-hidden="true">↑</span></a>
      </div>
    </footer>`;
}

function structuredData(locale) {
  const pageUrl = `${SITE.url}${locale.path}`;
  const orgId = `${SITE.url}/#organization`;
  const websiteId = `${SITE.url}/#website`;
  const listEntries = [
    {
      name: locale.products.featured.name,
      url: locale.products.featured.href,
      description: locale.products.featured.description,
      type: 'SoftwareApplication',
      category: locale.products.featured.schemaCategory || 'BusinessApplication',
    },
    ...(locale.products.items || []).map((item) => ({
      name: item.name,
      url: item.href.startsWith('http') ? item.href : `${SITE.url}${item.href}`,
      description: item.description,
      type: 'WebApplication',
      category: item.schemaCategory || 'UtilitiesApplication',
    })),
    ...locale.experiments.items.map((item) => ({
      name: item.name,
      url: item.href,
      description: item.description,
      type: 'WebApplication',
      category: 'LifestyleApplication',
    })),
  ];

  const graph = [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: SITE.name,
      url: `${SITE.url}/`,
      logo: `${SITE.url}${SITE.iconDark}`,
      email: SITE.email,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'general inquiries',
          email: SITE.email,
        },
        {
          '@type': 'ContactPoint',
          contactType: 'technical support',
          email: SITE.supportEmail,
          url: SITE.odooSupportUrl,
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${SITE.url}/`,
      name: SITE.name,
      alternateName: 'btwidea.com',
      description: locale.meta.description,
      inLanguage: ['en'],
      publisher: { '@id': orgId },
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: locale.meta.title,
      description: locale.meta.description,
      inLanguage: locale.htmlLang,
      isPartOf: { '@id': websiteId },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: SITE.ogImage,
        width: 1200,
        height: 630,
      },
    },
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#projects`,
      name: locale.projectsListName,
      itemListElement: listEntries.map((entry, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': entry.type,
          name: entry.name,
          url: entry.url,
          description: entry.description,
          applicationCategory: entry.category,
          operatingSystem: 'Web',
          publisher: { '@id': orgId },
        },
      })),
    },
  ];

  return `<script type="application/ld+json">${jsonForHtml({
    '@context': 'https://schema.org',
    '@graph': graph,
  })}</script>`;
}

function head(locale, cssVersion) {
  const pageUrl = `${SITE.url}${locale.path}`;
  const alternates = locale.isPublic
    ? PUBLIC_LOCALE_ORDER.map((code) => {
        const item = LOCALES[code];
        return `<link rel="alternate" hreflang="${item.htmlLang}" href="${SITE.url}${item.path}">`;
      }).join('\n    ')
    : '';
  const defaultAlternate = locale.isPublic
    ? `<link rel="alternate" hreflang="x-default" href="${SITE.url}/">`
    : '';

  return `
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <title>${esc(locale.meta.title)}</title>
    <meta name="description" content="${esc(locale.meta.description)}">
    <meta name="keywords" content="${esc(locale.meta.keywords)}">
    <meta name="robots" content="${locale.isPublic ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, follow'}">
    <meta name="application-name" content="BTWIdea">
    <meta name="apple-mobile-web-app-title" content="BTWIdea">
    <meta name="theme-color" content="#0F172A">
    <meta name="color-scheme" content="light">

    <link rel="canonical" href="${pageUrl}">
    ${alternates}
    ${defaultAlternate}

    <meta property="og:type" content="website">
    <meta property="og:site_name" content="BTWIdea">
    <meta property="og:locale" content="${locale.ogLocale}">
    <meta property="og:url" content="${pageUrl}">
    <meta property="og:title" content="${esc(locale.meta.ogTitle)}">
    <meta property="og:description" content="${esc(locale.meta.ogDescription)}">
    <meta property="og:image" content="${SITE.ogImage}">
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${esc(locale.meta.ogImageAlt)}">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(locale.meta.ogTitle)}">
    <meta name="twitter:description" content="${esc(locale.meta.ogDescription)}">
    <meta name="twitter:image" content="${SITE.ogImage}">
    <meta name="twitter:image:alt" content="${esc(locale.meta.ogImageAlt)}">

    ${faviconLinks()}
    <link rel="stylesheet" href="/assets/site.css?v=${cssVersion}">
    ${pvuvAnalyticsTag}
    ${structuredData(locale)}`;
}

export function renderPage(locale, cssVersion, jsVersion) {
  return `<!doctype html>
<html lang="${locale.htmlLang}">
<head>${head(locale, cssVersion)}
</head>
<body id="top">
  <a class="skip-link" href="#main">${esc(locale.ui.skip)}</a>
  ${header(locale)}
  <main id="main" tabindex="-1">
    ${hero(locale)}
    ${productsSection(locale)}
    ${principlesSection(locale)}
    ${experimentsSection(locale)}
  </main>
  ${footer(locale)}
  <script src="/assets/site.js?v=${jsVersion}" defer></script>
</body>
</html>
`;
}

function legalHead(locale, kind, page, cssVersion) {
  const pageUrl = `${SITE.url}${legalPath(locale, kind)}`;
  const alternates = locale.isPublic
    ? PUBLIC_LOCALE_ORDER.map((code) => {
        const item = LOCALES[code];
        return `<link rel="alternate" hreflang="${item.htmlLang}" href="${SITE.url}${legalPath(item, kind)}">`;
      }).join('\n    ')
    : '';
  const defaultAlternate = locale.isPublic
    ? `<link rel="alternate" hreflang="x-default" href="${SITE.url}${legalPath(LOCALES.en, kind)}">`
    : '';

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.metaTitle,
    url: pageUrl,
    description: page.metaDescription,
    inLanguage: locale.htmlLang,
    dateModified: UPDATED_DATE_ISO,
    isPartOf: { '@id': `${SITE.url}/#website` },
  };

  return `
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <title>${esc(page.metaTitle)}</title>
    <meta name="description" content="${esc(page.metaDescription)}">
    <meta name="robots" content="${locale.isPublic ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, follow'}">
    <meta name="application-name" content="BTWIdea">
    <meta name="apple-mobile-web-app-title" content="BTWIdea">
    <meta name="theme-color" content="#0F172A">
    <meta name="color-scheme" content="light">

    <link rel="canonical" href="${pageUrl}">
    ${alternates}
    ${defaultAlternate}

    <meta property="og:type" content="website">
    <meta property="og:site_name" content="BTWIdea">
    <meta property="og:locale" content="${locale.ogLocale}">
    <meta property="og:url" content="${pageUrl}">
    <meta property="og:title" content="${esc(page.metaTitle)}">
    <meta property="og:description" content="${esc(page.metaDescription)}">
    <meta property="og:image" content="${SITE.ogImage}">
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${esc(locale.meta.ogImageAlt)}">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(page.metaTitle)}">
    <meta name="twitter:description" content="${esc(page.metaDescription)}">
    <meta name="twitter:image" content="${SITE.ogImage}">
    <meta name="twitter:image:alt" content="${esc(locale.meta.ogImageAlt)}">

    ${faviconLinks()}
    <link rel="stylesheet" href="/assets/site.css?v=${cssVersion}">
    ${pvuvAnalyticsTag}
    <script type="application/ld+json">${jsonForHtml(schema)}</script>`;
}

export function renderLegalPage(locale, kind, page, cssVersion, jsVersion) {
  const sections = page.sections
    .map(
      (section, index) => `
      <section class="legal-section">
        <span class="legal-section-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <div class="legal-prose">
          <h2>${esc(section.title)}</h2>
          ${section.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}
        </div>
      </section>`,
    )
    .join('');

  return `<!doctype html>
<html lang="${locale.htmlLang}">
<head>${legalHead(locale, kind, page, cssVersion)}
</head>
<body id="top" class="legal-body">
  <a class="skip-link" href="#main">${esc(locale.ui.skip)}</a>
  ${header(locale, true)}
  <main id="main" tabindex="-1" class="legal-main">
    <div class="container legal-shell">
      <header class="legal-head">
        <p class="eyebrow">${esc(page.eyebrow)}</p>
        <h1 class="legal-title">${esc(page.title)}</h1>
        <p class="legal-lede">${esc(page.intro)}</p>
        <p class="legal-updated">${esc(page.updatedLabel)} · ${esc(page.updated)}</p>
      </header>

      <div class="legal-sections">
        ${sections}
      </div>

      <aside class="legal-contact">
        <p class="legal-contact-kicker">${esc(page.contactTitle)}</p>
        <p>${esc(page.contactText)}</p>
        <div class="legal-contact-links">
          <a class="text-link" href="mailto:${SITE.email}"><span>${esc(SITE.email)}</span>${iconArrow}</a>
          <a class="text-link" href="mailto:${SITE.supportEmail}"><span>${esc(SITE.supportEmail)}</span>${iconArrow}</a>
        </div>
      </aside>
    </div>
  </main>
  ${footer(locale)}
  <script src="/assets/site.js?v=${jsVersion}" defer></script>
</body>
</html>
`;
}

export function render404(cssVersion = '404') {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>404 — Page not found · BTWIdea</title>
  <meta name="robots" content="noindex, follow">
  <meta name="theme-color" content="#0F172A">
  ${faviconLinks()}
  <link rel="stylesheet" href="/assets/site.css?v=${cssVersion}">
  ${pvuvAnalyticsTag}
</head>
<body id="top" class="not-found-page">
  <main class="not-found" tabindex="-1">
    <a class="brand" href="/" aria-label="BTWIdea home">
      ${brandLockup('header')}
    </a>
    <p class="eyebrow">404 / NOT FOUND</p>
    <h1>Page not found<span class="accent-dot" aria-hidden="true">.</span></h1>
    <p class="not-found-copy">This URL does not exist on btwidea.com. Head back to the studio hub to browse live tools and addons.</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="/"><span>Back to BTWIdea</span>${iconArrow}</a>
      <a class="btn btn-secondary" href="${hrefFor(SITE.odooUrl)}" target="_blank" rel="noopener noreferrer"><span>BTWIdea for Odoo</span>${iconArrow}</a>
    </div>
  </main>
</body>
</html>
`;
}
