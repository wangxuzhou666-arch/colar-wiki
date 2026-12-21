// 新站（comic corner）的分区结构与页面文案，中英双语。
// 长文仍在 /wiki/*.md；这里只放封面和分区页用的短文案与关键词。
// 改动事实性内容时，先改 wiki 正文，再同步这里的摘要。数字都要能在 wiki 原文里找到。

// 人物图：都按高 1100 导出，透明底。
// scale 是相对站立姿势的显示比例：盘腿坐的 build 头更大，缩小后身形才和其他姿势一致。
export const ART = {
  hello: { src: "/corner/colar-hello.webp", w: 464, h: 1100 },
  about: { src: "/corner/colar-about.webp", w: 418, h: 1100 },
  build: { src: "/corner/colar-build.webp", w: 780, h: 1100, scale: 0.62 },
  experience: { src: "/corner/colar-experience.webp", w: 461, h: 1100 },
  grad: { src: "/corner/colar-grad.webp", w: 474, h: 1100 },
  check: { src: "/corner/colar-check.webp", w: 503, h: 1100 },
  socials: { src: "/corner/colar-socials.webp", w: 613, h: 1100 },
  cook: { src: "/corner/colar-cook.webp", w: 593, h: 1100 },
  fabric: { src: "/corner/colar-fabric.webp", w: 469, h: 1100 },
  lost: { src: "/corner/colar-lost.webp", w: 586, h: 1100 },
};

export const SECTIONS = [
  { key: "about", num: "i", art: "about", en: "About", zh: "简介" },
  { key: "works", num: "ii", art: "build", en: "Works", zh: "作品" },
  { key: "experience", num: "iii", art: "experience", en: "Experience", zh: "经历" },
  { key: "education", num: "iv", art: "grad", en: "Education", zh: "教育" },
  { key: "research", num: "v", art: "check", en: "Research", zh: "研究与开源" },
  { key: "socials", num: "vi", art: "socials", en: "Socials", zh: "社交" },
];

// 详情页按 slug 归到分区，决定顶栏高亮和面包屑。
export const SLUG_SECTION = {
  Colar_Wang: "about",
  Tela: "works",
  KitchenSurvivor: "works",
  AgentConfig: "works",
  ByteDance_TikTok_internship: "experience",
  China_Galaxy_Securities: "experience",
  CITIC_Futures: "experience",
  China_International_Capital_Corporation: "experience",
  University_of_Pennsylvania: "education",
  University_of_Nottingham: "education",
};

// 详情页配图：默认用所属分区的人物，个别条目换成更贴切的姿势。
export const SLUG_ART = { Tela: "fabric", KitchenSurvivor: "cook" };

export const UI = {
  en: {
    hello: "Hello, I'm",
    name: "Colar Wang",
    bubble: "I build AI products. Then I check the numbers.",
    peek: {
      about: "The short version",
      works: "Things I've built",
      experience: "Where I've been",
      education: "Where I studied",
      research: "Papers and pull requests",
      socials: "Come say hi",
    },
    lede: {
      about: "The short version.",
      works: "Products I've built and shipped.",
      experience: "From Shanghai to the UK to the US: where I studied and worked, in order.",
      education: "Where I studied.",
      research: "Course research and open-source fixes.",
      socials: "Find me here.",
    },
    back: "Back to the cover",
    menu: "Sections",
    langSwitch: "中文",
    skip: "Skip to content",
    readMore: "Read the full story",
    fullBio: "Read the full biography",
    resume: "Résumé (PDF)",
    footer: "Colar Wang, 2026",
  },
  zh: {
    hello: "你好，我是",
    name: "Colar Wang",
    bubble: "我做 AI 产品，也会先核对数字。",
    peek: {
      about: "先认识一下",
      works: "我做过的产品",
      experience: "我走过的路",
      education: "我读过的学校",
      research: "论文和代码贡献",
      socials: "来打个招呼",
    },
    lede: {
      about: "先认识一下。",
      works: "我做过、上线过的产品。",
      experience: "从上海到英国再到美国：读书和工作，按时间排。",
      education: "我读过的学校。",
      research: "课程研究和开源贡献。",
      socials: "在这些地方找到我。",
    },
    back: "回到封面",
    menu: "分区",
    langSwitch: "EN",
    skip: "跳到正文",
    readMore: "阅读全文",
    fullBio: "阅读完整简介",
    resume: "简历（PDF，英文）",
    footer: "Colar Wang，2026",
  },
};

