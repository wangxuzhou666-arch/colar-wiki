// 作品页几个小 demo 的脚本和数据。
// Tela 回放用的是仿真客户 Mizuhane 的样例数据（见文件末尾 TELA_FLOW），全部是虚构的。

export const AGENT2B = {
  // 从 44 秒的原始录屏剪成 14.5 秒：提问、查表、人工批准、写入结果，部分片段加速。
  video: "/corner/agent2b-short.mp4",
  poster: "/corner/agent2b-short-poster.jpg",
  w: 1280,
  h: 720,
  en: {
    label: "Agent2B demo: a question, a table lookup, a write waiting for approval",
    note: "Recorded on the project's own synthetic data. Trimmed to 15 seconds, with some parts sped up.",
  },
  zh: {
    label: "Agent2B 演示：提问、查表、写操作等人批准",
    note: "录屏用的是项目自带的合成数据，剪成 15 秒，部分片段加速。",
  },
};

// 视频控制按钮的文字
export const VIDEO_UI = {
  en: { pause: "Pause video", play: "Play video", unmute: "Turn sound on", mute: "Turn sound off" },
  zh: { pause: "暂停视频", play: "播放视频", unmute: "打开声音", mute: "关闭声音" },
};

// ---------- 云端小灶：宣传片和 Colar 做的菜 ----------

export const KITCHEN_REEL = {
  video: { src: "/corner/kitchen-promo.mp4", poster: "/corner/kitchen-promo-poster.jpg", w: 540, h: 1170 },
  photos: [
    { src: "/corner/photos/food-wellington-pastry.webp", w: 1086, h: 724, en: "Beef Wellington, before the oven", zh: "惠灵顿牛排，进烤箱前" },
    { src: "/corner/photos/food-wellington-whole.webp", w: 1086, h: 724, en: "Beef Wellington, out of the oven", zh: "惠灵顿牛排，出炉" },
    { src: "/corner/photos/food-wellington.webp", w: 1026, h: 766, en: "Beef Wellington, sliced", zh: "惠灵顿牛排，切开" },
    { src: "/corner/photos/food-lobster.webp", w: 1086, h: 724, en: "Lobster with lemon butter and cheese", zh: "柠檬黄油芝士焗龙虾" },
    { src: "/corner/photos/food-steak.webp", w: 1086, h: 724, en: "Steak with asparagus", zh: "煎牛排配芦笋" },
  ],
  en: { title: "From my kitchen", video: "Promo video, 18 seconds", photos: "Dishes I cooked" },
  zh: { title: "我的厨房", video: "宣传片，18 秒", photos: "我做的菜" },
};

// ---------- 云端小灶：冰箱配菜小游戏 ----------

export const FRIDGE_UI = {
  en: {
    label: "A toy version. The real app builds recipes from your own fridge with AI.",
    fridge: "Fridge",
    pick: "Pick up to three",
    picked: "In the wok",
    empty: "Nothing yet",
    cook: "Cook",
    cooking: "Cooking",
    again: "Cook again",
    mins: "min",
    hidden: "Hidden dish",
    photo: "Real photo",
  },
  zh: {
    label: "玩具版，真实应用会用 AI 按你自己的冰箱生成菜谱",
    fridge: "冰箱",
    pick: "最多选三样",
    picked: "下锅",
    empty: "还没选",
    cook: "开火",
    cooking: "正在炒",
    again: "再做一道",
    mins: "分钟",
    hidden: "隐藏菜",
    photo: "实拍",
  },
};

export const INGREDIENTS = [
  { key: "egg", en: "Egg", zh: "鸡蛋" },
  { key: "tomato", en: "Tomato", zh: "番茄" },
  { key: "rice", en: "Rice", zh: "米饭" },
  { key: "scallion", en: "Scallion", zh: "小葱" },
  { key: "tofu", en: "Tofu", zh: "豆腐" },
  { key: "noodles", en: "Noodles", zh: "面条" },
  { key: "butter", en: "Butter", zh: "黄油" },
  { key: "steak", en: "Steak", zh: "牛排" },
  { key: "lobster", en: "Lobster", zh: "龙虾" },
];

