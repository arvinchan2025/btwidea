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

const pvuvAnalyticsTag = `<script defer src="https://www.pvuv.ai/f.js"
        data-site="K7Ev7rzC"
        data-api="https://in.pvuv.ai"></script>`;

const iconArrow = `
  <svg class="icon icon-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M4.25 11.75 11.75 4.25M5.5 4.25h6.25V10.5" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

const iconSpark = `
  <svg class="icon icon-spark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 0c.77 6.77 4.46 10.46 12 12-7.54 1.54-11.23 5.23-12 12-.77-6.77-4.46-10.46-12-12C7.54 10.46 11.23 6.77 12 0Z" fill="currentColor"/>
  </svg>`;

const iconLeaf = `
  <svg class="icon icon-leaf" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M5 19C4.7 10.4 9.5 5.2 19.5 4c.4 9.2-4.4 14.4-14.5 15Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M5 19c2.8-5 6.4-8.2 11-10.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`;

const brandMark = `
  <svg class="brand-mark-svg" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <path d="M16 24.5v-9.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M15.8 17.2C10.4 17.4 7 14.2 6.3 8.6c5.6-.1 9.2 3.1 9.5 8.6Z" fill="currentColor"/>
    <path d="M16.1 14.4c4.3 0 6.9-2.7 7.5-7.2-4.4.1-7.1 2.6-7.5 7.2Z" fill="currentColor" opacity=".72"/>
    <path d="M10.5 25h11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </svg>`;

const sideBranch = `
  <svg class="art-branch" viewBox="0 0 220 320" aria-hidden="true" focusable="false">
    <path d="M195 310C138 250 137 175 198 78" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
    <g fill="currentColor">
      <path d="M180 276c-20-1-32-10-36-27 18 0 31 8 36 27Z" opacity=".8"/>
      <path d="M160 244c3-18 14-28 32-30-3 17-14 28-32 30Z"/>
      <path d="M171 219c-18-4-28-14-29-30 16 3 26 13 29 30Z" opacity=".65"/>
      <path d="M157 190c2-17 12-27 29-29-2 16-12 26-29 29Z"/>
      <path d="M171 162c-15-5-23-16-22-30 14 4 22 14 22 30Z" opacity=".55"/>
      <path d="M166 135c4-15 14-23 29-24-4 14-14 22-29 24Z"/>
      <path d="M181 108c-12-6-18-16-15-28 12 5 17 15 15 28Z" opacity=".5"/>
    </g>
  </svg>`;

const jarArt = `
  <svg class="grow-art-svg" viewBox="0 0 190 220" aria-hidden="true" focusable="false">
    <circle cx="95" cy="102" r="78" fill="#f7e7cc" opacity=".7"/>
    <ellipse cx="95" cy="201" rx="51" ry="8" fill="#304b3b" opacity=".12"/>
    <rect x="64" y="55" width="62" height="18" rx="8" fill="#31503f"/>
    <path d="M68 80h54v63c0 20-11 33-27 33S68 163 68 143V80Z" fill="#fbf6ea" stroke="#31503f" stroke-width="1.8"/>
    <path d="M75 95h40" fill="none" stroke="#31503f" stroke-opacity=".2" stroke-width="1"/>
    <path d="m109 118 20-8 7 16-20 8z" fill="#c27551"/>
    <path d="m113 121 12-5" fill="none" stroke="#f8eedb" stroke-width="1.2"/>
    <g fill="#d4a85c">
      <path d="M88 103c.8 4.4 2.9 6.5 7.3 7.3-4.4.8-6.5 2.9-7.3 7.3-.8-4.4-2.9-6.5-7.3-7.3 4.4-.8 6.5-2.9 7.3-7.3Z"/>
      <path d="M82 139c.5 2.8 1.9 4.2 4.7 4.7-2.8.5-4.2 1.9-4.7 4.7-.5-2.8-1.9-4.2-4.7-4.7 2.8-.5 4.2-1.9 4.7-4.7Z" opacity=".7"/>
      <circle cx="103" cy="143" r="2.5" opacity=".65"/>
    </g>
    <g fill="none" stroke="#b46345" stroke-width="1.2" stroke-linecap="round">
      <path d="M81 151c4-3 9-3 13 0M94 160h15"/>
      <path d="M167 84c3 1.6 4.7 4 5 7.4M51 120c-2.4 1-3.8 2.8-4 5.5"/>
    </g>
    <circle cx="148" cy="54" r="3" fill="#c27551" opacity=".65"/>
    <circle cx="48" cy="77" r="2" fill="#31503f" opacity=".35"/>
    <path d="M154 159c.6 3 2.1 4.5 5.1 5.1-3 .6-4.5 2.1-5.1 5.1-.6-3-2.1-4.5-5.1-5.1 3-.6 4.5-2.1 5.1-5.1Z" fill="#d4a85c" opacity=".8"/>
  </svg>`;