export const ABOUT = {
  en: {
    // 一句一行。[方括号] 是链到作品页的文字，{花括号} 里的词组不在中间断行。
    line: ["Co-founder of [Tela] and a {Systems Engineering} student at Penn.", "I started in {financial mathematics} and {quantitative research}."],
    tags: ["AI products", "Agent harnesses", "Evaluation", "Financial mathematics", "Quant research"],
    facts: [
      ["Now", "Co-founder of Tela, leading product and engineering"],
      ["Studying", "MSE Systems Engineering, Penn, graduating May 2027"],
      ["Based in", "United States"],
      ["Previously", "TikTok, China Galaxy Securities, CITIC Futures, CICC"],
    ],
    photosLabel: "Photos",
  },
  zh: {
    line: ["[Tela（织锦）]联合创始人，{宾大系统工程硕士}在读。", "从{金融数学}和{量化研究}起步。"],
    tags: ["AI 产品", "智能体工程", "评测", "金融数学", "量化研究"],
    facts: [
      ["现在", "Tela 联合创始人，负责产品和工程"],
      ["在读", "宾大系统工程硕士，2027 年 5 月毕业"],
      ["常驻", "美国"],
      ["曾在", "TikTok、银河证券、中信期货、中金公司"],
    ],
    photosLabel: "照片",
  },
  // 生活的几面：风景、旅行和做菜穿插着放，九张排成三排。图注不写地点和年份；阿尔卑斯那张沿用 wiki 已公开的图注。
  // 社交页的旅行分格用的是另外几张，这里不重复。
  photos: [
    { src: "/corner/photos/life-lighthouse.webp", w: 724, h: 1086, en: "Lighthouse", zh: "灯塔" },
    { src: "/corner/photos/food-sushi.webp", w: 1086, h: 724, en: "Homemade sushi", zh: "自己做的寿司" },
    { src: "/corner/photos/life-aurora.webp", w: 825, h: 1100, en: "Northern lights", zh: "极光" },
    { src: "/corner/photos/life-alps.webp", w: 758, h: 1100, en: "Swiss Alps, 2025", zh: "阿尔卑斯山，2025" },
    { src: "/corner/photos/life-glacier.webp", w: 724, h: 1086, en: "Inside a glacier", zh: "冰川里面" },
    { src: "/corner/photos/food-wellington-whole.webp", w: 1086, h: 724, en: "Homemade Wellington", zh: "自己做的惠灵顿" },
    { src: "/corner/photos/life-dome.webp", w: 724, h: 1086, en: "Under the dome", zh: "大教堂穹顶下" },
    { src: "/corner/photos/life-dusk.webp", w: 1100, h: 733, en: "Old town at dusk", zh: "老城黄昏" },
    { src: "/corner/photos/life-clocktower.webp", w: 724, h: 1086, en: "By the clock tower", zh: "钟楼下" },
  ],
};

