const UPDATED_EN = '20 December 2026';
const UPDATED_ZH_CN = '2026 年 12 月 20 日';
const UPDATED_ZH_TW = '2026 年 12 月 20 日';

export const LEGAL = {
  en: {
    privacy: {
      eyebrow: 'PRIVACY / SITE POLICY',
      title: 'Privacy Policy',
      metaTitle: 'Privacy Policy · BTWIdea',
      metaDescription:
        'How btwidea.com handles page-view analytics, hosting logs, email inquiries, and the boundaries between BTWIdea products and experiments.',
      intro:
        'This policy explains what the btwidea.com studio hub handles, what belongs to separate subdomains, and how you can control the limited information involved.',
      updatedLabel: 'Last updated',
      updated: UPDATED_EN,
      backHome: 'Back to BTWIdea',
      sections: [
        {
          title: 'Scope',
          paragraphs: [
            'This policy applies to the btwidea.com studio hub. It does not apply to standalone products or experiments hosted on separate domains or subdomains, including BTWIdea for Odoo (odoo.btwidea.com), PayoutSnap (payoutsnap.com), PineWhisper (timecapsule.btwidea.com), and New Year Wish Jar (wishjar.btwidea.com). Each product maintains its own features, data practices, and legal notices.',
          ],
        },
        {
          title: 'What the hub handles',
          paragraphs: [
            'The studio hub does not provide user accounts, passwords, profiles, or checkout flows.',
            'Page-view analytics: the hub loads PVUV, a third-party page-view analytics service, using site ID K7Ev7rzC. PVUV may process the page URL and title, referrer, browser and device characteristics, approximate location inferred from the network request, interaction events, and a randomly generated visitor identifier stored in first-party cookies or local storage.',
            'Hosting: Cloudflare delivers the site and processes standard request metadata such as IP address, user agent, timestamps, and security signals under Cloudflare’s own policies.',
            'Email: if you write to hello@btwidea.com (general/partnerships) or support@btwidea.com (Odoo addon support), we receive your email address and message strictly to reply and provide requested assistance.',
          ],
        },
        {
          title: 'Cookies and local storage',
          paragraphs: [
            'PVUV may set or read first-party cookies and local storage for analytics continuity. The hub sets no account cookies. You can clear or block these values in your browser settings at any time; the site remains readable.',
          ],
        },
        {
          title: 'Use and sharing',
          paragraphs: [
            'We use the limited information described above to understand aggregate traffic, maintain site reliability and security, and answer email correspondence. We do not sell personal information. Data may be processed by Cloudflare, PVUV, and our email provider solely to deliver those services.',
          ],
        },
        {
          title: 'Retention and your choices',
          paragraphs: [
            'Analytics records follow PVUV’s retention rules. Infrastructure logs are kept for security and operations for as long as reasonably required. Email correspondence is retained as needed to respond and keep ordinary business records. You may contact us to request access, correction, or deletion of your email correspondence, subject to applicable law.',
          ],
        },
        {
          title: 'External links and updates',
          paragraphs: [
            'Links to subdomain products, YouTube demos, or support portals open separate services with their own terms and privacy policies. We may update this policy as the studio evolves; the revision date above reflects the latest version.',
          ],
        },
      ],
      contactTitle: 'Questions about privacy?',
      contactText: 'Write to hello@btwidea.com for hub inquiries, or support@btwidea.com for Odoo addon support.',
    },
    terms: {
      eyebrow: 'TERMS / SITE POLICY',
      title: 'Terms of Service',
      metaTitle: 'Terms of Service · BTWIdea',
      metaDescription:
        'Terms governing use of the btwidea.com studio hub, including subdomain boundaries, acceptable use, intellectual property, and disclaimers.',
      intro:
        'These terms govern browsing btwidea.com. Individual products and commercial Odoo addons carry their own terms and documentation on their respective pages.',
      updatedLabel: 'Last updated',
      updated: UPDATED_EN,
      backHome: 'Back to BTWIdea',
      sections: [
        {
          title: 'Acceptance',
          paragraphs: [
            'By accessing btwidea.com, you agree to these terms. They apply only to this studio hub and do not replace the terms, licenses, or support agreements of any linked product or addon.',
          ],
        },
        {
          title: 'Role of btwidea.com',
          paragraphs: [
            'btwidea.com is an informational studio index introducing BTWIdea’s B2B focus, commercial Odoo addons, contact channels, and earlier web experiments. No purchases, licenses, or accounts are created directly on this page.',
          ],
        },
        {
          title: 'Separate products and external links',
          paragraphs: [
            'BTWIdea for Odoo (odoo.btwidea.com), PayoutSnap (payoutsnap.com), PineWhisper (timecapsule.btwidea.com), New Year Wish Jar (wishjar.btwidea.com), and third-party destinations such as YouTube operate under their own terms, pricing, availability, and privacy notices.',
          ],
        },
        {
          title: 'Acceptable use',
          paragraphs: [
            'Use the site lawfully and do not attempt to disrupt service, bypass security controls, scrape excessively, or misrepresent an affiliation with BTWIdea. Standard search crawlers respecting robots.txt are welcome.',
          ],
        },
        {
          title: 'Intellectual property',
          paragraphs: [
            'The BTWIdea name, logo mark, text, layout, and code on this hub are protected by applicable intellectual property laws. You may view and link to the site for normal personal or editorial reference, without copying or redistributing brand assets commercially without permission.',
          ],
        },
        {
          title: 'Disclaimers and liability',
          paragraphs: [
            'To the fullest extent permitted by applicable law, this hub is provided “as is” and “as available,” without warranties of any kind. BTWIdea will not be liable for indirect, incidental, special, consequential, or punitive losses arising from use of this hub or linked sites, except where liability cannot lawfully be excluded.',
          ],
        },
        {
          title: 'Contact',
          paragraphs: [
            'For general inquiries or terms questions, email hello@btwidea.com. For commercial Odoo addon support, email support@btwidea.com or visit odoo.btwidea.com/support/.',
          ],
        },
      ],
      contactTitle: 'Questions about these terms?',
      contactText: 'Contact BTWIdea directly before relying on a specific interpretation.',
    },
  },

  'zh-CN': {
    privacy: {
      eyebrow: '隐私 / 站点政策',
      title: '隐私政策',
      metaTitle: '隐私政策 · BTWIdea',
      metaDescription: '了解 btwidea.com 如何处理访问统计、托管日志、邮件咨询与独立子域边界。',
      intro: '本政策说明 btwidea.com 主站会处理哪些有限信息，以及哪些内容由各自子域独立管理。',
      updatedLabel: '最后更新',
      updated: UPDATED_ZH_CN,
      backHome: '返回 BTWIdea',
      sections: [
        {
          title: '适用范围',
          paragraphs: [
            '本政策仅适用于 btwidea.com 主站，不适用于 BTWIdea for Odoo（odoo.btwidea.com）、PineWhisper（timecapsule.btwidea.com）及 New Year Wish Jar（wishjar.btwidea.com）等独立子域。',
          ],
        },
        {
          title: '主站处理的信息',
          paragraphs: [
            '主站不设账号、密码或结算功能。访问统计使用 PVUV（站点 ID K7Ev7rzC），可能记录页面地址、来源、设备特征、由网络推断的大致位置以及第一方 Cookie 或本地存储中的随机标识。',
            '托管服务 Cloudflare 会按其政策处理 IP 地址、User-Agent 与安全日志。向 hello@btwidea.com 或 support@btwidea.com 发送邮件时，我们仅将邮箱与内容用于回复与支持。',
          ],
        },
        {
          title: '你的选择与联系',
          paragraphs: [
            '你可在浏览器中清除或拦截统计标识，页面仍可正常浏览。如需咨询或删除邮件记录，请联系 hello@btwidea.com；Odoo 插件支持请联系 support@btwidea.com。',
          ],
        },
      ],
      contactTitle: '隐私问题联系',
      contactText: '主站问题请发至 hello@btwidea.com；Odoo 插件支持请发至 support@btwidea.com。',
    },
    terms: {
      eyebrow: '条款 / 站点政策',
      title: '服务条款',
      metaTitle: '服务条款 · BTWIdea',
      metaDescription: '适用于浏览 btwidea.com 主站的条款说明。',
      intro: '以下条款仅适用于 btwidea.com 主站；各商业产品与实验项目适用其自身规则。',
      updatedLabel: '最后更新',
      updated: UPDATED_ZH_CN,
      backHome: '返回 BTWIdea',
      sections: [
        {
          title: '接受与范围',
          paragraphs: [
            '访问 btwidea.com 即表示同意本条款。主站仅作为工作室介绍、产品索引与联系入口，不直接创建账号或完成交易。',
          ],
        },
        {
          title: '外部链接与知识产权',
          paragraphs: [
            'odoo.btwidea.com、timecapsule.btwidea.com、wishjar.btwidea.com 与 YouTube 演示页面均适用各自条款。BTWIdea 名称、标识、文案与代码受知识产权法保护。',
          ],
        },
        {
          title: '免责与联系',
          paragraphs: [
            '在法律允许范围内，本站按“现状”提供，不作明示或暗示保证。商务咨询请联系 hello@btwidea.com，Odoo 插件支持请联系 support@btwidea.com。',
          ],
        },
      ],
      contactTitle: '条款咨询',
      contactText: '欢迎发信至 hello@btwidea.com 确认相关细节。',
    },
  },

  'zh-TW': {
    privacy: {
      eyebrow: '隱私 / 站點政策',
      title: '隱私政策',
      metaTitle: '隱私政策 · BTWIdea',
      metaDescription: '了解 btwidea.com 如何處理造訪統計、託管日誌、電子郵件諮詢與獨立子網域邊界。',
      intro: '本政策說明 btwidea.com 主站會處理哪些有限資訊，以及哪些內容由各自子網域獨立管理。',
      updatedLabel: '最後更新',
      updated: UPDATED_ZH_TW,
      backHome: '返回 BTWIdea',
      sections: [
        {
          title: '適用範圍',
          paragraphs: [
            '本政策僅適用於 btwidea.com 主站，不適用於 BTWIdea for Odoo（odoo.btwidea.com）、PineWhisper（timecapsule.btwidea.com）及 New Year Wish Jar（wishjar.btwidea.com）等獨立子網域。',
          ],
        },
        {
          title: '主站處理的資訊',
          paragraphs: [
            '主站不設帳號、密碼或結帳功能。造訪統計使用 PVUV（站點 ID K7Ev7rzC），可能記錄頁面網址、來源、裝置特徵、由網路推斷的大致位置以及第一方 Cookie 或本機儲存中的隨機識別碼。',
            '託管服務 Cloudflare 會依其政策處理 IP 位址、User-Agent 與安全日誌。寄信至 hello@btwidea.com 或 support@btwidea.com 時，我們僅將信箱與內容用於回覆與支援。',
          ],
        },
        {
          title: '你的選擇與聯絡',
          paragraphs: [
            '你可在瀏覽器中清除或阻擋統計識別碼，頁面仍可正常瀏覽。如需諮詢或刪除信件紀錄，請聯絡 hello@btwidea.com；Odoo 外掛支援請聯絡 support@btwidea.com。',
          ],
        },
      ],
      contactTitle: '隱私問題聯絡',
      contactText: '主站問題請寄至 hello@btwidea.com；Odoo 外掛支援請寄至 support@btwidea.com。',
    },
    terms: {
      eyebrow: '條款 / 站點政策',
      title: '服務條款',
      metaTitle: '服務條款 · BTWIdea',
      metaDescription: '適用於瀏覽 btwidea.com 主站的條款說明。',
      intro: '以下條款僅適用於 btwidea.com 主站；各商業產品與實驗專案適用其自身規則。',
      updatedLabel: '最後更新',
      updated: UPDATED_ZH_TW,
      backHome: '返回 BTWIdea',
      sections: [
        {
          title: '接受與範圍',
          paragraphs: [
            '瀏覽 btwidea.com 即表示同意本條款。主站僅作為工作室介紹、產品索引與聯絡入口，不直接建立帳號或完成交易。',
          ],
        },
        {
          title: '外部連結與智慧財產權',
          paragraphs: [
            'odoo.btwidea.com、timecapsule.btwidea.com、wishjar.btwidea.com 與 YouTube 示範頁面皆適用各自條款。BTWIdea 名稱、標誌、文案與程式碼受智慧財產權法保護。',
          ],
        },
        {
          title: '免責與聯絡',
          paragraphs: [
            '在法律允許範圍內，本站依「現狀」提供，不作明示或暗示保證。商務諮詢請聯絡 hello@btwidea.com，Odoo 外掛支援請聯絡 support@btwidea.com。',
          ],
        },
      ],
      contactTitle: '條款諮詢',
      contactText: '歡迎寄信至 hello@btwidea.com 確認相關細節。',
    },
  },
};

export const LEGAL_KINDS = ['privacy', 'terms'];