const sproutArt = `
  <svg class="grow-art-svg" viewBox="0 0 190 220" aria-hidden="true" focusable="false">
    <circle cx="95" cy="105" r="78" fill="#d9e2d2" opacity=".8"/>
    <ellipse cx="94" cy="201" rx="44" ry="7" fill="#304b3b" opacity=".12"/>
    <path d="M94 152V92" fill="none" stroke="#31503f" stroke-width="1.9" stroke-linecap="round"/>
    <path d="M94 119C72 119 58 106 54 83c23 .4 38 13 40 36Z" fill="#31503f"/>
    <path d="M95 102c4-21 19-33 41-34-2 22-16 35-41 34Z" fill="#b86546"/>
    <path d="M92 118c-9-11-20-17-31-18M97 101c10-9 20-13 31-14" fill="none" stroke="#f5edde" stroke-width="1.15" stroke-linecap="round" opacity=".62"/>
    <path d="M73 154h42l-5 37c-.7 6-5.6 10-11.6 10H89.6c-6 0-10.9-4-11.6-10l-5-37Z" fill="#fbf6ea" stroke="#31503f" stroke-width="1.7"/>
    <path d="M69 149h50v12H69z" fill="#31503f" rx="4"/>
    <g fill="none" stroke="#31503f" stroke-width="1.1" stroke-linecap="round" opacity=".34">
      <circle cx="94" cy="98" r="56" stroke-dasharray="1.5 7"/>
      <path d="M145 62c3 1.5 4.6 3.9 4.9 7.2M45 137c-2.3 1-3.6 2.8-3.9 5.3"/>
    </g>
    <path d="M139 153c.6 3 2.1 4.5 5.1 5.1-3 .6-4.5 2.1-5.1 5.1-.6-3-2.1-4.5-5.1-5.1 3-.6 4.5-2.1 5.1-5.1Z" fill="#b86546" opacity=".7"/>
    <circle cx="44" cy="63" r="2.6" fill="#31503f" opacity=".28"/>
  </svg>`;

function languageSwitch(locale) {
  return `
    <nav class="lang-switch" aria-label="${esc(locale.ui.languageLabel)}">
      ${LOCALE_ORDER.map((code) => {
        const item = LOCALES[code];
        const current = code === locale.code;
        const hreflang = code === 'zh-TW' ? 'zh-Hant' : code;
        return `<a href="${hrefFor(item.path)}" hreflang="${hreflang}" lang="${item.htmlLang}" data-lang="${code}" aria-label="${esc(item.shortLabel)} · ${esc(item.label)}"${
          current ? ' aria-current="page"' : ''
        }>${esc(item.shortLabel)}</a>`;
      }).join('')}
    </nav>`;
}

function header(locale) {
  return `
    <header class="site-header" data-header>
      <div class="container header-inner">
        <a class="brand" href="${hrefFor(locale.path)}" aria-label="${esc(locale.ui.homeLabel)}">
          <span class="brand-mark">${brandMark}</span>
          <span class="brand-name">btwidea</span>
        </a>

        <nav class="site-nav" aria-label="${esc(locale.ui.primaryNavLabel)}">
          <a href="#projects">${esc(locale.ui.projectsNav)}</a>
          <a href="#guide">${esc(locale.ui.guideNav)}</a>
        </nav>

        <div class="header-tools">
          ${languageSwitch(locale)}
          <a class="header-cta" href="${hrefFor(SITE.pineWhisperUrl)}" target="_blank" rel="noopener noreferrer">
            <span>PineWhisper</span>
            ${iconArrow}
            <span class="sr-only">${esc(locale.ui.newTab)}</span>
          </a>
        </div>
      </div>
    </header>`;
}