// 作品页：左侧清单悬浮锁定，右侧舞台换成对应的 demo。pose 是锁定时分区头像换成的姿势。
export const WORKS = [
  {
    key: "tela",
    slug: "Tela",
    pose: "fabric",
    demo: "tela",
    logo: "/tela-logo.png",
    links: [{ href: "https://tela.workplay.pro/", en: "Website", zh: "官网" }],
    en: {
      name: "Tela",
      line: "An AI workspace for apparel manufacturers.",
      meta: "Co-founder, 2026 to now",
      tags: ["Cited answers", "Numbers checked first", "Role-based masking", "Factory pilot"],
      stats: [
        ["65.0% → 86.2%", "answers with full sources"],
        ["55.0% vs 42.5%", "τ²-bench fabric tasks, against a bare agent"],
      ],
    },
    zh: {
      name: "Tela（织锦）",
      line: "服装制造商的 AI 工作台。",
      meta: "联合创始人，2026 年至今",
      tags: ["回答附出处", "数字先核对", "按角色遮蔽", "工厂试点"],
      stats: [
        ["65.0% → 86.2%", "回答附完整出处的比例"],
        ["55.0% vs 42.5%", "τ²-bench 面料任务通过率，对比裸智能体"],
      ],
    },
  },
  {
    key: "agent2b",
    slug: null,
    pose: "build",
    demo: "agent2b",
    logo: null,
    links: [{ href: "https://github.com/wangxuzhou666-arch/Agent2B", en: "GitHub", zh: "GitHub" }],
    en: {
      name: "Agent2B",
      line: "A runnable reference for agents in enterprise software.",
      meta: "Open source, Apache-2.0",
      tags: ["Fixed flows", "Bounded exploration", "Human approval", "Audit trail"],
      stats: [],
    },
    zh: {
      name: "Agent2B",
      line: "企业软件里智能体的可运行参考架构。",
      meta: "开源，Apache-2.0",
      tags: ["固定流程", "有边界的探索", "写操作人工批准", "审计留痕"],
      stats: [],
    },
  },
  {
    key: "kitchen",
    slug: "KitchenSurvivor",
    pose: "cook",
    demo: "fridge",
    logo: "/kitchensurvivor-icon.jpg",
    links: [{ href: "https://apps.apple.com/app/id6757759255", en: "App Store", zh: "App Store" }],
    en: {
      name: "KitchenSurvivor",
      line: "A cooking app for international students.",
      meta: "Founder, 2025 to 2026",
      tags: ["Built alone", "Live in four weeks", "Fridge from receipts", "Personal recipes"],
      stats: [
        ["2,540", "downloads"],
        ["100+", "daily active users"],
      ],
    },
    zh: {
      name: "云端小灶",
      line: "给留学生的做饭应用。",
      meta: "创始人，2025 至 2026 年",
      tags: ["一个人开发", "四周上线", "扫小票记冰箱", "个性化菜谱"],
      stats: [
        ["2,540", "下载量"],
        ["100+", "日活用户"],
      ],
    },
  },
  {
    // 塔台：GitHub 上的开源项目 flightstrip。文案和前两张图来自 Colar 发 LinkedIn 时整理的说法，三张图都是项目自带的样例数据。
    key: "flightstrip",
    slug: null,
    pose: "build",
    demo: "slides",
    slides: [
      {
        key: "strip",
        src: "/corner/flightstrip/strip.webp",
        w: 1200,
        h: 1200,
        en: {
          tab: "One strip",
          alt: "Thousands of log lines from many sessions flowing into one strip: Migrate auth to OAuth2, 2 of 5 goals done, waiting on your answer, 88K context, needs you for 7 minutes",
          note: "Thousands of lines. One strip. Each session folds into four things: its goals, its progress, the context it has used and whether it needs you. Sample data.",
        },
        zh: {
          tab: "一张纸条",
          alt: "许多 session 的几千行输出汇成一张纸条：迁移登录到 OAuth2，5 个目标做完 2 个，在等你回答，上下文 88K，已经等你 7 分钟",
          note: "几千行输出，收成一张纸条：要做成什么、做到哪了、上下文用了多少、要不要你出手。样例数据。",
        },
      },
      {
        key: "memory",
        src: "/corner/flightstrip/memory.webp",
        w: 898,
        h: 1128,
        en: {
          tab: "Memory",
          alt: "Memory ranking: Visual Studio Code 3.4 GB, Claude sessions 2.4 GB, Google Chrome 2.1 GB, a playwright run started by a session 1.6 GB with Pause and End buttons",
          note: "Which session is eating your memory? A ranking of what holds your RAM, with the Claude Code session behind every job. Pause a test run and the session keeps running. Sample data.",
        },
        zh: {
          tab: "内存排行",
          alt: "内存排行：Visual Studio Code 3.4 GB，Claude sessions 2.4 GB，Google Chrome 2.1 GB，某个 session 起的 playwright 测试 1.6 GB，带暂停和结束按钮",
          note: "哪个 session 在吃内存？按占用把程序排出来，每个后台任务都标出是哪个 Claude Code session 起的。暂停一次测试，session 照常跑。样例数据。",
        },
      },
      {
        key: "board",
        src: { en: "/corner/flightstrip/board-en.webp", zh: "/corner/flightstrip/board-zh.webp" },
        w: 1600,
        h: 1075,
        en: {
          tab: "The board",
          alt: "The flightstrip board with sample sessions: readings across the top, sessions as tiles grouped by project, a memory ranking on the right",
          note: "The whole board: one strip per Claude Code session, grouped by project, with the memory ranking on the right. Sample data.",
        },
        zh: {
          tab: "整个看板",
          alt: "flightstrip 看板（样例数据）：顶上一排全局读数，session 按项目分组排成格子，右边是内存排行",
          note: "整个看板：每个 Claude Code session 一张纸条，按项目分组，右边是内存排行。样例数据。",
        },
      },
    ],
    logo: "/corner/flightstrip/logo.svg",
    links: [
      { href: "https://wangxuzhou666-arch.github.io/flightstrip/", en: "Live demo", zh: "在线演示" },
      { href: "https://github.com/wangxuzhou666-arch/flightstrip", en: "GitHub", zh: "GitHub" },
    ],
    en: {
      name: "flightstrip",
      line: "Thousands of lines of agent output, one strip per session.",
      meta: "Open source, MIT, 2026",
      tags: ["Goals", "Progress", "Context", "Status", "Memory ranking"],
      stats: [],
    },
    zh: {
      name: "塔台",
      line: "几千行智能体输出，每个 session 收成一张纸条。",
      meta: "开源项目 flightstrip，MIT，2026 年",
      tags: ["目标", "进度", "上下文", "状态", "内存排行"],
      stats: [],
    },
  },
];

