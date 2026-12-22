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
    bubble: "Half systems engineer, half product builder. Allergic to hand-wavy numbers.",
    peek: {
      about: "Agents by day, Beef Wellington by night.",
      works: "Ideas that made it out of my notes app.",
      experience: "Shanghai, the UK, then the US. Coffee in hand.",
      education: "Math in Nottingham, systems at Penn. The equations followed me.",
      research: "Where I show my work.",
      socials: "Happy to talk AI, products or what to cook tonight.",
    },
    back: "Back to the cover",
    menu: "Sections",
    langLabel: "Switch to Chinese",
    skip: "Skip to content",
    readMore: "Read the full story",
    fullBio: "The longer story",
    continued: "To be continued",
    resume: "Résumé (PDF)",
    footer: "Colar Wang, 2026",
  },
  zh: {
    hello: "你好，我是",
    name: "Colar Wang",
    bubble: "一半系统工程师，一半产品人。对拍脑袋的数字过敏。",
    peek: {
      about: "白天调 Agent，晚上烤惠灵顿。",
      works: "没烂在备忘录里的想法。",
      experience: "上海、英国、美国，一路咖啡续命。",
      education: "诺丁汉学数学，宾大学系统，公式一路跟着我。",
      research: "推导过程都摊在这儿。",
      socials: "聊 AI、聊产品，或者今晚做什么菜，都可以找我。",
    },
    back: "回到封面",
    menu: "分区",
    langLabel: "切换到英文",
    skip: "跳到正文",
    readMore: "阅读全文",
    fullBio: "说来话长",
    continued: "未完待续",
    resume: "简历（PDF，英文）",
    footer: "Colar Wang，2026",
  },
};