// set 是精确组合（与顺序无关）。没有命中时：有米饭做炒饭，否则一锅乱炖。
export const RECIPES = [
  {
    set: ["tomato", "egg"],
    mins: 10,
    en: { name: "Tomato and egg stir-fry", steps: ["Scramble the eggs", "Cook the tomatoes down", "Toss together"] },
    zh: { name: "番茄炒蛋", steps: ["先炒蛋", "番茄炒出汁", "合炒调味"] },
  },
  {
    set: ["egg", "rice", "scallion"],
    mins: 12,
    en: { name: "Egg fried rice", steps: ["Day-old rice", "Egg goes in first", "Scallion goes in last"] },
    zh: { name: "蛋炒饭", steps: ["用隔夜饭", "先下蛋液", "出锅撒葱"] },
  },
  {
    set: ["tofu", "scallion"],
    mins: 15,
    en: { name: "Scallion braised tofu", steps: ["Sear the tofu", "Fry the scallion", "Braise in soy sauce"] },
    zh: { name: "葱烧豆腐", steps: ["豆腐煎黄", "爆香小葱", "酱油焖入味"] },
  },
  {
    set: ["noodles", "scallion"],
    mins: 15,
    en: { name: "Scallion oil noodles", steps: ["Slow-fry the scallion", "Boil the noodles", "Toss in the oil"] },
    zh: { name: "葱油拌面", steps: ["小火熬葱油", "煮面", "拌匀"] },
  },
  {
    set: ["tomato", "egg", "noodles"],
    mins: 15,
    en: { name: "Tomato and egg noodles", steps: ["Make the sauce", "Boil the noodles", "Pour over"] },
    zh: { name: "番茄鸡蛋面", steps: ["炒好浇头", "煮面", "浇上去"] },
  },
  {
    set: ["lobster", "butter"],
    mins: 30,
    photo: { src: "/corner/photos/food-lobster.webp", w: 1086, h: 724 },
    en: { name: "Lemon butter lobster, baked with cheese", steps: ["Split the lobster", "Lemon butter on top", "Bake with cheese"] },
    zh: { name: "柠檬黄油芝士焗龙虾", steps: ["龙虾对半开", "抹柠檬黄油", "铺芝士焗烤"] },
  },
  {
    set: ["steak", "butter"],
    mins: 20,
    photo: { src: "/corner/photos/food-steak.webp", w: 1086, h: 724 },
    en: { name: "Pan-seared steak with asparagus", steps: ["Very hot pan", "Baste with butter", "Rest, then slice"] },
    zh: { name: "煎牛排配芦笋", steps: ["锅烧到冒烟", "黄油淋面", "静置再切"] },
  },
  {
    set: ["steak", "egg", "butter"],
    mins: 120,
    hidden: true,
    photo: { src: "/corner/photos/food-wellington.webp", w: 1026, h: 766 },
    en: { name: "Beef Wellington", steps: ["Sear the fillet", "Wrap in pastry", "Egg wash, then bake"] },
    zh: { name: "惠灵顿牛排", steps: ["牛柳煎上色", "酥皮包好", "刷蛋液进烤箱"] },
  },
];

export const FALLBACK = {
  rice: {
    mins: 12,
    en: { name: "Clear-the-fridge fried rice", steps: ["Chop everything small", "Fry with the rice", "Season and serve"] },
    zh: { name: "冰箱清仓炒饭", steps: ["全部切丁", "和米饭同炒", "调味出锅"] },
  },
  stew: {
    mins: 25,
    en: { name: "Everything stew", steps: ["Everything in one pot", "Low heat", "Taste as you go"] },
    zh: { name: "一锅乱炖", steps: ["全部下锅", "小火慢炖", "边尝边调"] },
  },
};

export function matchRecipe(picked) {
  const key = [...picked].sort().join("+");
  const hit = RECIPES.find((r) => [...r.set].sort().join("+") === key);
  if (hit) return hit;
  return picked.includes("rice") ? FALLBACK.rice : FALLBACK.stew;
}