// 按时间先后排列，渲染成一条路径。line 是这一站最想让人记住的一句。
// 经历页是一条按时间走的路：上海出生，英国读本科，国内三段实习，美国读硕士，TikTok。
// logo 为空的站显示定位针。出生地只写到城市（Colar 2026-12-21 要求加上），不写出生日期。
export const EXPERIENCE = [
  {
    slug: "Colar_Wang",
    logo: null,
    en: {
      name: "Shanghai, China",
      role: "Born here",
      when: "Where it started",
      tags: ["Hometown", "Secondary school"],
      line: "Born in Shanghai and finished secondary school there, then left for the UK.",
    },
    zh: {
      name: "中国上海",
      role: "出生的地方",
      when: "一切从这里开始",
      tags: ["家乡", "中学"],
      line: "在上海出生，在上海读完中学，然后去英国读本科。",
    },
  },
  {
    slug: "University_of_Nottingham",
    logo: "/nottingham-shield.webp",
    en: {
      name: "University of Nottingham",
      role: "BSc (Hons), Financial Mathematics",
      when: "2022 to 2025, UK",
      tags: ["Financial mathematics", "Scholarship"],
      line: "Moved to the UK for my undergraduate degree, with an International Orientation Scholarship awarded to about the top 5% of international applicants.",
    },
    zh: {
      name: "诺丁汉大学",
      role: "金融数学理学学士（荣誉）",
      when: "2022 至 2025 年，英国",
      tags: ["金融数学", "奖学金"],
      line: "去英国读本科，获国际预科奖学金，授予约前 5% 的国际申请者。",
    },
  },
  {
    slug: "China_International_Capital_Corporation",
    logo: "/cicc-logo.png",
    en: {
      name: "CICC",
      role: "Investment Bank Intern",
      when: "Summer 2023, Shanghai",
      tags: ["Semiconductors", "Market analysis", "IPO prospectus"],
      line: "Analysed the semiconductor market and helped prepare an IPO prospectus.",
    },
    zh: {
      name: "中金公司",
      role: "投行实习生",
      when: "2023 年夏，上海",
      tags: ["半导体", "行业分析", "IPO 招股书"],
      line: "做半导体行业分析，参与 IPO 招股书准备。",
    },
  },
  {
    slug: "CITIC_Futures",
    logo: "/citic-logo.png",
    en: {
      name: "CITIC Futures",
      role: "Futures Department Intern",
      when: "Winter 2023 to 2024",
      tags: ["Equity research", "Hygon", "Three-stage DCF"],
      line: "My three-stage DCF valued the chip designer Hygon nearly 70% below its market price.",
    },
    zh: {
      name: "中信期货",
      role: "期货部实习生",
      when: "2023 至 2024 年冬",
      tags: ["个股研报", "海光信息", "三阶段 DCF"],
      line: "三阶段 DCF 给芯片设计公司海光信息的估值，比市价低近 70%。",
    },
  },
  {
    slug: "China_Galaxy_Securities",
    logo: "/galaxy-logo.png",
    en: {
      name: "China Galaxy Securities",
      role: "Quantitative Research Intern",
      when: "Summer 2024, Shanghai",
      tags: ["Execution algorithms", "About 40,000 orders", "Controlled comparison"],
      line: "A 0.38% cost advantage reversed once I controlled for order size, volatility and spread.",
    },
    zh: {
      name: "银河证券",
      role: "量化研究实习生",
      when: "2024 年夏，上海",
      tags: ["执行算法", "约 4 万笔订单", "控制变量对比"],
      line: "控制订单规模、波动率和价差之后，0.38% 的表面成本优势反转了。",
    },
  },
  {
    slug: "University_of_Pennsylvania",
    logo: "/upenn-shield.png",
    en: {
      name: "University of Pennsylvania",
      role: "MSE, Systems Engineering",
      when: "September 2025 to May 2027, Philadelphia",
      tags: ["Applied machine learning", "Deep generative models"],
      line: "Moved to the US for a master's in Systems Engineering, with courses in applied machine learning and deep generative models.",
    },
    zh: {
      name: "宾夕法尼亚大学",
      role: "系统工程硕士",
      when: "2025 年 9 月至 2027 年 5 月，费城",
      tags: ["应用机器学习", "深度生成模型"],
      line: "来美国读系统工程硕士，课程里有应用机器学习和深度生成模型。",
    },
  },
  {
    slug: "ByteDance_TikTok_internship",
    logo: "/bytedance-logo.png",
    en: {
      name: "TikTok",
      role: "AI Product Intern, Platform Responsibility",
      when: "May to August 2026, San Jose",
      tags: ["LLM evaluation", "Protecting minors", "Prompt testing"],
      line: "Worked on evaluating and improving the language models TikTok uses to protect minors.",
    },
    zh: {
      name: "TikTok",
      role: "AI 产品实习生，平台责任部门",
      when: "2026 年 5 至 8 月，圣何塞",
      tags: ["大模型评测", "未成年人保护", "提示词测试"],
      line: "负责 TikTok 未成年人保护所用大模型的评估与优化。",
    },
  },
];