export const ABOUT = {
  en: {
    // 一句一行。[方括号] 是链到作品页的文字，{花括号} 里的词组不在中间断行。
    line: ["I used to model markets. Now I build {AI agents}.", "Co-founder of [Tela], {Systems Engineering} student at Penn, aspiring {private chef}."],
    facts: [
      ["Now", "Building Tela, leading product and engineering"],
      ["Studying", "MSE in Systems Engineering at Penn, class of 2027"],
      ["Based in", "Philadelphia, by way of Shanghai and the UK"],
      ["Previously", "TikTok, China Galaxy, CITIC Futures, CICC"],
    ],
    photosLabel: "Photos",
  },
  zh: {
    line: ["以前给市场建模，现在做 {AI Agent}。", "[Tela（织锦）]联合创始人，{宾大系统工程}在读，立志成为{费城第一私厨}。"],
    facts: [
      ["现在", "在做 Tela，负责产品和工程"],
      ["在读", "宾大系统工程硕士，2027 届"],
      ["常驻", "费城，从上海经英国一路过来"],
      ["曾在", "TikTok、银河证券、中信期货、中金"],
    ],
    photosLabel: "照片",
  },
  // 生活的几面：风景、旅行和做菜穿插着放，六张排成两排。最后一张是街舞的剧照，点进去是社交页的视频。地名按 Colar 2026-12-21 的要求写上，不写年份。
  // 社交页的旅行分格用的是另外几张，这里不重复。
  photos: [
    { src: "/corner/photos/life-lighthouse.webp", w: 724, h: 1086, en: "Lighthouse", zh: "灯塔" },
    { src: "/corner/photos/food-sushi.webp", w: 1086, h: 724, en: "Homemade sushi", zh: "自己做的寿司" },
    { src: "/corner/photos/life-alps.webp", w: 758, h: 1100, en: "Swiss Alps", zh: "瑞士阿尔卑斯山" },
    { src: "/corner/photos/food-wellington-whole.webp", w: 1086, h: 724, en: "Homemade Wellington", zh: "自己做的惠灵顿" },
    { src: "/corner/photos/life-dome.webp", w: 724, h: 1086, en: "Florence Cathedral", zh: "圣母百花大教堂" },
    {
      src: "/corner/photos/life-dance.webp",
      w: 720,
      h: 900,
      en: "Street dance",
      zh: "街舞",
      video: { section: "socials", hash: "#dance", en: "Street dance, watch the video", zh: "街舞，去看视频" },
    },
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
      pitch: "An AI workspace built on a manufacturer's own fabrics, styles, customers and orders: agents look up records, edit working files and inform season planning, with a source behind every answer. In pilot at a clothing manufacturer with more than 5,000 employees.",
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
      pitch: "建在服装厂自己的面料、款式、客户和订单之上的 AI 工作台：Agent 查记录、改工作文件、为季度企划提供依据，每条回答都附出处。目前在一家员工超过 5,000 人的服装制造商试点。",
      meta: "联合创始人，2026 年至今",
      tags: ["回答附出处", "数字先核对", "按角色遮蔽", "工厂试点"],
      stats: [
        ["65.0% → 86.2%", "回答附完整出处的比例"],
        ["55.0% vs 42.5%", "τ²-bench 面料任务通过率，对比裸 Agent"],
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
      pitch: "An open-source reference for adding agents to business systems: preconfigured workflows and bounded multi-turn tool use share one pipeline for permissions, validation, human approval and audit, and business tools connect as plugins.",
      meta: "Open source, Apache-2.0",
      tags: ["Fixed flows", "Bounded exploration", "Human approval", "Audit trail"],
      stats: [],
    },
    zh: {
      name: "Agent2B",
      line: "企业软件里 Agent 的可运行参考架构。",
      pitch: "把 Agent 接进企业系统的开源参考架构：预设流程和有边界的多轮工具调用共用一条权限、校验、人工批准和审计的管线，业务工具以插件方式接入。",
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
      pitch: "One question drives the loop: what can I eat tonight? Snap a receipt or a photo to stock the fridge, get step-by-step recipes from what is in it, cook, then share the dish with students from your school and city. Built for international students facing an unfamiliar fridge in an unfamiliar country.",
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
      pitch: "围绕「今晚吃什么」一个问题形成闭环：拍小票或照片记进冰箱，按冰箱里现有的东西出分步菜谱，做完把成品分享给同校同城的留学生。解决的是留学生在陌生国家打开陌生冰箱、不知道做什么的问题。",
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
          note: "Thousands of lines. One strip. Each session folds into four things: its goals, its progress, the context it has used and whether it needs you. Click any part of the strip to see what is behind it. Sample data.",
        },
        zh: {
          tab: "一张纸条",
          alt: "许多 session 的几千行输出汇成一张纸条：迁移登录到 OAuth2，5 个目标做完 2 个，在等你回答，上下文 88K，已经等你 7 分钟",
          note: "几千行输出，收成一张纸条：要做成什么、做到哪了、上下文用了多少、要不要你出手。点纸条上的任一格，看它背后是什么。样例数据。",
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
      pitch: "Run eight agents in parallel and you become the bottleneck: each session has its own goal and half-finished step, and finding out means opening every window and scrolling through thousands of lines. flightstrip folds each Claude Code session into one strip: what it is trying to do, how far it got and whether it needs you.",
      meta: "Open source, MIT, 2026",
      tags: ["Goals", "Progress", "Context", "Status", "Memory ranking"],
      stats: [],
    },
    zh: {
      name: "塔台",
      line: "几千行 Agent 输出，每个 session 收成一张纸条。",
      pitch: "同时开八个 Agent，瓶颈就变成了你：每个 session 各有目标、各有做到一半的步骤，想知道进展只能挨个窗口翻几千行输出。塔台把每个 Claude Code session 收成一张纸条：要做成什么、做到哪了、要不要你出手。",
      meta: "开源项目 flightstrip，MIT，2026 年",
      tags: ["目标", "进度", "上下文", "状态", "内存排行"],
      stats: [],
    },
  },
];