// Tela 回放：客户模型 → 款式和面料推荐。数据全部取自 tela-demo（Colar 自己的仿真站）里虚构的
// 日本女装品牌 Mizuhane（FW2027）：客群、在售品类、预测、12 款候选和最后推荐的 3 款，数字都对得上原文件。
// 中文标签照真实产品界面的叫法（客群画像、以往数据、稳、强……）。
export const TELA_FLOW_UI = {
  en: {
    label: "Illustrative replay. Simulated customer, sample data.",
    replay: "Replay",
    you: "You",
    steps: "Steps Tela ran",
    generating: "Generating",
    changes: "What changes",
    back: "Back",
    connected: "Connected",
    connecting: "Connecting",
    to: "changed to",
    picked: "picked",
    evidence: "Evidence",
    routes: { history: "Past data", market: "Market data", trend: "Client trends" },
    strength: { Strong: "Strong", Medium: "Medium", Weak: "Weak" },
    gsm: "g/m²",
  },
  zh: {
    label: "示意回放：仿真客户，样例数据",
    replay: "重播",
    you: "你",
    steps: "Tela 跑过的步骤",
    generating: "生成中",
    changes: "改了什么",
    back: "返回",
    connected: "已连接",
    connecting: "连接中",
    to: "改为",
    picked: "已选",
    evidence: "证据",
    routes: { history: "以往数据", market: "市场数据", trend: "客户趋势" },
    strength: { Strong: "强", Medium: "中", Weak: "弱" },
    gsm: "克",
  },
};

// 每款的画法：kind 对应 Garment 里的三种平铺图，fill / detail 是原数据里这款的两种颜色。
const PICK_ART = {
  S1: { kind: "jacket", fill: "#2A2A2E", detail: "#8E8A84" },
  S3: { kind: "pullover", fill: "#8E8A84", detail: "#F5F5F2" },
  S4: { kind: "skirt", fill: "#6B2E3E", detail: "#F4F1EA" },
};
export const pickArt = (id) => PICK_ART[id];

// 回放里每一步在舞台上显示哪个画面：前两步共用客户模型，最后两步共用图片卡片。
export const TELA_FLOW_VIEWS = ["model", "model", "insights", "styles", "cards", "cards"];