// continued：还在读，卡片角上放「未完待续」；photos：两张以上时交替淡入淡出。
export const EDUCATION = [
  {
    slug: "University_of_Pennsylvania",
    logo: "/upenn-shield.png",
    continued: { en: "To be continued", zh: "未完待续" },
    photos: null,
    en: {
      name: "University of Pennsylvania",
      role: "MSE, Systems Engineering",
      when: "September 2025 to May 2027",
      tags: ["Applied machine learning", "Deep generative models", "Data analysis for marketing decisions", "Engineering entrepreneurship"],
      note: null,
    },
    zh: {
      name: "宾夕法尼亚大学",
      role: "系统工程硕士",
      when: "2025 年 9 月至 2027 年 5 月（预计）",
      tags: ["应用机器学习", "深度生成模型", "营销决策数据分析", "工程创业"],
      note: null,
    },
  },
  {
    slug: "University_of_Nottingham",
    logo: "/nottingham-shield.webp",
    continued: null,
    // 毕业照两张交替淡入淡出（Colar 2026-12-21 发来）。图注不写地点和年份。
    photos: [
      { src: "/corner/photos/grad-nottingham-1.webp", w: 724, h: 1086, en: "Graduation day, cap in the air", zh: "毕业那天，学士帽抛上天" },
      { src: "/corner/photos/grad-nottingham-2.webp", w: 724, h: 1086, en: "Graduation day, reaching for the cap", zh: "毕业那天，伸手去接学士帽" },
    ],
    photosCap: { en: "Graduation day", zh: "毕业那天" },
    en: {
      name: "University of Nottingham",
      role: "BSc (Hons), Financial Mathematics",
      when: "2022 to 2025",
      tags: ["Financial mathematics"],
      note: "International Orientation Scholarship, awarded to about the top 5% of international applicants.",
    },
    zh: {
      name: "诺丁汉大学",
      role: "金融数学理学学士（荣誉）",
      when: "2022 至 2025 年",
      tags: ["金融数学"],
      note: "获国际预科奖学金，授予约前 5% 的国际申请者。",
    },
  },
];