// 按时间先后排列，渲染成一条路径。line 是这一站最想让人记住的一句。
// 经历页是一条按时间走的路：上海出生，英国读本科，国内三段实习，美国读硕士，TikTok。
// 徽章是 logo；badge 为 "photo" 的站用照片铺满。出生地只写到城市（Colar 2026-12-21 要求加上），不写出生日期。
export const EXPERIENCE = [
  {
    slug: "Colar_Wang",
    // 小时候的照片，只裁头和肩膀，衣服上的校徽不露出来
    logo: "/corner/logos/shanghai-kid.webp",
    badge: "photo",
    en: {
      name: "Shanghai, China",
      role: "Born here",
      when: "Where it started",
      tags: ["Hometown", "Primary to high school"],
      line: "Born in Shanghai, where I went to primary, middle and high school before leaving for the UK.",
    },
    zh: {
      name: "中国上海",
      role: "出生的地方",
      when: "一切从这里开始",
      tags: ["家乡", "小学到高中"],
      line: "在上海出生，小学、初中、高中都在上海读，然后去英国读本科。",
    },
  },
  {
    slug: "University_of_Nottingham",
    logo: "/corner/logos/nottingham-mark.webp",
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
      line: "Analyzed the semiconductor market and helped prepare an IPO prospectus.",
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
      when: "September 2025 to May 2027 (expected)",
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
    logo: "/corner/logos/nottingham-mark.webp",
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

// 研究与开源：每行一个大数字，悬浮锁定后显示在右侧；how 是一句话讲清这个项目的核心做法。
// 说法都对得上报告：加密资产的报告里只有 LSTM，没有 XGBoost（XGBoost 用在银河证券的股票收益预测上）；
// 61% 量的是背景保真，报告明确不声称更贴合提示词，所以「贴合提示词」只写成目标。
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
      cap: "less change to the background the prompt never mentioned, on 86 test images",
      how: "Edit the photo by editing its prompt. I run Prompt-to-Prompt on Stable Diffusion with ControlNet, aiming for a result that follows the new prompt while everything else stays put.",
      tags: ["Prompt-to-Prompt", "ControlNet", "Direct Inversion"],
      cta: "Read more",
    },
    zh: {
      name: "Stable Diffusion 文字引导图像编辑",
      when: "宾大，2026 年 12 月",
      cap: "提示词没提到的背景，被误改的程度降低了（86 张测试图）",
      how: "改提示词，就能改图。用 Stable Diffusion 加 ControlNet 做 Prompt-to-Prompt 编辑，目标是成品尽量贴合提示词，没提到的地方保持不动。",
      tags: ["Prompt-to-Prompt", "ControlNet", "Direct Inversion"],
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
      how: "An LSTM forecasts returns, then mean-variance optimization turns the forecasts into portfolio weights.",
      tags: ["LSTM", "Portfolio allocation"],
      cta: "Report (PDF)",
    },
    zh: {
      name: "AI 驱动的加密资产组合优化",
      when: "诺丁汉，2024 至 2025 年",
      cap: "回测中的模拟夏普比率，覆盖 17 种加密资产",
      how: "先用 LSTM 预测收益，再用均值方差优化算出每种资产的配置比例。",
      tags: ["LSTM", "资产配置"],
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
  en: { copy: "Click to copy", copied: "Copied", repos: "On GitHub", allRepos: "All repositories", find: "Where to find me", travel: "Out and about", moreIg: "More on Instagram" },
  zh: { copy: "点击复制", copied: "已复制", repos: "GitHub 上的项目", allRepos: "全部仓库", find: "在这些地方找到我", travel: "出去走走", moreIg: "更多照片在 Instagram" },
};

// 背景音乐：Mazelo Nostra 的 Jazzy Funk。曲库索引写 CC BY-SA，音频文件里写 CC BY-NC-SA，按严的那个署名（Colar 2026-12-21 拍板）。
// Jamendo 上的曲目页和艺术家页已经下架，署名不放来源链接，只链授权条款。
export const BGM = {
  src: "/corner/audio/jazzy-funk.mp3",
  title: "Jazzy Funk",
  by: "Mazelo Nostra feat. Stepo Del Sol",
  license: "CC BY-NC-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-nc-sa/3.0/",
  // 原曲响度约 -11 LUFS，乘 0.25 落到约 -23 LUFS，当背景刚好。
  gain: 0.25,
};

export const SOUND_UI = {
  en: { off: "BGM: OFF", ready: "BGM: ON", on: "PLAYING", credit: "Music: “{title}” by {by}, " },
  zh: { off: "BGM：关", ready: "BGM：开", on: "播放中", credit: "音乐：《{title}》，{by}，" },
};

// 社交页最上面的街舞视频。lights 是舞台灯光的换色时间表 [秒, 背景墙的颜色]，画框的影子跟着它变。
export const DANCE = {
  src: "/corner/dance.mp4",
  poster: "/corner/dance-poster.webp",
  w: 1920,
  h: 1080,
  en: { title: "Street dance", label: "Colar dancing solo on stage while the lights change color" },
  zh: { title: "街舞", label: "Colar 在舞台上独舞，背景灯光不断换颜色" },
  lights: [
    [0, "#6a68b0"],
    [5.7, "#e7222e"],
    [9.5, "#c5a37a"],
    [12, "#e34256"],
    [14.9, "#cf7966"],
    [17.6, "#abb0a0"],
    [20.4, "#c49967"],
    [23.3, "#d4547a"],
    [26.2, "#ca837f"],
  ],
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
    zh: "企业软件里 Agent 的可运行参考：固定流程和探索共用一套权限，写操作由人批准，动作留审计。",
  },
  {
    name: "house-rules",
    href: "https://github.com/wangxuzhou666-arch/house-rules",
    en: "Turns what a code reviewer keeps finding into versioned rules for my coding agent.",
    zh: "把代码审查反复发现的问题，变成编程 Agent 要遵守的、有版本的规则。",
  },
  {
    name: "flightstrip",
    href: "https://github.com/wangxuzhou666-arch/flightstrip",
    en: "One strip per Claude Code session: what it's trying to do, how far it got, and whether it needs me.",
    zh: "每个 Claude Code session 一张纸条：要做成什么、做到哪了、要不要我出手。",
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