export const TELA_FLOW = {
  en: {
    q: "Pull up a simulated customer and recommend styles and fabrics we can pitch to them.",
    steps: [
      { short: "Find", label: "Find the customer model", note: "Mizuhane, a simulated Japanese womenswear brand" },
      { short: "Connect", label: "Connect to it", note: "Customer profile connector: company, orders, forecast" },
      { short: "Analyse", label: "Analyse its data", note: "37 pieces of evidence from public sources, sales reps and orders" },
      { short: "Pick", label: "Find styles and fabrics", note: "12 styles in 4 directions, 5 with strong confidence" },
      { short: "Generate", label: "Generate images and picture cards", note: "One pick from each of the client's 3 directions" },
      { short: "Recommend", label: "Recommend to the customer", note: "A style deck for Mizuhane, as a PDF" },
    ],
    model: {
      name: "Mizuhane",
      sub: "Simulated customer, Japanese womenswear, FW2027",
      layers: [
        ["Company", "Who they are and who they sell to"],
        ["Orders", "What they ordered, season by season"],
        ["Forecast", "Fabrics they are likely to reorder"],
      ],
    },
    insights: {
      segment: {
        title: "Customer segment",
        quotes: [
          ["Public sources", "Office workers aged 30 to 44 who want clothes that go from desk to dinner."],
          ["Sales reps", "Buyers favour easy-care fabrics; washable trousers are a must."],
        ],
      },
      sell: {
        title: "What they sell",
        rows: [
          ["Bottoms", 38.8],
          ["Jackets and coats", 23.4],
          ["Knits and pullovers", 21.5],
        ],
        foot: "214 styles on the brand store",
      },
      forecast: {
        title: "Algorithm forecast",
        big: 10,
        bigLabel: "fabrics likely to reorder in FW2027",
        rows: [
          ["TF-24029 TR stretch suiting", 85],
          ["TF-24048 Wool flannel", 81],
        ],
        foot: "Confidence across the 10: 49% to 85%",
      },
    },
    directions: [
      {
        name: "Soft tailoring",
        styles: [
          ["S1", "Easy tailored jacket", "Strong"],
          ["S2", "Washable ankle slacks", "Strong"],
          ["U1", "Double-pleat wide trousers", "Strong"],
          ["X1", "Cropped glen check jacket", "Medium"],
        ],
      },
      {
        name: "Quiet warmth",
        styles: [
          ["S3", "Brushed-back crew pullover", "Strong"],
          ["S5", "Jersey high-neck top", "Medium"],
          ["U2", "Extra-wide corduroy trousers", "Medium"],
          ["N1", "Brushed jersey wide trousers", "Medium"],
        ],
      },
      {
        name: "Feminine mix",
        styles: [
          ["S4", "Pleated satin midi skirt", "Strong"],
          ["U3", "Tiered georgette dress", "Medium"],
          ["X2", "Jacquard pinafore dress", "Medium"],
        ],
      },
      {
        name: "Outside client directions",
        styles: [["X3", "Canvas chore jacket", "Weak"]],
      },
    ],
    picks: [
      {
        id: "S1",
        tier: "Steady",
        name: "Easy tailored jacket",
        direction: "Soft tailoring",
        oneLiner: "Repeat jacket block, longer to cover the seat, with a softer shoulder.",
        fabric: { no: "TF-24029", name: "TR stretch suiting", composition: "Polyester 65% / Viscose 32% / Elastane 3%", gsm: 260 },
        evidence: [
          ["history", "Strong", "3 of 3 fall seasons ordered"],
          ["market", "Strong", "#2 on the brand's bestseller list"],
          ["trend", "Medium", "2 of 3 direction lines matched"],
        ],
        mods: [
          ["Shoulder", "Firm pad", "Light pad, slightly dropped"],
          ["Body length", "Hip length", "Covers the seat"],
          ["Pockets", "Flap pockets", "Patch pockets"],
        ],
      },
      {
        id: "S3",
        tier: "Steady",
        name: "Brushed-back crew pullover",
        direction: "Quiet warmth",
        oneLiner: "Repeat brushed crew with a new neckline and side slits.",
        fabric: { no: "TF-24047", name: "Brushed-back terry", composition: "Cotton 80% / Polyester 20%", gsm: 320 },
        evidence: [
          ["history", "Strong", "3 of 3 fall seasons ordered"],
          ["market", "Strong", "#3 on the brand's bestseller list"],
          ["trend", "Strong", "2 of 3 direction lines matched"],
        ],
        mods: [
          ["Neckline", "Crew", "Slightly higher crew"],
          ["Hem", "Rib hem", "Side slits"],
        ],
      },
      {
        id: "S4",
        tier: "Steady",
        name: "Pleated satin midi skirt",
        direction: "Feminine mix",
        oneLiner: "Repeat pleated satin skirt, longer and in autumn shades.",
        fabric: { no: "TF-24018", name: "Polyester satin", composition: "Polyester 100%", gsm: 120 },
        evidence: [
          ["history", "Strong", "3 of 3 fall seasons ordered"],
          ["market", "Strong", "#8 on the brand's bestseller list"],
          ["trend", "Medium", "1 of 3 direction lines matched"],
        ],
        mods: [["Length", "Mid calf", "Ankle grazing"]],
      },
    ],
    answer:
      "Three picks for Mizuhane, one for each of its directions. Each names its fabric from our library and shows its evidence from past orders, the market and the brand's own direction file.",
    file: { name: "Mizuhane FW2027 picks.pdf", meta: "4 pages: an overview and the 3 styles" },
  },
  zh: {
    q: "调用一家仿真客户，帮我挑出能推荐给他们的款式和面料。",
    steps: [
      { short: "找客户", label: "找到客户模型", note: "Mizuhane，仿真的日本女装品牌" },
      { short: "连模型", label: "连接客户模型", note: "客户档案连接器：公司、订单、预测三层" },
      { short: "分析", label: "分析模型数据", note: "37 条证据，来自公开资料、业务员反馈和订单" },
      { short: "选款选料", label: "找出款式和面料", note: "12 款，分 4 个方向，5 款可信度强" },
      { short: "出图", label: "生成款式图和图片卡片", note: "客户的 3 个方向各出一款" },
      { short: "推荐", label: "推荐给客户", note: "整理成 Mizuhane 的款式册，导出 PDF" },
    ],
    model: {
      name: "Mizuhane",
      sub: "仿真客户，日本女装，FW2027",
      layers: [
        ["公司", "品牌定位和客群"],
        ["订单", "历季下单记录"],
        ["预测", "可能续单的面料"],
      ],
    },
    insights: {
      segment: {
        title: "客群画像",
        quotes: [
          ["公开资料", "30 到 44 岁的上班族，要能从办公室一路穿到晚饭的衣服。"],
          ["业务员反馈", "买手偏爱好打理的面料，裤子必须能水洗。"],
        ],
      },
      sell: {
        title: "他们在卖什么",
        rows: [
          ["下装", 38.8],
          ["外套", 23.4],
          ["针织和套头衫", 21.5],
        ],
        foot: "品牌官网在售 214 款",
      },
      forecast: {
        title: "算法预测",
        big: 10,
        bigLabel: "种面料 FW2027 可能续单",
        rows: [
          ["TF-24029 TR 弹力西装料", 85],
          ["TF-24048 羊毛法兰绒", 81],
        ],
        foot: "这 10 种的可信度在 49% 到 85% 之间",
      },
    },
    directions: [
      {
        name: "柔和西装",
        styles: [
          ["S1", "轻松西装外套", "Strong"],
          ["S2", "可水洗九分西裤", "Strong"],
          ["U1", "双褶阔腿裤", "Strong"],
          ["X1", "短款格纹西装外套", "Medium"],
        ],
      },
      {
        name: "低调保暖",
        styles: [
          ["S3", "磨毛圆领卫衣", "Strong"],
          ["S5", "针织高领上衣", "Medium"],
          ["U2", "超宽灯芯绒裤", "Medium"],
          ["N1", "磨毛针织阔腿裤", "Medium"],
        ],
      },
      {
        name: "柔美混搭",
        styles: [
          ["S4", "缎面百褶中长裙", "Strong"],
          ["U3", "乔其纱层叠连衣裙", "Medium"],
          ["X2", "提花背心裙", "Medium"],
        ],
      },
      {
        name: "客户方向之外",
        styles: [["X3", "帆布工装外套", "Weak"]],
      },
    ],
    picks: [
      {
        id: "S1",
        tier: "稳",
        name: "轻松西装外套",
        direction: "柔和西装",
        oneLiner: "沿用翻单的西装版型，衣长加到盖住臀部，肩部更软。",
        fabric: { no: "TF-24029", name: "TR 弹力西装料", composition: "涤纶 65% / 粘胶 32% / 氨纶 3%", gsm: 260 },
        evidence: [
          ["history", "Strong", "近 3 个秋季都下了单"],
          ["market", "Strong", "品牌畅销榜第 2"],
          ["trend", "Medium", "方向文件 3 条对上 2 条"],
        ],
        mods: [
          ["肩部", "厚垫肩", "薄垫肩，略落肩"],
          ["衣长", "到臀线", "盖住臀部"],
          ["口袋", "带盖袋", "贴袋"],
        ],
      },
      {
        id: "S3",
        tier: "稳",
        name: "磨毛圆领卫衣",
        direction: "低调保暖",
        oneLiner: "沿用翻单的磨毛圆领，领口略抬高，下摆开侧衩。",
        fabric: { no: "TF-24047", name: "棉涤磨毛毛圈布", composition: "棉 80% / 涤纶 20%", gsm: 320 },
        evidence: [
          ["history", "Strong", "近 3 个秋季都下了单"],
          ["market", "Strong", "品牌畅销榜第 3"],
          ["trend", "Strong", "方向文件 3 条对上 2 条"],
        ],
        mods: [
          ["领口", "圆领", "略高的圆领"],
          ["下摆", "罗纹下摆", "侧开衩"],
        ],
      },
      {
        id: "S4",
        tier: "稳",
        name: "缎面百褶中长裙",
        direction: "柔美混搭",
        oneLiner: "沿用翻单的缎面百褶裙，加长到脚踝，换成秋冬色。",
        fabric: { no: "TF-24018", name: "涤纶缎", composition: "涤纶 100%", gsm: 120 },
        evidence: [
          ["history", "Strong", "近 3 个秋季都下了单"],
          ["market", "Strong", "品牌畅销榜第 8"],
          ["trend", "Medium", "方向文件 3 条对上 1 条"],
        ],
        mods: [["裙长", "小腿中部", "及踝"]],
      },
    ],
    answer: "给 Mizuhane 挑了 3 款，客户的每个方向各一款。每款都写明用面料库里的哪块面料，并附上往季订单、市场和客户方向文件三方面的证据。",
    file: { name: "Mizuhane FW2027 款式推荐.pdf", meta: "4 页：总览和 3 款" },
  },
};