// 研究与开源：每行一个大数字，悬浮锁定后显示在右侧。
export const RESEARCH = [
  {
    key: "sd",
    group: "research",
    big: "61%",
    href: { en: "/wiki/University_of_Pennsylvania/", zh: "/zh/wiki/University_of_Pennsylvania/" },
    fig: { src: "/corner/research/sd.webp", w: 1400, h: 1175, en: "Five kinds of edit. Rows from the top: the source image, DDIM+P2P, DI+P2P, and DI+P2P with depth.", zh: "五类编辑。从上到下：原图、DDIM+P2P、DI+P2P、DI+P2P 加深度。" },
    en: {
      name: "Text-guided image editing with Stable Diffusion",
      when: "Penn, December 2026",
      cap: "less unwanted background change, on 86 test images with a background",
      tags: ["DDIM inversion", "Prompt-to-Prompt", "Direct Inversion"],
      cta: "Read more",
    },
    zh: {
      name: "Stable Diffusion 文字引导图像编辑",
      when: "宾大，2026 年 12 月",
      cap: "在 86 张带背景的测试图上，背景的意外改动减少",
      tags: ["DDIM 反演", "Prompt-to-Prompt", "Direct Inversion"],
      cta: "了解更多",
    },
  },
  {
    key: "img2gps",
    group: "research",
    big: "29.7%",
    href: { en: "/papers/img2gps-localization.pdf", zh: "/papers/img2gps-localization.pdf" },
    fig: { src: "/corner/research/img2gps.webp", w: 789, h: 711, en: "Where the dataset photos were taken, around Penn Engineering. Map data © OpenStreetMap contributors.", zh: "数据集照片的拍摄位置，在宾大工程学院一带。地图数据 © OpenStreetMap 贡献者。" },
    en: {
      name: "Campus-scale Img2GPS localization",
      when: "Penn, 2025",
      cap: "lower localization error, for campus navigation",
      tags: ["Image to GPS", "Campus navigation"],
      cta: "Report (PDF)",
    },
    zh: {
      name: "校园级图像定位 Img2GPS",
      when: "宾大，2025 年",
      cap: "定位误差降低，用于校园导航",
      tags: ["图像到 GPS", "校园导航"],
      cta: "报告（PDF）",
    },
  },
  {
    key: "crypto",
    group: "research",
    big: "1.3",
    href: { en: "/papers/crypto-portfolio-optimizer.pdf", zh: "/papers/crypto-portfolio-optimizer.pdf" },
    fig: { src: "/corner/research/crypto.webp", w: 1400, h: 823, en: "Aptos over a year, with a 30-day price forecast and its confidence interval.", zh: "Aptos 一年的价格，加上 30 天预测和置信区间。" },
    en: {
      name: "AI-driven crypto portfolio optimizer",
      when: "Nottingham, 2024 to 2025",
      cap: "simulated Sharpe ratio in backtest, across 17 crypto assets",
      tags: ["Deep learning", "Portfolio allocation"],
      cta: "Report (PDF)",
    },
    zh: {
      name: "AI 驱动的加密资产组合优化",
      when: "诺丁汉，2024 至 2025 年",
      cap: "回测中的模拟夏普比率，覆盖 17 种加密资产",
      tags: ["深度学习", "资产配置"],
      cta: "报告（PDF）",
    },
  },
  {
    key: "openhands",
    group: "oss",
    big: "#6451",
    href: { en: "https://github.com/OpenHands/software-agent-sdk/pull/6451", zh: "https://github.com/OpenHands/software-agent-sdk/pull/6451" },
    en: {
      name: "OpenHands agent SDK",
      when: "Merged, November 2026",
      cap: "keeps the indentation and final newline of multiline file edits from models without native function calling",
      tags: ["Agent SDK", "Tool-call parsing"],
      cta: "Pull request",
    },
    zh: {
      name: "OpenHands agent SDK",
      when: "已合并，2026 年 11 月",
      cap: "修复不支持原生函数调用的模型做多行文件编辑时，丢失缩进和末尾换行的问题",
      tags: ["Agent SDK", "工具调用解析"],
      cta: "查看 PR",
    },
  },
  {
    key: "slime",
    group: "oss",
    big: "#2521",
    href: { en: "https://github.com/THUDM/slime/pull/2521", zh: "https://github.com/THUDM/slime/pull/2521" },
    en: {
      name: "THUDM slime",
      when: "Open pull request, November 2026",
      cap: "stops a patch fallback from reverting hunks that were already applied, a bug that gave correct fixes zero reward",
      tags: ["RL training", "Reward bug"],
      cta: "Pull request",
    },
    zh: {
      name: "THUDM slime",
      when: "PR 审核中，2026 年 11 月",
      cap: "修复补丁回退会撤销已应用改动的问题，这个 bug 曾让正确的修复拿到零奖励",
      tags: ["强化学习训练", "奖励 bug"],
      cta: "查看 PR",
    },
  },
];