function heroArt(locale) {
  const art = locale.hero.art;
  return `
    <div class="hero-art" aria-hidden="true">
      <div class="art-arch">
        <span class="art-glow"></span>
        <span class="art-sun"></span>
        <span class="art-orbit art-orbit--one"></span>
        <span class="art-orbit art-orbit--two"></span>
        ${sideBranch}
        <span class="art-side-note">${esc(art.sideNote)}</span>
      </div>

      <div class="idea-card">
        <span class="paper-tape"></span>
        <div class="idea-head">
          <span>${esc(art.headLabel)}</span>
          <span>${esc(art.volume)}</span>
        </div>
        <p class="idea-title">${esc(art.title[0])}<br><span>${esc(art.title[1])}</span></p>
        <p class="idea-subtitle">${esc(art.subtitle)}</p>
        <ol class="idea-list">
          ${art.items
            .map(
              (item) => `
            <li class="idea-row idea-row--${item.status}">
              <span class="idea-number">${esc(item.number)}</span>
              <span class="idea-copy">
                <strong>${esc(item.name)}</strong>
                <small>${esc(item.description)}</small>
              </span>
              <span class="idea-state idea-state--${item.status}">
                <i aria-hidden="true"></i>${esc(item.state)}
              </span>
            </li>`,
            )
            .join('')}
        </ol>
        <div class="idea-foot">
          <span>btwidea.com</span>
          <span class="idea-foot-aside">${esc(art.foot)} ${iconLeaf}</span>
        </div>
      </div>

      <div class="idea-stamp">
        <span>SMALL</span>
        ${iconSpark}
        <span>IDEAS</span>
        <small>INSIDE</small>
      </div>
    </div>`;
}

function hero(locale) {
  const h = locale.hero;
  return `
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="hero-kicker">
            <span class="kicker-spark">${iconSpark}</span>
            <span>${esc(h.kicker)}</span>
          </p>
          <h1 class="hero-title" id="hero-title">
            <span class="hero-title-line">${esc(h.title[0])}</span>
            <span class="hero-title-line hero-title-accent">${esc(h.title[1])}</span>
          </h1>
          <p class="hero-lede">${esc(h.lede)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${hrefFor(SITE.pineWhisperUrl)}" target="_blank" rel="noopener noreferrer">
              <span>${esc(h.primaryCta)}</span>
              <span class="btn-icon">${iconArrow}</span>
              <span class="sr-only">${esc(locale.ui.newTab)}</span>
            </a>
            <a class="btn btn-quiet" href="#projects">
              <span>${esc(h.secondaryCta)}</span>
              ${iconArrow}
            </a>
          </div>
          <p class="hero-micro">
            ${h.micro.map((item) => `<span>${esc(item)}</span>`).join('')}
          </p>
        </div>
        ${heroArt(locale)}
      </div>
    </section>`;
}

function principles(locale) {
  return `
    <section class="principles-wrap" aria-label="${esc(locale.ui.valuesLabel)}">
      <div class="container">
        <div class="principles">
          ${locale.principles
            .map(
              (item) => `
            <div class="principle">
              <span class="principle-number">${esc(item.number)}</span>
              <div>
                <p class="principle-title">${esc(item.title)}</p>
                <p class="principle-description">${esc(item.description)}</p>
              </div>
            </div>`,
            )
            .join('')}
        </div>
      </div>
    </section>`;
}

