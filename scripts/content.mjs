export const SITE = {
  url: 'https://btwidea.com',
  email: 'hello@btwidea.com',
  pineWhisperUrl: 'https://pinewhisper.btwidea.com/',
  pineWhisperName: 'PineWhisper',
  wishJarUrl: 'https://wishjar.btwidea.com/',
  wishJarName: 'New Year Wish Jar',
  previewImage: '/assets/pinewhisper-tree.webp',
  previewImageWidth: 900,
  previewImageHeight: 1078,
  ogImage: 'https://btwidea.com/assets/og-image.png',
  name: 'btwidea',
};

export const LOCALE_ORDER = ['en', 'zh-CN', 'zh-TW'];

export const LOCALES = {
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
      title: 'btwidea — 顺手孵化的轻量创意实验场',
      description:
        'btwidea.com 是一个免登录的轻量创意实验场。这里有 PineWhisper，一棵会保守秘密的圣诞树；也有 New Year Wish Jar，一个把愿望封存到 2027 年的罐子。',
      ogTitle: 'btwidea — 小点子，也值得好好长大',
      ogDescription:
        '一个小而认真的创意实验场。免登录，打开即用。正在生长：PineWhisper 与 New Year Wish Jar。',
      ogImageAlt:
        'btwidea 的分享卡片：暖米色背景上写着“Small ideas, carefully grown.”，旁边是一棵挂满小挂件、树顶发光的圣诞树。',
      keywords: 'btwidea, PineWhisper, New Year Wish Jar, 轻量创意, 创意实验场, 免登录, 圣诞树, 许愿罐',
    },
    ui: {
      skip: '跳到主要内容',
      primaryNavLabel: '主要导航',
      projectsNav: '项目',
      guideNav: '小指南',
      languageLabel: '切换语言',
      pineWhisperNav: '前往 PineWhisper',
      newTab: '在新标签页打开',
      homeLabel: 'btwidea 首页',
      valuesLabel: 'btwidea 的三个小原则',
      externalLinkLabel: '在新标签页打开 PineWhisper',
    },
    hero: {
      kicker: 'btwidea.com / 轻量创意实验场',
      title: ['顺手种下的点子，', '也值得好好长大。'],
      lede:
        'btwidea.com 是一个轻量创意实验场，顺手孵化免登录、即开即用的小玩具与实用工具。一条链接，几秒时间，一点好奇心，就够了。',
      primaryCta: '逛逛 PineWhisper',
      secondaryCta: '看看这里的项目',
      micro: ['免登录', '无需安装', '打开即用'],
      art: {
        headLabel: 'BTWIDEA / IDEA INDEX',
        volume: 'VOL. 01',
        title: ['一份', '小小目录。'],
        subtitle: '顺手孵化的轻量创意，都在这里。',
        items: [
          {
            number: '01',
            name: 'PineWhisper',
            description: '一棵会保守秘密的树',
            state: '已上线',
            status: 'live',
          },
          {
            number: '02',
            name: 'New Year Wish Jar',
            description: '把愿望折进 2027 的第一束光',
            state: '已上线',
            status: 'live',
          },
          {
            number: '03',
            name: '一个轻巧的念头',
            description: '也许正好由你带来',
            state: '留白',
            status: 'open',
          },
        ],
        foot: '生长于好奇心',
        sideNote: 'IDEAS / IN PROGRESS',
      },
    },
    principles: [
      {
        number: '01',
        title: '不用账号',
        description: '没有注册表单，也没有「下一步」。',
      },
      {
        number: '02',
        title: '小而完整',
        description: '每次只把一个念头，好好做完。',
      },
      {
        number: '03',
        title: '适合分享',
        description: '好玩的东西，值得传给下一个人。',
      },
    ],
    projects: {
      eyebrow: 'PROJECTS / 正在生长',
      title: ['两个已经长成，', '还有位置等新芽。'],
      note:
        '轻量，不代表敷衍。每个项目都从一个明确的小念头出发，做到真正好用、好玩，才让它与大家见面。',
      featured: {
        number: 'NO. 001',
        eyebrow: '当前主打',
        live: 'LIVE',
        name: 'PineWhisper',
        tagline: '一棵替你保守秘密的树。',
        description:
          '十秒钟，种下一棵自己的插画小树。把它分享给朋友，请他们挂上小小挂件，再悄悄留下一句密语。所有密语会一起封存，直到 2026 年 12 月 25 日才被打开。',
        features: [
          {
            number: '01',
            title: '免登录建树',
            description: '不需要邮箱或密码，十秒就能种下自己的一棵树。',
          },
          {
            number: '02',
            title: '好友挂件与密语',
            description: '朋友挑一件小挂件，留下一句只有你能读的话。',
          },
          {
            number: '03',
            title: '封存至圣诞清晨',
            description: '所有密语一起锁进 2026 年 12 月 25 日。',
          },
          {
            number: '04',
            title: '动图与海报分享',
            description: '带走会下雪的动图，或一张竖版海报。',
          },
        ],
        cta: '去种一棵树',
        micro: '无需账户 · 免费体验 · 十秒开始',
        newTab: '在新标签页打开 PineWhisper',
        imageAlt: '一棵挂满插画小挂件的圣诞树，树顶有一颗发光的星星。',
        imageCaption: '一棵样例树 · 8 位朋友，8 句封存的密语',
        sealLabel: '密语封存至',
      },
      cardLabel: '后续 PoC',
      cards: [
        {
          number: 'NO. 002',
          eyebrow: '已上线',
          title: 'New Year Wish Jar',
          project: 'wishjar',
          description:
            '把今晚的愿望写进纸里，收进一个属于 2027 的罐子。无需登录，无需邮箱；等新年的第一束光，一起打开。',
          state: '已上线 · 免费使用',
          status: 'live',
          art: 'jar',
          action: {
            label: '打开愿望罐',
            href: `${SITE.wishJarUrl}zh-cn`,
            external: true,
          },
        },
        {
          number: 'NO. 003',
          eyebrow: '留白',
          title: '下一个，也许与你有关',
          description:
            '你有一个小到一句话就能讲完、又让人忍不住想试试的点子吗？把它写下来，也许下一个就轮到它发芽。',
          state: '永远留一个空位',
          status: 'open',
          art: 'sprout',
          action: {
            label: '写信聊聊',
            href: 'mailto:hello@btwidea.com',
          },
        },
      ],
    },
    guide: {
      eyebrow: 'GUIDE / 小指南',
      title: ['走近一点，', '看看这里怎么运转。'],
      description:
        '一份不绕弯的说明：这里是什么、为什么不用登录，以及每个小项目之间的边界。',
      contactLead: '还有别的问题？',
      contactCta: '写信来问',
      faqs: [
        {
          question: 'btwidea.com 是什么？',
          answer:
            'btwidea.com 是一个轻量创意实验场，也是这些小项目的门厅。这里会陆续陈列一些免登录、即开即用的小玩具与实用工具；每一个都有自己的完整小世界。',
        },
        {
          question: '使用这些小项目需要登录吗？',
          answer:
            '不需要。这里的项目以免登录、打开即用为前提。主站不设账号系统，子项目通常也不需要密码；如果某个玩法需要保存你的创作，它会在自己的页面说明保存方式。',
        },
        {
          question: '这些项目之间的数据互通吗？',
          answer:
            '不互通。每个子项目使用独立的子域名和独立的数据边界，就像同一条街上的不同小店。主站只负责介绍和指路，不会把你的内容从一个项目带到另一个项目。',
        },
        {
          question: '主站会收集我的数据吗？',
          answer:
            '主页不要求登录，也不设置跨项目账号；主页使用 PVUV 进行页面访问统计，以了解访问情况。该服务可能通过 Cookie 或本地存储写入随机访问标识。各子项目会独立处理运行所需的数据，具体范围以对应项目内的说明为准。',
        },
        {
          question: '新项目什么时候出现？',
          answer:
            '没有固定的上新节奏，想法做好一个，就上线一个。想推荐一个点子，或想知道下次会种出什么，欢迎写信到 hello@btwidea.com。',
        },
      ],
    },
    footer: {
      tagline: '轻量创意，认真长大。',
      contactLead: '有一颗种子？',
      contactText: '把它丢进邮箱，我们一起看看能长出什么。',
      backTop: '回到顶部',
      privacy: '隐私政策',
      terms: '服务条款',
      legalLabel: '站点法律信息',
      note: '独立小站 · 各自成篇 · 保持好奇',
      copyright: '© {year} btwidea.com',
    },
    faqPageName: 'btwidea 使用说明',
    projectsListName: 'btwidea 孵化的项目',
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
      title: 'btwidea — 順手孵化的輕量創意實驗場',
      description:
        'btwidea.com 是一個免登入的輕量創意實驗場。這裡有 PineWhisper，一棵會保守秘密的聖誕樹；也有 New Year Wish Jar，一個把願望封存到 2027 年的罐子。',
      ogTitle: 'btwidea — 小點子，也值得好好長大',
      ogDescription:
        '一個小而認真的創意實驗場。免登入，打開即用。正在生長：PineWhisper 與 New Year Wish Jar。',
      ogImageAlt:
        'btwidea 的分享卡片：暖米色背景上寫著「Small ideas, carefully grown.」，旁邊是一棵掛滿小掛飾、樹頂發光的聖誕樹。',
      keywords: 'btwidea, PineWhisper, New Year Wish Jar, 輕量創意, 創意實驗場, 免登入, 聖誕樹, 許願罐',
    },
    ui: {
      skip: '跳至主要內容',
      primaryNavLabel: '主要導覽',
      projectsNav: '專案',
      guideNav: '小指南',
      languageLabel: '切換語言',
      pineWhisperNav: '前往 PineWhisper',
      newTab: '在新分頁開啟',
      homeLabel: 'btwidea 首頁',
      valuesLabel: 'btwidea 的三個小原則',
      externalLinkLabel: '在新分頁開啟 PineWhisper',
    },
    hero: {
      kicker: 'btwidea.com / 輕量創意實驗場',
      title: ['順手種下的點子，', '也值得好好長大。'],
      lede:
        'btwidea.com 是一個輕量創意實驗場，順手孵化免登入、即開即用的小玩具與實用工具。一條連結，幾秒時間，一點好奇心，就夠了。',
      primaryCta: '逛逛 PineWhisper',
      secondaryCta: '看看這裡的專案',
      micro: ['免登入', '無需安裝', '打開即用'],
      art: {
        headLabel: 'BTWIDEA / IDEA INDEX',
        volume: 'VOL. 01',
        title: ['一份', '小小目錄。'],
        subtitle: '順手孵化的輕量創意，都在這裡。',
        items: [
          {
            number: '01',
            name: 'PineWhisper',
            description: '一棵會保守秘密的樹',
            state: '已上線',
            status: 'live',
          },
          {
            number: '02',
            name: 'New Year Wish Jar',
            description: '把願望摺進 2027 的第一束光',
            state: '已上線',
            status: 'live',
          },
          {
            number: '03',
            name: '一個輕巧的念頭',
            description: '也許正好由你帶來',
            state: '留白',
            status: 'open',
          },
        ],
        foot: '生長於好奇心',
        sideNote: 'IDEAS / IN PROGRESS',
      },
    },
    principles: [
      {
        number: '01',
        title: '不用帳號',
        description: '沒有註冊表單，也沒有「下一步」。',
      },
      {
        number: '02',
        title: '小巧而完整',
        description: '每次只把一個念頭，好好做完。',
      },
      {
        number: '03',
        title: '適合分享',
        description: '好玩的東西，值得傳給下一個人。',
      },
    ],
    projects: {
      eyebrow: 'PROJECTS / 正在生長',
      title: ['兩個已經長成，', '還有位置等新芽。'],
      note:
        '輕量，不代表敷衍。每個專案都從一個明確的小念頭出發，做到真正好用、好玩，才讓它與大家見面。',
      featured: {
        number: 'NO. 001',
        eyebrow: '目前主打',
        live: 'LIVE',
        name: 'PineWhisper',
        tagline: '一棵替你保守秘密的樹。',
        description:
          '十秒鐘，種下一棵自己的插畫小樹。把它分享給朋友，請他們掛上小小掛飾，再悄悄留下一句密語。所有密語會一起封存，直到 2026 年 12 月 25 日才被打開。',
        features: [
          {
            number: '01',
            title: '免登入建樹',
            description: '不需要電子郵件或密碼，十秒就能種下自己的一棵樹。',
          },
          {
            number: '02',
            title: '好友掛飾與密語',
            description: '朋友挑一件小掛飾，留下一句只有你能讀的話。',
          },
          {
            number: '03',
            title: '封存至聖誕清晨',
            description: '所有密語一起鎖進 2026 年 12 月 25 日。',
          },
          {
            number: '04',
            title: '動圖與海報分享',
            description: '帶走會下雪的動圖，或一張直式海報。',
          },
        ],
        cta: '去種一棵樹',
        micro: '無需帳號 · 免費體驗 · 十秒開始',
        newTab: '在新分頁開啟 PineWhisper',
        imageAlt: '一棵掛滿插畫小掛飾的聖誕樹，樹頂有一顆發光的星星。',
        imageCaption: '一棵範例樹 · 8 位朋友，8 則封存的密語',
        sealLabel: '密語封存至',
      },
      cardLabel: '後續 PoC',
      cards: [
        {
          number: 'NO. 002',
          eyebrow: '已上線',
          title: 'New Year Wish Jar',
          project: 'wishjar',
          description:
            '把今晚的願望寫進紙裡，收進一個屬於 2027 的罐子。無需登入，無需電子郵件；等新年的第一束光，一起打開。',
          state: '已上線 · 免費使用',
          status: 'live',
          art: 'jar',
          action: {
            label: '打開許願罐',
            href: `${SITE.wishJarUrl}zh-tw`,
            external: true,
          },
        },
        {
          number: 'NO. 003',
          eyebrow: '留白',
          title: '下一個，也許與你有關',
          description:
            '你有一個小到一句話就能講完、又讓人忍不住想試試的點子嗎？把它寫下來，也許下一個就輪到它發芽。',
          state: '永遠留一個空位',
          status: 'open',
          art: 'sprout',
          action: {
            label: '寫信聊聊',
            href: 'mailto:hello@btwidea.com',
          },
        },
      ],
    },
    guide: {
      eyebrow: 'GUIDE / 小指南',
      title: ['走近一點，', '看看這裡怎麼運轉。'],
      description:
        '一份不繞彎的說明：這裡是什麼、為什麼不用登入，以及每個小專案之間的邊界。',
      contactLead: '還有別的問題？',
      contactCta: '寫信來問',
      faqs: [
        {
          question: 'btwidea.com 是什麼？',
          answer:
            'btwidea.com 是一個輕量創意實驗場，也是這些小專案的門廳。這裡會陸續陳列一些免登入、即開即用的小玩具與實用工具；每一個都有自己的完整小世界。',
        },
        {
          question: '使用這些小專案需要登入嗎？',
          answer:
            '不需要。這裡的專案以免登入、打開即用為前提。主站不設帳號系統，子專案通常也不需要密碼；如果某個玩法需要保存你的創作，它會在自己的頁面說明保存方式。',
        },
        {
          question: '這些專案之間的資料互通嗎？',
          answer:
            '不互通。每個子專案使用獨立的子網域和獨立的資料邊界，就像同一條街上的不同小店。主站只負責介紹和指路，不會把你的內容從一個專案帶到另一個專案。',
        },
        {
          question: '主站會收集我的資料嗎？',
          answer:
            '首頁不要求登入，也不設置跨專案帳號；首頁使用 PVUV 進行頁面造訪統計，以了解造訪情況。該服務可能透過 Cookie 或本機儲存寫入隨機造訪識別碼。各子專案會獨立處理運作所需資料，具體範圍以對應專案內的說明為準。',
        },
        {
          question: '新專案什麼時候出現？',
          answer:
            '沒有固定的上新節奏，想法做好一個，就上線一個。想推薦一個點子，或想知道下次會種出什麼，歡迎寫信到 hello@btwidea.com。',
        },
      ],
    },
    footer: {
      tagline: '輕量創意，認真長大。',
      contactLead: '有一顆種子？',
      contactText: '把它丟進信箱，我們一起看看能長出什麼。',
      backTop: '回到頂部',
      privacy: '隱私政策',
      terms: '服務條款',
      legalLabel: '站點法律資訊',
      note: '獨立小站 · 各自成篇 · 保持好奇',
      copyright: '© {year} btwidea.com',
    },
    faqPageName: 'btwidea 使用說明',
    projectsListName: 'btwidea 孵化的專案',
  },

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
      title: 'btwidea — a small greenhouse for light ideas',
      description:
        'btwidea.com is a no-login playground for small, playful, useful ideas. Meet PineWhisper, a tree that keeps secrets, and New Year Wish Jar, a paper jar sealed until 2027.',
      ogTitle: 'btwidea — small ideas, carefully grown',
      ogDescription:
        'A small, careful greenhouse for light ideas. No logins, no waiting. Now live: PineWhisper and New Year Wish Jar.',
      ogImageAlt:
        'The btwidea share card: “Small ideas, carefully grown.” on a warm paper background beside a glowing Christmas tree covered in tiny charms.',
      keywords: 'btwidea, PineWhisper, New Year Wish Jar, small ideas, creative experiments, no-login, Christmas tree, wish jar',
    },
    ui: {
      skip: 'Skip to main content',
      primaryNavLabel: 'Primary navigation',
      projectsNav: 'Projects',
      guideNav: 'Small guide',
      languageLabel: 'Change language',
      pineWhisperNav: 'Open PineWhisper',
      newTab: 'opens in a new tab',
      homeLabel: 'btwidea home',
      valuesLabel: 'Three small principles',
      externalLinkLabel: 'Open PineWhisper in a new tab',
    },
    hero: {
      kicker: 'btwidea.com / A SMALL IDEA GREENHOUSE',
      title: ['Small ideas,', 'carefully grown.'],
      lede:
        'btwidea.com is a light-footed idea greenhouse: no-login toys and useful little tools, made along the way. A link, a few seconds, and a little curiosity are all it takes.',
      primaryCta: 'Visit PineWhisper',
      secondaryCta: 'See what is growing',
      micro: ['No account', 'No install', 'Just open'],
      art: {
        headLabel: 'BTWIDEA / IDEA INDEX',
        volume: 'VOL. 01',
        title: ['The little', 'index.'],
        subtitle: 'A small, living index of things worth trying.',
        items: [
          {
            number: '01',
            name: 'PineWhisper',
            description: 'A tree that keeps secrets',
            state: 'Live',
            status: 'live',
          },
          {
            number: '02',
            name: 'New Year Wish Jar',
            description: 'A wish folded into the first light of 2027',
            state: 'Live',
            status: 'live',
          },
          {
            number: '03',
            name: 'A quiet little idea',
            description: 'Maybe the one you bring',
            state: 'Open',
            status: 'open',
          },
        ],
        foot: 'Grown from curiosity',
        sideNote: 'IDEAS / IN PROGRESS',
      },
    },
    principles: [
      {
        number: '01',
        title: 'No accounts',
        description: 'No sign-up forms, no next steps.',
      },
      {
        number: '02',
        title: 'Small, not slight',
        description: 'One idea, finished with care.',
      },
      {
        number: '03',
        title: 'Made to pass on',
        description: 'Good little things deserve a next person.',
      },
    ],
    projects: {
      eyebrow: 'PROJECTS / NOW GROWING',
      title: ['Two have grown.', 'Room for what sprouts next.'],
      note:
        'Lightweight does not mean half-finished. Every project starts with one clear little idea, and keeps going until it genuinely works.',
      featured: {
        number: 'NO. 001',
        eyebrow: 'Featured project',
        live: 'LIVE',
        name: 'PineWhisper',
        tagline: 'A tree that keeps secrets.',
        description:
          'In ten seconds, grow a little illustrated pine. Send it to friends and ask them to hang a charm and leave one whispered note. Every note stays sealed until Christmas morning, 25 December 2026.',
        features: [
          {
            number: '01',
            title: 'No-login tree',
            description: 'No email, no password. Your tree exists in ten seconds.',
          },
          {
            number: '02',
            title: 'Charms & whispers',
            description: 'Friends hang a little charm and leave a note only you can read.',
          },
          {
            number: '03',
            title: 'Sealed until Christmas',
            description: 'Every whisper stays closed until 25 December 2026.',
          },
          {
            number: '04',
            title: 'GIF & poster sharing',
            description: 'Take home a snowy GIF or a portrait poster of your tree.',
          },
        ],
        cta: 'Grow a tree',
        micro: 'No account · Free to try · Ten seconds',
        newTab: 'opens PineWhisper in a new tab',
        imageAlt: 'A softly lit illustrated Christmas tree covered in tiny charms.',
        imageCaption: 'A sample tree · 8 friends, 8 sealed whispers',
        sealLabel: 'Sealed until',
      },
      cardLabel: 'Next PoCs',
      cards: [
        {
          number: 'NO. 002',
          eyebrow: 'Live',
          title: 'New Year Wish Jar',
          project: 'wishjar',
          description:
            'Fold tonight’s wish into paper and tuck it into a jar for 2027. No sign-up, no email; it opens with the first light of the new year.',
          state: 'Live · Free to use',
          status: 'live',
          art: 'jar',
          action: {
            label: 'Open the wish jar',
            href: SITE.wishJarUrl,
            external: true,
          },
        },
        {
          number: 'NO. 003',
          eyebrow: 'Open slot',
          title: 'The next one could be yours',
          description:
            'Got a tiny idea — small enough to explain in one sentence, too good not to try? Send it over. It might be the next thing we grow.',
          state: 'An open seat, always',
          status: 'open',
          art: 'sprout',
          action: {
            label: 'Start a conversation',
            href: 'mailto:hello@btwidea.com',
          },
        },
      ],
    },
    guide: {
      eyebrow: 'GUIDE / THE SMALL PRINT',
      title: ['Come a little closer.', 'See how it works.'],
      description:
        'A short, unhurried guide to what this is, why there are no logins, and where one project ends and another begins.',
      contactLead: 'Still curious?',
      contactCta: 'Ask me anything',
      faqs: [
        {
          question: 'What is btwidea.com?',
          answer:
            'btwidea.com is a small idea greenhouse — and the front door to what grows inside. From time to time it introduces no-login toys and useful little tools, each a complete little world of its own.',
        },
        {
          question: 'Do I need an account to use these projects?',
          answer:
            'No. The projects here are designed to open without an account or password. If a particular experience needs to save something you make, that project explains exactly how on its own page.',
        },
        {
          question: 'Do the projects share data with each other?',
          answer:
            'They do not. Each project lives on its own subdomain with its own data boundary, like separate little shops on the same street. The homepage only introduces and points to them; your content is not carried from one project to another.',
        },
        {
          question: 'Does the homepage collect my data?',
          answer:
            'The homepage requires no login and has no cross-project accounts. It uses PVUV for page-view analytics to understand traffic. PVUV may store a random visitor identifier in cookies or local storage. Individual projects process their own operational data as described on their pages.',
        },
        {
          question: 'When will something new appear?',
          answer:
            'There is no fixed schedule: when an idea is ready, it goes live. To suggest an idea, or simply ask what is sprouting next, write to hello@btwidea.com.',
        },
      ],
    },
    footer: {
      tagline: 'Light ideas, carefully grown.',
      contactLead: 'Got a seed?',
      contactText: 'Drop it in the inbox. Let’s see what grows.',
      backTop: 'Back to top',
      privacy: 'Privacy',
      terms: 'Terms',
      legalLabel: 'Legal',
      note: 'Independent little worlds · Kept curious',
      copyright: '© {year} btwidea.com',
    },
    faqPageName: 'btwidea — a small guide',
    projectsListName: 'Projects incubated by btwidea',
  },
};

export const getLocale = (code) => LOCALES[code];