export const RESEARCH_GROUPS = {
  research: { en: "Research", zh: "研究" },
  oss: { en: "Open source", zh: "开源" },
};

// href 为 null 的账号还没拿到主页链接，卡片只显示名字。
export const SOCIALS = [
  { key: "x", name: "X", handle: "@colar_wang", href: "https://x.com/colar_wang" },
  { key: "instagram", name: "Instagram", handle: "@coca__colar", href: "https://www.instagram.com/coca__colar/" },
  // 签名取自 Colar 的小红书主页（2026-12-21 确认放上来）；英文页用译文。
  // 中文里的 \u200b 是零宽空格：放不下一行时只在「立志成为」后面断开，不会把「厨」单独甩到下一行。
  {
    key: "xhs",
    name: { en: "RedNote", zh: "小红书" },
    handle: "Colar",
    note: { en: "Aspiring to be Philadelphia's number one private chef", zh: "立志成为\u200b费城第一私厨" },
    href: "https://www.rednote.com/user/profile/673b598b000000001c01b348",
  },
  { key: "linkedin", name: "LinkedIn", handle: "in/xuzhou-wang", href: "https://www.linkedin.com/in/xuzhou-wang/" },
  { key: "github", name: "GitHub", handle: "wangxuzhou666-arch", href: "https://github.com/wangxuzhou666-arch" },
  { key: "email", name: { en: "Email", zh: "邮箱" }, handle: "xuzhou.wang.upenn@gmail.com", href: "mailto:xuzhou.wang.upenn@gmail.com", copy: true },
  { key: "resume", name: { en: "Résumé", zh: "简历" }, handle: "PDF", href: "/Colar_Wang_Resume.pdf" },
];