// ---------- 塔台（flightstrip）：几千行输出流进一张纸条 ----------
// 纸条内容取自 flightstrip 自带的演示数据（shared/demo.ts，虚构的 acme-shop 项目里「Migrate auth to OAuth2」这个 session）；
// 弹出的说明照 flightstrip README 写的功能来，不演示它没有的能力（比如在看板上直接回复）。
// 终端里滚动的输出是示意用的 Claude Code 工具调用，两种语言共用。
export const STRIP_LINES = [
  "⏺ Read(src/auth/providers.ts)",
  "  ⎿ Read 142 lines",
  "⏺ Bash(npm test -- auth)",
  "  ⎿ 128 passed",
  "⏺ Edit(src/auth/callback.ts)",
  "  ⎿ Updated with 42 additions",
  '⏺ Grep("session_cookie", src)',
  "  ⎿ Found 9 files",
  "⏺ Task(Find every read of password_hash)",
  "  ⎿ Done (14 tool uses)",
  "⏺ Bash(npm run db:migrate)",
  "  ⎿ Added users.provider_id",
  "⏺ Write(src/auth/google.ts)",
  "  ⎿ Wrote 86 lines",
  "⏺ Bash(npx playwright test login)",
  "  ⎿ [12/31] login.spec.ts",
  "⏺ Edit(src/auth/session.ts)",
  "  ⎿ exit code 1",
  "  ⎿ Error: state param mismatch",
  "✻ Thinking…",
  "⏺ Edit(src/auth/state.ts)",
  "  ⎿ 31 passed",
  "⏺ Read(src/users/repository.ts)",
  "⏺ Bash(git diff --stat)",
];