function projectCard(locale, card) {
  const art = card.art === 'jar' ? jarArt : sproutArt;
  return `
    <article class="grow-card grow-card--${esc(card.art)}">
      <div class="grow-card-top">
        <span class="grow-card-number">${esc(card.number)}</span>
        <span class="grow-card-eyebrow">${esc(card.eyebrow)}</span>
      </div>
      <div class="grow-card-main">
        <h3>${esc(card.title)}</h3>
        <div class="grow-card-lower">
          <p>${esc(card.description)}</p>
          <div class="grow-card-art">${art}</div>
        </div>
      </div>
      <div class="grow-card-foot">
        <span class="grow-card-state grow-card-state--${esc(card.status)}">
          <i aria-hidden="true"></i>${esc(card.state)}
        </span>
        ${
          card.action
            ? `<a class="text-link" href="${hrefFor(card.action.href)}"${
                card.action.external ? ' target="_blank" rel="noopener noreferrer"' : ''
              }>${esc(card.action.label)}${iconArrow}${
                card.action.external ? `<span class="sr-only"> ${esc(locale.ui.newTab)}</span>` : ''
              }</a>`
            : `<span class="grow-card-mark" aria-hidden="true">${iconSpark}</span>`
        }
      </div>
    </article>`;
}

function projects(locale) {
  const p = locale.projects;
  const f = p.featured;
  return `
    <section class="section projects" id="projects" aria-labelledby="projects-title">
      <div class="container">
        <header class="section-head">
          <div>
            <p class="eyebrow">${esc(p.eyebrow)}</p>
            <h2 class="section-title" id="projects-title">
              <span>${esc(p.title[0])}</span>
              <span>${esc(p.title[1])}</span>
            </h2>
          </div>
          <p class="section-note">${esc(p.note)}</p>
        </header>

        <article class="featured-card" aria-labelledby="featured-title">
          <div class="featured-copy">
            <div class="project-meta">
              <span class="project-number">${esc(f.number)}</span>
              <span class="meta-separator" aria-hidden="true"></span>
              <span>${esc(f.eyebrow)}</span>
              <span class="live-pill"><i aria-hidden="true"></i>${esc(f.live)}</span>
            </div>
            <h3 class="featured-title" id="featured-title">
              ${esc(f.name)}<span class="featured-spark" aria-hidden="true">${iconSpark}</span>
            </h3>
            <p class="featured-tagline">${esc(f.tagline)}</p>
            <p class="featured-description">${esc(f.description)}</p>

            <ul class="featured-points">
              ${f.features
                .map(
                  (item) => `
                <li>
                  <span class="point-number">${esc(item.number)}</span>
                  <div>
                    <strong>${esc(item.title)}</strong>
                    <span>${esc(item.description)}</span>
                  </div>
                </li>`,
                )
                .join('')}
            </ul>

            <div class="featured-actions">
              <a class="btn btn-cream" href="${hrefFor(SITE.pineWhisperUrl)}" target="_blank" rel="noopener noreferrer">
                <span>${esc(f.cta)}</span>
                <span class="btn-icon">${iconArrow}</span>
                <span class="sr-only">${esc(f.newTab)}</span>
              </a>
              <span class="featured-micro">${esc(f.micro)}</span>
            </div>
          </div>

          <div class="featured-visual">
            <span class="visual-orbit" aria-hidden="true"></span>
            <span class="visual-spark visual-spark--one" aria-hidden="true">${iconSpark}</span>
            <span class="visual-spark visual-spark--two" aria-hidden="true">${iconSpark}</span>
            <figure class="featured-figure">
              <div class="featured-image-wrap">
                <img
                  src="${hrefFor(SITE.previewImage)}"
                  width="${SITE.previewImageWidth}"
                  height="${SITE.previewImageHeight}"
                  alt="${esc(f.imageAlt)}"
                  fetchpriority="low"
                  decoding="async"
                >
                <div class="seal-ticket">
                  <span>${esc(f.sealLabel)}</span>
                  <strong>25 · 12 · 2026</strong>
                </div>
              </div>
              <figcaption>${esc(f.imageCaption)}</figcaption>
            </figure>
          </div>
        </article>

        <!-- Add future PoCs to locale.projects.cards in scripts/content.mjs. -->
        <div class="project-grid">
          ${p.cards.map((card) => projectCard(locale, card)).join('')}
        </div>
      </div>
    </section>`;
}