export const SOCIAL_UI = {
  en: { copy: "Click to copy", copied: "Copied", repos: "On GitHub", allRepos: "All repositories", travel: "Out and about", moreIg: "More on Instagram" },
  zh: { copy: "点击复制", copied: "已复制", repos: "GitHub 上的项目", allRepos: "全部仓库", travel: "出去走走", moreIg: "更多照片在 Instagram" },
};

// 社交页的旅行照片，排成一条漫画分格。图注同样不写地点和年份。
export const TRAVEL = [
  { src: "/corner/photos/life-lake.webp", w: 886, h: 886, en: "Lakeside", zh: "湖边" },
  { src: "/corner/photos/life-river.webp", w: 665, h: 1182, en: "By the river", zh: "河边" },
  { src: "/corner/photos/life-boat.webp", w: 768, h: 1024, en: "On the boat", zh: "船上" },
  { src: "/corner/photos/life-bridge.webp", w: 724, h: 1086, en: "Under the bridge", zh: "桥下" },
  { src: "/corner/photos/life-cart.webp", w: 768, h: 1024, en: "Go-kart", zh: "卡丁车" },
];

// 照 GitHub 主页 README 已公开列出的项目。
export const REPOS = [
  {
    name: "Agent2B",
    href: "https://github.com/wangxuzhou666-arch/Agent2B",
    en: "A runnable reference for agents in enterprise software: shared permissions, human approval for writes, an audit trail.",
    zh: "企业软件里智能体的可运行参考：固定流程和探索共用一套权限，写操作由人批准，动作留审计。",
  },
  {
    name: "house-rules",
    href: "https://github.com/wangxuzhou666-arch/house-rules",
    en: "Turns what a code reviewer keeps finding into versioned rules for my coding agent.",
    zh: "把代码审查反复发现的问题，变成编程智能体要遵守的、有版本的规则。",
  },
  {
    name: "flightstrip",
    href: "https://github.com/wangxuzhou666-arch/flightstrip",
    en: "One strip per Claude Code session: what it's trying to do, how far it got, and whether it needs me.",
    zh: "每个 Claude Code 会话一条进程条：在做什么、做到哪、要不要我出手。",
  },
  {
    name: "catalog-sync",
    href: "https://github.com/wangxuzhou666-arch/catalog-sync",
    en: "Brings authorized external data into your own platform: collect, clean, normalize and load.",
    zh: "把有授权的外部数据接进自己的平台：采集、清洗、规范化、入库。",
  },
];

export const GITHUB_HOME = "https://github.com/wangxuzhou666-arch?tab=repositories";

export const homeHref = (lang) => (lang === "zh" ? "/zh/" : "/");
export const sectionHref = (key, lang) => (lang === "zh" ? `/zh/${key}/` : `/${key}/`);
export const wikiHref = (slug, lang) => (lang === "zh" ? `/zh/wiki/${slug}/` : `/wiki/${slug}/`);
// 双语字段取当前语言；纯字符串原样返回。
export const pick = (obj, lang) =>
  obj !== null && typeof obj === "object" ? obj[lang] ?? obj.en : obj;