export const STRIP_FLOW = {
  en: {
    aria: "flightstrip replay: session output flowing into one strip. Sample data.",
    headline: ["Thousands of lines.", "One strip."],
    lines: "lines read",
    replay: "Replay",
    close: "Close",
    name: "Migrate auth to OAuth2",
    cells: { goals: "Goals", progress: "Progress", context: "Context", status: "Status" },
    done: "{done}/{total} done",
    working: "Working",
    workingFor: "for 33 min",
    needs: "Needs you",
    waiting: "waiting {n} min",
    fires: { mapped: "  ⎿ Account mapping done", ask: "? Google only, or GitHub too?" },
    progress: {
      mapping: "Mapping provider accounts to existing users by verified email.",
      mapped: "Account mapping works. Checking which sign-in providers to launch with.",
      ask: "Waiting on your answer: Google only, or GitHub too?",
    },
    goal: "Replace our homegrown password login with OAuth2 sign-in without logging out existing users.",
    todos: [
      "Add OAuth2 provider config and the callback route",
      "Map provider accounts to existing user records",
      "Keep existing session cookies valid during the rollout",
      "Decide which providers to launch with",
      "Remove the old password form",
    ],
    next: "next",
    pop: {
      progress: "One plain-language line on where the session is now, instead of a log to scroll.",
      context: "{n}K tokens in context, the same number VS Code shows. The bar fills toward the 400K line you set: amber at 75%, red past it.",
      working: "Working for 33 minutes. Nothing needs you yet.",
      needs: "Waiting on your answer for {n} min. Sessions that need you come first in their group. This conversation is open in VS Code: continue it there.",
    },
  },
  zh: {
    aria: "塔台演示：session 的输出流进一张纸条。样例数据。",
    headline: ["几千行输出，", "一张纸条。"],
    lines: "行已读",
    replay: "重播",
    close: "关闭",
    name: "把登录迁移到 OAuth2",
    cells: { goals: "目标", progress: "进度", context: "上下文", status: "状态" },
    done: "{done}/{total} 已完成",
    working: "在跑",
    workingFor: "已跑 33 分钟",
    needs: "等你回复",
    waiting: "等了 {n} 分钟",
    fires: { mapped: "  ⎿ Account mapping done", ask: "? Google only, or GitHub too?" },
    progress: {
      mapping: "按验证过的邮箱，把服务商账号对上已有用户。",
      mapped: "账号已经对上。在确认首发支持哪些登录方式。",
      ask: "在等你回答：只接 Google，还是加上 GitHub？",
    },
    goal: "把自研的密码登录换成 OAuth2 登录，现有用户不掉线。",
    todos: [
      "加上 OAuth2 服务商配置和回调路由",
      "把服务商账号对上已有用户",
      "上线期间老的登录 cookie 继续有效",
      "定下首发支持哪些登录方式",
      "删掉旧的密码登录表单",
    ],
    next: "下一件",
    pop: {
      progress: "用一句大白话说这个 session 现在到哪了，不用翻日志。",
      context: "上下文 {n}K token，和 VS Code 里显示的是同一个数。进度条朝你设的 400K 线走：过 75% 变琥珀色，超过变红。",
      working: "已经跑了 33 分钟，暂时不需要你。",
      needs: "等你回复 {n} 分钟了。要你处理的 session 在组里排第一。这段对话开在 VS Code 里，去那边接着聊。",
    },
  },
};