function guide(locale) {
  const g = locale.guide;
  return `
    <section class="section guide" id="guide" aria-labelledby="guide-title">
      <div class="container guide-grid">
        <div class="guide-intro">
          <p class="eyebrow">${esc(g.eyebrow)}</p>
          <h2 class="section-title" id="guide-title">
            <span>${esc(g.title[0])}</span>
            <span>${esc(g.title[1])}</span>
          </h2>
          <p class="guide-description">${esc(g.description)}</p>
          <p class="guide-contact">
            ${esc(g.contactLead)}
            <a href="mailto:${SITE.email}">${esc(g.contactCta)} ${iconArrow}</a>
          </p>
        </div>

        <div class="faq-list">
          ${g.faqs
            .map(
              (item, index) => `
            <details class="faq-item"${index === 0 ? ' open' : ''}>
              <summary>
                <span class="faq-number">${String(index + 1).padStart(2, '0')}</span>
                <span class="faq-question">${esc(item.question)}</span>
                <span class="faq-toggle" aria-hidden="true"></span>
              </summary>
              <div class="faq-answer">
                <p>${esc(item.answer)}</p>
              </div>
            </details>`,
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
          <a class="brand" href="${hrefFor(locale.path)}" aria-label="${esc(locale.ui.homeLabel)}">
            <span class="brand-mark">${brandMark}</span>
            <span class="brand-name">btwidea</span>
          </a>
          <p>${esc(f.tagline)}</p>
        </div>

        <div class="footer-contact">
          <p class="footer-contact-lead">${esc(f.contactLead)}</p>
          <p class="footer-contact-text">${esc(f.contactText)}</p>
          <a class="email-link" href="mailto:${SITE.email}">
            <span>${esc(SITE.email)}</span>${iconArrow}
          </a>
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
        <span class="footer-note">${esc(f.note)}</span>
        <a class="back-top" href="#top">${esc(f.backTop)} <span aria-hidden="true">↑</span></a>
      </div>
    </footer>`;
}

