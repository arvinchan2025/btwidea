export const SITE = {
  url: 'https://btwidea.com',
  name: 'BTWIdea',
  email: 'hello@btwidea.com',
  supportEmail: 'support@btwidea.com',
  odooUrl: 'https://odoo.btwidea.com/',
  odooSupportUrl: 'https://odoo.btwidea.com/support/',
  odooDemoUrl: 'https://youtu.be/OTNYMogIX68',
  payoutSnapUrl: 'https://payoutsnap.com/',
  pineWhisperUrl: 'https://timecapsule.btwidea.com/',
  pineWhisperName: 'PineWhisper',
  wishJarUrl: 'https://wishjar.btwidea.com/',
  wishJarName: 'New Year Wish Jar',
  iconLight: '/assets/btwidea-icon.svg',
  iconDark: '/assets/btwidea-icon-dark.svg',
  ogImage: 'https://btwidea.com/assets/og-image.png',
};

export const LOCALE_ORDER = ['en', 'zh-CN', 'zh-TW'];

/**
 * Add future live tools here (either `/tools/<slug>/` or a dedicated subdomain/domain).
 * Only include shipped products — never add placeholder/coming-soon entries.
 */
export const LOCALES = {
  en: {
    code: 'en',
    isPublic: true,
    htmlLang: 'en',
    path: '/',
    outFile: 'index.html',
    label: 'English',
    shortLabel: 'EN',
    ogLocale: 'en_US',
    meta: {
      title: 'BTWIdea — Practical B2B Tools, Web Utilities & Commercial Odoo Addons',
      description:
        'BTWIdea is an independent software studio building practical, zero-bloat B2B tools, focused web utilities like PayoutSnap, and commercial Odoo addons.',
      ogTitle: 'BTWIdea — Practical Software, Zero Bloat',
      ogDescription:
        'Independent software studio building commercial Odoo addons, focused web utilities, and practical B2B tools.',
      ogImageAlt:
        'BTWIdea studio card: BTWIdea b. teal-dot mark on a deep navy background with the tagline Practical software, zero bloat.',
      keywords:
        'BTWIdea, btwidea.com, B2B tools, web utilities, Odoo addons, commercial Odoo modules, PayoutSnap, PineWhisper, New Year Wish Jar',
    },
    ui: {
      skip: 'Skip to main content',
      homeLabel: 'BTWIdea home',
      primaryNavLabel: 'Primary navigation',
      productsNav: 'Products',
      principlesNav: 'Principles',
      experimentsNav: 'Experiments',
      headerCta: 'Contact',
      newTab: 'opens in a new tab',
    },
    hero: {
      kicker: 'BTWIdea Studio',
      title: 'Practical software, zero bloat',
      titlePeriod: '.',
      lede:
        'An independent software studio building focused B2B tools, practical web utilities, and commercial Odoo addons — designed to stay fast, clear, and easy to use.',
      primaryCta: 'Explore products',
      secondaryCta: 'hello@btwidea.com',
      micro: ['Commercial Odoo addons', 'Focused web utilities', 'Built to stay lean'],
      card: {
        header: 'LIVE INDEX',
        badge: 'ACTIVE',
        archiveLabel: 'EXPERIMENTS',
        archiveTitle: 'Earlier web experiments',
        archiveDetail: 'PineWhisper · Wish Jar',
        archiveState: 'Archive',
        footer: 'btwidea.com',
      },
    },
    products: {
      eyebrow: 'PRODUCTS',
      title: 'Focused tools, shipped live.',
      note:
        'Each product solves one clear job — hosted on its own domain, a subdomain, or under btwidea.com/tools/ with straightforward boundaries.',
      featured: {
        category: 'ODOO ADDONS',
        live: 'LIVE',
        name: 'BTWIdea for Odoo',
        host: 'odoo.btwidea.com',
        href: SITE.odooUrl,
        tagline: 'Commercial Odoo addons without the clutter.',
        description:
          'Purpose-built addons designed for teams running Odoo in production. Every module aims for clean installation, predictable behavior, and practical documentation instead of bloated feature bundles.',
        schemaCategory: 'BusinessApplication',
        highlights: [
          {
            number: '01',
            title: 'Focused scope',
            description: 'Each addon targets one concrete operational job so teams adopt only what they need.',
          },
          {
            number: '02',
            title: 'Walkthrough & docs',
            description: 'See how the product works before adopting via the product site and demo video.',
          },
          {
            number: '03',
            title: 'Dedicated support',
            description: 'Addon inquiries and technical support are handled separately at support@btwidea.com.',
          },
        ],
        primaryCta: 'Visit odoo.btwidea.com',
        demoCta: 'Watch demo video',
        visualDomain: 'odoo.btwidea.com',
        visualSubtitle: 'Commercial Odoo Addons',
        visualDemoLabel: 'PRODUCT WALKTHROUGH',
        visualDemoTitle: 'Watch the demo on YouTube',
        visualDemoMeta: 'youtu.be/OTNYMogIX68',
      },
      // Add new live tools (external domain, subdomain, or `/tools/<slug>/`) to this array.
      items: [
        {
          category: 'WEB UTILITY',
          state: 'LIVE',
          name: 'PayoutSnap',
          host: 'payoutsnap.com',
          href: SITE.payoutSnapUrl,
          external: true,
          description:
            'Free, no-login fee calculators for online sellers — starting with the 2026 U.S. eBay calculator separating buyer total, remitted sales tax, bank payout, and profit.',
          tags: ['Free', 'No login', 'Online sellers'],
          ctaLabel: 'Open PayoutSnap',
          schemaCategory: 'FinanceApplication',
        },
      ],
    },
    principles: {
      label: 'How BTWIdea builds software',
      items: [
        {
          number: '01',
          title: 'Zero bloat',
          description: 'Focused, fast-loading software built around one concrete job without unnecessary layers.',
        },
        {
          number: '02',
          title: 'Honest scope',
          description: 'Clear inputs, clear outputs, and no filler features or vague promises.',
        },
        {
          number: '03',
          title: 'Clean architecture',
          description: 'Hosted under /tools/ or dedicated domains and subdomains, each with separate data and support.',
        },
      ],
    },
    experiments: {
      eyebrow: 'EXPERIMENTS',
      title: 'Earlier web experiments',
      note:
        'Small, standalone consumer web projects published along the way. Each lives on its own subdomain with an independent data boundary.',
      items: [
        {
          name: 'PineWhisper',
          kind: 'Archive experiment',
          description:
            'A no-login illustrated tree where friends hang charms and leave sealed notes until Christmas.',
          host: 'timecapsule.btwidea.com',
          href: SITE.pineWhisperUrl,
        },
        {
          name: 'New Year Wish Jar',
          kind: 'Archive experiment',
          description:
            'A no-login paper jar for folding wishes that unlock at the start of the new year.',
          host: 'wishjar.btwidea.com',
          href: SITE.wishJarUrl,
        },
      ],
    },
    footer: {
      tagline: 'Independent software studio building practical B2B tools, web utilities, and commercial Odoo addons.',
      generalTitle: 'General & partnerships',
      generalText: 'Studio inquiries, collaborations, and product ideas.',
      supportTitle: 'Odoo addon support',
      supportText: 'Technical assistance and addon documentation.',
      supportPortalLabel: 'odoo.btwidea.com/support/',
      supportPortalHost: 'Support portal',
      privacy: 'Privacy',
      terms: 'Terms',
      legalLabel: 'Legal',
      backTop: 'Back to top',
      copyright: '© {year} BTWIdea',
    },
    projectsListName: 'BTWIdea products and experiments',
  },

  'zh-CN': {
    code: 'zh-CN',
    isPublic: false,
    htmlLang: 'zh-CN',
    path: '/zh-cn/',
    outFile: 'zh-cn/index.html',
    label: '简体中文',
    shortLabel: '简',
    ogLocale: 'zh_CN',
    meta: {
      title: 'BTWIdea — 务实的 B2B 工具、实用网页工具与商业 Odoo 插件',
      description:
        'BTWIdea 是一家独立软件工作室，专注于务实、零冗余的 B2B 工具、PayoutSnap 等免登录实用工具与商业 Odoo 插件。',
      ogTitle: 'BTWIdea — 务实的软件，零冗余',
      ogDescription: '专注商业 Odoo 插件、实用网页工具与 B2B 软件的独立工作室。',
      ogImageAlt: 'BTWIdea 品牌分享卡片。',
      keywords: 'BTWIdea, B2B 工具, 实用工具, Odoo 插件, PayoutSnap, PineWhisper, New Year Wish Jar',
    },
    ui: {
      skip: '跳到主要内容',
      homeLabel: 'BTWIdea 首页',
      primaryNavLabel: '主要导航',
      productsNav: '产品',
      principlesNav: '原则',
      experimentsNav: '实验项目',
      headerCta: '联系',
      newTab: '在新标签页打开',
    },
    hero: {
      kicker: 'BTWIdea Studio',
      title: '务实的软件，零冗余',
      titlePeriod: '。',
      lede:
        '一家独立软件工作室，打造专注的 B2B 工具、实用网页工具与商业 Odoo 插件——轻量、清晰、开箱即用。',
      primaryCta: '浏览产品',
      secondaryCta: 'hello@btwidea.com',
      micro: ['商业 Odoo 插件', '实用网页工具', '精简克制'],
      card: {
        header: 'LIVE INDEX',
        badge: 'ACTIVE',
        archiveLabel: 'EXPERIMENTS',
        archiveTitle: '早期 Web 实验',
        archiveDetail: 'PineWhisper · Wish Jar',
        archiveState: '归档',
        footer: 'btwidea.com',
      },
    },
    products: {
      eyebrow: '产品 / PRODUCTS',
      title: '专注解决具体问题。',
      note: '每个产品只做好一件事——独立域名、子域名或 btwidea.com/tools/ 路径部署，边界清晰。',
      featured: {
        category: 'ODOO 插件',
        live: 'LIVE',
        name: 'BTWIdea for Odoo',
        host: 'odoo.btwidea.com',
        href: SITE.odooUrl,
        tagline: '去掉冗余的商业 Odoo 插件。',
        description:
          '面向生产环境 Odoo 团队打造的商业插件。每个模块追求干净安装、可预期行为与清晰文档，而非臃肿堆砌的功能包。',
        schemaCategory: 'BusinessApplication',
        highlights: [
          {
            number: '01',
            title: '聚焦范围',
            description: '每款插件解决一个明确业务问题，只采用真正需要的能力。',
          },
          {
            number: '02',
            title: '演示与文档',
            description: '通过产品站与演示视频提前了解实际运行方式。',
          },
          {
            number: '03',
            title: '独立支持渠道',
            description: '插件咨询与技术支持统一由 support@btwidea.com 与支持门户承接。',
          },
        ],
        primaryCta: '访问 odoo.btwidea.com',
        demoCta: '观看演示视频',
        visualDomain: 'odoo.btwidea.com',
        visualSubtitle: 'Commercial Odoo Addons',
        visualDemoLabel: 'PRODUCT WALKTHROUGH',
        visualDemoTitle: '在 YouTube 观看演示',
        visualDemoMeta: 'youtu.be/OTNYMogIX68',
      },
      items: [
        {
          category: '实用工具',
          state: 'LIVE',
          name: 'PayoutSnap',
          host: 'payoutsnap.com',
          href: SITE.payoutSnapUrl,
          external: true,
          description:
            '面向在线卖家的免费免登录费用计算器——从 2026 年美国站 eBay 计算器开始，清晰拆分买家实付、代扣销售税、银行到账与净利润。',
          tags: ['免费', '免登录', '跨境卖家'],
          ctaLabel: '打开 PayoutSnap',
          schemaCategory: 'FinanceApplication',
        },
      ],
    },
    principles: {
      label: 'BTWIdea 的构建原则',
      items: [
        {
          number: '01',
          title: '零冗余',
          description: '简洁、快速的软件，直接解决核心问题。',
        },
        {
          number: '02',
          title: '范围诚实',
          description: '输入输出清晰，不堆砌凑数功能，也不做空泛承诺。',
        },
        {
          number: '03',
          title: '架构清晰',
          description: '部署在 /tools/ 或独立域名/子域，各自保持独立的数据与支持边界。',
        },
      ],
    },
    experiments: {
      eyebrow: '实验项目 / EXPERIMENTS',
      title: '早期 Web 实验',
      note: '过往顺手发布的独立轻量网页项目，各自运行在独立子域与数据边界下。',
      items: [
        {
          name: 'PineWhisper',
          kind: '归档实验',
          description: '免登录插画圣诞树，好友可以挂上挂件并留下封存至圣诞的密语。',
          host: 'timecapsule.btwidea.com',
          href: SITE.pineWhisperUrl,
        },
        {
          name: 'New Year Wish Jar',
          kind: '归档实验',
          description: '免登录纸质许愿罐，封存的新年愿望会在新年伊始解锁。',
          host: 'wishjar.btwidea.com',
          href: SITE.wishJarUrl,
        },
      ],
    },
    footer: {
      tagline: '独立软件工作室，打造务实的 B2B 工具、实用网页工具与商业 Odoo 插件。',
      generalTitle: '商务与合作',
      generalText: '工作室咨询、合作交流与产品想法。',
      supportTitle: 'Odoo 插件支持',
      supportText: '技术支持与插件文档入口。',
      supportPortalLabel: 'odoo.btwidea.com/support/',
      supportPortalHost: '支持门户',
      privacy: '隐私政策',
      terms: '服务条款',
      legalLabel: '站点法律信息',
      backTop: '回到顶部',
      copyright: '© {year} BTWIdea',
    },
    projectsListName: 'BTWIdea 产品与实验项目',
  },

  'zh-TW': {
    code: 'zh-TW',
    isPublic: false,
    htmlLang: 'zh-Hant-TW',
    path: '/zh-tw/',
    outFile: 'zh-tw/index.html',
    label: '繁體中文',
    shortLabel: '繁',
    ogLocale: 'zh_TW',
    meta: {
      title: 'BTWIdea — 務實的 B2B 工具、實用網頁工具與商業 Odoo 外掛',
      description:
        'BTWIdea 是一家獨立軟體工作室，專注於務實、零冗餘的 B2B 工具、PayoutSnap 等免登入實用工具與商業 Odoo 外掛。',
      ogTitle: 'BTWIdea — 務實的軟體，零冗餘',
      ogDescription: '專注商業 Odoo 外掛、實用網頁工具與 B2B 軟體的獨立工作室。',
      ogImageAlt: 'BTWIdea 品牌分享卡片。',
      keywords: 'BTWIdea, B2B 工具, 實用工具, Odoo 外掛, PayoutSnap, PineWhisper, New Year Wish Jar',
    },
    ui: {
      skip: '跳至主要內容',
      homeLabel: 'BTWIdea 首頁',
      primaryNavLabel: '主要導覽',
      productsNav: '產品',
      principlesNav: '原則',
      experimentsNav: '實驗專案',
      headerCta: '聯絡',
      newTab: '在新分頁開啟',
    },
    hero: {
      kicker: 'BTWIdea Studio',
      title: '務實的軟體，零冗餘',
      titlePeriod: '。',
      lede:
        '一家獨立軟體工作室，打造專注的 B2B 工具、實用網頁工具與商業 Odoo 外掛——輕量、清晰、開箱即用。',
      primaryCta: '瀏覽產品',
      secondaryCta: 'hello@btwidea.com',
      micro: ['商業 Odoo 外掛', '實用網頁工具', '精簡克制'],
      card: {
        header: 'LIVE INDEX',
        badge: 'ACTIVE',
        archiveLabel: 'EXPERIMENTS',
        archiveTitle: '早期 Web 實驗',
        archiveDetail: 'PineWhisper · Wish Jar',
        archiveState: '封存',
        footer: 'btwidea.com',
      },
    },
    products: {
      eyebrow: '產品 / PRODUCTS',
      title: '專注解決具體問題。',
      note: '每個產品只做好一件事——獨立網域、子網域或 btwidea.com/tools/ 路徑部署，邊界清晰。',
      featured: {
        category: 'ODOO 外掛',
        live: 'LIVE',
        name: 'BTWIdea for Odoo',
        host: 'odoo.btwidea.com',
        href: SITE.odooUrl,
        tagline: '去除冗餘的商業 Odoo 外掛。',
        description:
          '面向正式環境 Odoo 團隊打造的商業外掛。每個模組追求乾淨安裝、可預期行為與清晰文件，而非臃腫堆疊的功能包。',
        schemaCategory: 'BusinessApplication',
        highlights: [
          {
            number: '01',
            title: '聚焦範圍',
            description: '每款外掛解決一個明確業務問題，只導入真正需要的能力。',
          },
          {
            number: '02',
            title: '示範與文件',
            description: '透過產品站與示範影片提前了解實際運作方式。',
          },
          {
            number: '03',
            title: '獨立支援管道',
            description: '外掛諮詢與技術支援統一由 support@btwidea.com 與支援入口承接。',
          },
        ],
        primaryCta: '造訪 odoo.btwidea.com',
        demoCta: '觀看示範影片',
        visualDomain: 'odoo.btwidea.com',
        visualSubtitle: 'Commercial Odoo Addons',
        visualDemoLabel: 'PRODUCT WALKTHROUGH',
        visualDemoTitle: '在 YouTube 觀看示範',
        visualDemoMeta: 'youtu.be/OTNYMogIX68',
      },
      items: [
        {
          category: '實用工具',
          state: 'LIVE',
          name: 'PayoutSnap',
          host: 'payoutsnap.com',
          href: SITE.payoutSnapUrl,
          external: true,
          description:
            '面向線上賣家的免費免登入費用計算器——從 2026 年美國站 eBay 計算器開始，清晰拆分買家實付、代扣銷售稅、銀行入帳與淨利潤。',
          tags: ['免費', '免登入', '線上賣家'],
          ctaLabel: '開啟 PayoutSnap',
          schemaCategory: 'FinanceApplication',
        },
      ],
    },
    principles: {
      label: 'BTWIdea 的建構原則',
      items: [
        {
          number: '01',
          title: '零冗餘',
          description: '簡潔、快速的軟體，直接解決核心問題。',
        },
        {
          number: '02',
          title: '範圍誠實',
          description: '輸入輸出清晰，不堆砌湊數功能，也不做空泛承諾。',
        },
        {
          number: '03',
          title: '架構清晰',
          description: '部署在 /tools/ 或獨立網域/子域，各自保持獨立的資料與支援邊界。',
        },
      ],
    },
    experiments: {
      eyebrow: '實驗專案 / EXPERIMENTS',
      title: '早期 Web 實驗',
      note: '過往發布的獨立輕量網頁專案，各自運行於獨立子網域與資料邊界下。',
      items: [
        {
          name: 'PineWhisper',
          kind: '封存實驗',
          description: '免登入插畫聖誕樹，好友可掛上掛飾並留下封存至聖誕的密語。',
          host: 'timecapsule.btwidea.com',
          href: SITE.pineWhisperUrl,
        },
        {
          name: 'New Year Wish Jar',
          kind: '封存實驗',
          description: '免登入紙質許願罐，封存的新年願望會在新年伊始解鎖。',
          host: 'wishjar.btwidea.com',
          href: SITE.wishJarUrl,
        },
      ],
    },
    footer: {
      tagline: '獨立軟體工作室，打造務實的 B2B 工具、實用網頁工具與商業 Odoo 外掛。',
      generalTitle: '商務與合作',
      generalText: '工作室諮詢、合作交流與產品想法。',
      supportTitle: 'Odoo 外掛支援',
      supportText: '技術支援與外掛文件入口。',
      supportPortalLabel: 'odoo.btwidea.com/support/',
      supportPortalHost: '支援入口',
      privacy: '隱私政策',
      terms: '服務條款',
      legalLabel: '站點法律資訊',
      backTop: '回到頂部',
      copyright: '© {year} BTWIdea',
    },
    projectsListName: 'BTWIdea 產品與實驗專案',
  },
};

export const getLocale = (code) => LOCALES[code];