function structuredData(locale) {
  const pageUrl = `${SITE.url}${locale.path}`;
  const websiteId = `${SITE.url}/#website`;
  const webPageId = `${pageUrl}#webpage`;
  const wishJarCard = locale.projects.cards.find((card) => card.project === 'wishjar');
  const graph = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${SITE.url}/`,
      name: 'btwidea',
      alternateName: 'btwidea.com',
      description: locale.meta.description,
      inLanguage: ['en', 'zh-CN', 'zh-Hant'],
    },
    {
      '@type': 'WebPage',
      '@id': webPageId,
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
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          item: {
            '@type': 'WebApplication',
            name: 'PineWhisper',
            url: SITE.pineWhisperUrl,
            description: locale.projects.featured.description,
            applicationCategory: 'EntertainmentApplication',
            operatingSystem: 'Any',
            browserRequirements: 'Requires JavaScript.',
            inLanguage: ['en', 'zh-CN', 'zh-Hant'],
            image: `${SITE.url}${SITE.previewImage}`,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
            isPartOf: { '@id': websiteId },
          },
        },
        {
          '@type': 'ListItem',
          position: 2,
          item: {
            '@type': 'WebApplication',
            name: SITE.wishJarName,
            url: SITE.wishJarUrl,
            description: wishJarCard?.description,
            applicationCategory: 'LifestyleApplication',
            operatingSystem: 'Any',
            browserRequirements: 'Requires JavaScript.',
            inLanguage: ['en', 'es', 'zh-CN', 'zh-Hant'],
            image: 'https://wishjar.btwidea.com/og-wishjar.png',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
            isPartOf: { '@id': websiteId },
          },
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      name: locale.faqPageName,
      inLanguage: locale.htmlLang,
      mainEntity: locale.guide.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ];

  return `<script type="application/ld+json">${jsonForHtml({
    '@context': 'https://schema.org',
    '@graph': graph,
  })}</script>`;
}

function head(locale, cssVersion, jsVersion) {
  const pageUrl = `${SITE.url}${locale.path}`;
  const alternates = LOCALE_ORDER.map((code) => {
    const item = LOCALES[code];
    const hreflang = code === 'zh-TW' ? 'zh-Hant' : code;
    return `<link rel="alternate" hreflang="${hreflang}" href="${SITE.url}${item.path}">`;
  }).join('\n    ');
  const ogAlternates = LOCALE_ORDER.filter((code) => code !== locale.code)
    .map((code) => `<meta property="og:locale:alternate" content="${LOCALES[code].ogLocale}">`)
    .join('\n    ');

  const preferenceRoutes = Object.fromEntries(
    LOCALE_ORDER.filter((code) => code !== 'en').map((code) => [code, LOCALES[code].path]),
  );

  const preferenceRedirect =
    locale.code === 'en'
      ? `<script>
      (function () {
        try {
          var routes = ${jsonForHtml(preferenceRoutes)};
          var path = location.pathname;
          var preference = localStorage.getItem('btwidea-language');
          if ((path === '/' || path === '/index.html') && routes[preference]) {
            location.replace(routes[preference] + location.search + location.hash);
          }
        } catch (error) {}
      })();
    </script>`
      : '';

  const fontPreloads =
    locale.code === 'en'
      ? `<link rel="preload" href="/assets/fonts/fraunces-roman.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/fonts/fraunces-italic.woff2" as="font" type="font/woff2" crossorigin>`
      : `<link rel="preload" href="/assets/fonts/fraunces-roman.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/fonts/noto-serif-sc.woff2" as="font" type="font/woff2" crossorigin>`;

  return `
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    ${preferenceRedirect}
    <title>${esc(locale.meta.title)}</title>
    <meta name="description" content="${esc(locale.meta.description)}">
    <meta name="keywords" content="${esc(locale.meta.keywords)}">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta name="application-name" content="btwidea">
    <meta name="apple-mobile-web-app-title" content="btwidea">
    <meta name="theme-color" content="#f3ede1">
    <meta name="color-scheme" content="light">

    <link rel="canonical" href="${pageUrl}">
    ${alternates}
    <link rel="alternate" hreflang="x-default" href="${SITE.url}/">

    <meta property="og:type" content="website">
    <meta property="og:site_name" content="btwidea">
    <meta property="og:locale" content="${locale.ogLocale}">
    ${ogAlternates}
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

    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
    <link rel="manifest" href="/site.webmanifest">

    ${fontPreloads}
    <link rel="stylesheet" href="/assets/site.css?v=${cssVersion}">
    ${pvuvAnalyticsTag}
    ${structuredData(locale)}`;
}

export function renderPage(locale, cssVersion, jsVersion) {
  return `<!doctype html>
<html lang="${locale.htmlLang}">
<head>${head(locale, cssVersion, jsVersion)}
</head>
<body id="top">
  <a class="skip-link" href="#main">${esc(locale.ui.skip)}</a>
  ${header(locale)}
  <main id="main" tabindex="-1">
    ${hero(locale)}
    ${principles(locale)}
    ${projects(locale)}
    ${guide(locale)}
  </main>
  ${footer(locale)}
  <script src="/assets/site.js?v=${jsVersion}" defer></script>
</body>
</html>
`;
}


function legalLanguageSwitch(locale, kind) {
  return `
    <nav class="lang-switch" aria-label="${esc(locale.ui.languageLabel)}">
      ${LOCALE_ORDER.map((code) => {
        const item = LOCALES[code];
        const current = code === locale.code;
        const hreflang = code === 'zh-TW' ? 'zh-Hant' : code;
        return `<a href="${hrefFor(legalPath(item, kind))}" hreflang="${hreflang}" lang="${item.htmlLang}" data-lang="${code}" aria-label="${esc(item.shortLabel)} · ${esc(item.label)}"${
          current ? ' aria-current="page"' : ''
        }>${esc(item.shortLabel)}</a>`;
      }).join('')}
    </nav>`;
}

function legalHead(locale, kind, page, cssVersion) {
  const pageUrl = `${SITE.url}${legalPath(locale, kind)}`;
  const alternates = LOCALE_ORDER.map((code) => {
    const item = LOCALES[code];
    const hreflang = code === 'zh-TW' ? 'zh-Hant' : code;
    return `<link rel="alternate" hreflang="${hreflang}" href="${SITE.url}${legalPath(item, kind)}">`;
  }).join('\n    ');
  const ogAlternates = LOCALE_ORDER.filter((code) => code !== locale.code)
    .map((code) => `<meta property="og:locale:alternate" content="${LOCALES[code].ogLocale}">`)
    .join('\n    ');
  const fontPreloads =
    locale.code === 'en'
      ? `<link rel="preload" href="/assets/fonts/fraunces-roman.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/fonts/fraunces-italic.woff2" as="font" type="font/woff2" crossorigin>`
      : `<link rel="preload" href="/assets/fonts/fraunces-roman.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/fonts/noto-serif-sc.woff2" as="font" type="font/woff2" crossorigin>`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.metaTitle,
    url: pageUrl,
    description: page.metaDescription,
    inLanguage: locale.htmlLang,
    dateModified: '2026-12-05',
    isPartOf: { '@id': `${SITE.url}/#website` },
  };

  return `
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <title>${esc(page.metaTitle)}</title>
    <meta name="description" content="${esc(page.metaDescription)}">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta name="application-name" content="btwidea">
    <meta name="apple-mobile-web-app-title" content="btwidea">
    <meta name="theme-color" content="#f3ede1">
    <meta name="color-scheme" content="light">

    <link rel="canonical" href="${pageUrl}">
    ${alternates}
    <link rel="alternate" hreflang="x-default" href="${SITE.url}${legalPath(LOCALES.en, kind)}">

    <meta property="og:type" content="website">
    <meta property="og:site_name" content="btwidea">
    <meta property="og:locale" content="${locale.ogLocale}">
    ${ogAlternates}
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

    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
    <link rel="manifest" href="/site.webmanifest">

    ${fontPreloads}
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
          ${
            section.bullets?.length
              ? `<ul>${section.bullets.map((bullet) => `<li>${esc(bullet)}</li>`).join('')}</ul>`
              : ''
          }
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
  <header class="site-header" data-header>
    <div class="container header-inner">
      <a class="brand" href="${hrefFor(locale.path)}" aria-label="${esc(locale.ui.homeLabel)}">
        <span class="brand-mark">${brandMark}</span>
        <span class="brand-name">btwidea</span>
      </a>
      <div class="header-tools">
        ${legalLanguageSwitch(locale, kind)}
        <a class="header-cta" href="${hrefFor(locale.path)}">
          <span>${esc(page.backHome)}</span>
          ${iconArrow}
        </a>
      </div>
    </div>
  </header>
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
        <a class="email-link" href="mailto:${SITE.email}">
          <span>${esc(SITE.email)}</span>${iconArrow}
        </a>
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
  <title>404 — nothing has sprouted here yet · btwidea</title>
  <meta name="robots" content="noindex, follow">
  <meta name="theme-color" content="#f3ede1">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/site.css?v=${cssVersion}">
  ${pvuvAnalyticsTag}
</head>
<body id="top" class="not-found-page">
  <main class="not-found" tabindex="-1">
    <a class="brand" href="/" aria-label="btwidea home">
      <span class="brand-mark">${brandMark}</span>
      <span class="brand-name">btwidea</span>
    </a>
    <p class="eyebrow">404 / NOT FOUND</p>
    <h1>Nothing has<br><em>sprouted here.</em></h1>
    <p>这条小路还没有长出东西。也许它还在土里，也许只是走错了方向。</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="/"><span>回到首页</span><span class="btn-icon">${iconArrow}</span></a>
      <a class="btn btn-quiet" href="${SITE.pineWhisperUrl}">去 PineWhisper ${iconArrow}</a>
    </div>
  </main>
</body>
</html>
`;
}
