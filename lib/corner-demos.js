// 作品页几个小 demo 的脚本和数据。
// Tela 回放里的客户是仿真的优衣库（见 TELA_FLOW），款式、面料和数字全部是虚构的，界面上一直标明。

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

// Tela 回放：客户模型 → 款式和面料推荐。客户是仿真的优衣库（Colar 2026-12-21 定），和对方没有合作关系；
// 构成、把握、库存米数、证据强弱全是编的示意值，不是优衣库的真实数据，所以 label 那行说明不能去掉。
export const TELA_FLOW_UI = {
  en: {
    label: "Simulated data, not affiliated with UNIQLO",
    replay: "Replay",
    you: "You",
    steps: "Steps Tela ran",
    meters: "{n} m",
    inStock: "{n} m in stock",
    details: "Details",
    back: "Back",
    changes: "Changes",
    to: "changed to",
    picked: "picked",
    evidence: "Evidence",
    routes: { orders: "Orders", market: "Market", trend: "Trend" },
    strength: { Strong: "strong", Medium: "medium" },
  },
  zh: {
    label: "数据为仿真，与优衣库无合作关系",
    replay: "重播",
    you: "你",
    steps: "Tela 跑过的步骤",
    meters: "{n} 米",
    inStock: "现货 {n} 米",
    details: "细节",
    back: "返回",
    changes: "改动",
    to: "改为",
    picked: "已选",
    evidence: "证据",
    routes: { orders: "订单", market: "市场", trend: "趋势" },
    strength: { Strong: "强", Medium: "中" },
  },
};

// 每款的画法：kind 对应 Garment 里的平铺图，其余是颜色。
const ART = {
  S1: { kind: "jacket", fill: "#2f3340", detail: "#a9a59c", trim: "#45454b" },
  "S1-fabric": { kind: "jacket", fill: "#b98a56", detail: "#f0dfc4", trim: "#96693a" },
  "S1-style": { kind: "vest", fill: "#2f3340", detail: "#a9a59c", trim: "#45454b" },
  S2: { kind: "trousers", fill: "#3d4a68" },
  U1: { kind: "wide", fill: "#c9b48f" },
  S3: { kind: "pullover", fill: "#4f7a5e", detail: "#F5F5F2", trim: "#3f654d" },
  "S3-fabric": { kind: "pullover", fill: "#33406b", detail: "#F5F5F2", trim: "#273258" },
  "S3-style": { kind: "highneck", fill: "#4f7a5e", detail: "#F5F5F2", trim: "#3f654d" },
  S5: { kind: "highneck", fill: "#efe5cf", detail: "#b9a98a", trim: "#dccfb2" },
  U2: { kind: "wide", fill: "#7a5236" },
  S4: { kind: "skirt", fill: "#8a2f45", trim: "#5a2533" },
  "S4-fabric": { kind: "skirt", fill: "#dcc49c", trim: "#a98d5f" },
  "S4-style": { kind: "pleatdress", fill: "#8a2f45", trim: "#5a2533" },
  U3: { kind: "dress", fill: "#6f8f78" },
  X2: { kind: "dress", fill: "#33406b" },
};
export const styleArt = (id) => ART[id];

// 仓里的面料：织法决定纹理，颜色和对应款式一致，meters 是现货米数。小样和布卷都从这里取。
export const FABRICS = {
  charcoal: { weave: "twill", fill: "#2f3340", meters: 1240 },
  camel: { weave: "twill", fill: "#b98a56", meters: 680 },
  green: { weave: "terry", fill: "#4f7a5e", meters: 860 },
  navy: { weave: "terry", fill: "#33406b", meters: 1500 },
  wine: { weave: "satin", fill: "#8a2f45", meters: 620 },
  champagne: { weave: "satin", fill: "#dcc49c", meters: 430 },
};

// 选中的三款各用两卷现货延展：looks 依次是原款、换料（换成第二卷）、改款（还用第一卷）。
export const EXTENDED = {
  S1: { stock: ["charcoal", "camel"], looks: ["S1", "S1-fabric", "S1-style"] },
  S3: { stock: ["green", "navy"], looks: ["S3", "S3-fabric", "S3-style"] },
  S4: { stock: ["wine", "champagne"], looks: ["S4", "S4-fabric", "S4-style"] },
};

// 回放里每一步在舞台上显示哪个画面：前两步共用客户模型。
export const TELA_FLOW_VIEWS = ["model", "model", "insights", "styles", "extend", "cards", "review"];

// 数值两种语言共用：订单构成（合计 100）和预测续单的把握，都是编的示意数字。
const MIX = [["S3", 41], ["S2", 33], ["S1", 26]];
const FORECAST = [["charcoal", 85], ["green", 81], ["wine", 74]];

export const TELA_FLOW = {
  en: {
    q: "What should we pitch to UNIQLO for next fall?",
    steps: [
      { short: "Find", label: "Found the customer model" },
      { short: "Connect", label: "Connected to Tela" },
      { short: "Analyze", label: "What they buy, and buy again" },
      { short: "Pick", label: "9 styles fit, 3 stand out" },
      { short: "Generate", label: "Extended with fabric in stock" },
      { short: "Suggest", label: "3 picks for the sales team" },
      { short: "Review", label: "Checked by sales, then sent" },
    ],
    model: { name: "UNIQLO", sub: "Simulated customer", layers: ["Company", "Orders", "Forecast"] },
    mix: { title: "Order mix", rows: MIX, names: ["Tops", "Bottoms", "Outerwear"] },
    forecast: { title: "Likely to reorder", rows: FORECAST, names: ["Stretch suiting", "Brushed terry", "Satin"] },
    directions: [
      { name: "Easy tailoring", styles: [["S1", "Easy jacket"], ["S2", "Ankle slacks"], ["U1", "Pleated wide trousers"]] },
      { name: "Everyday warmth", styles: [["S3", "Brushed crew"], ["S5", "High-neck top"], ["U2", "Corduroy trousers"]] },
      { name: "Soft drape", styles: [["S4", "Pleated skirt"], ["U3", "Tiered dress"], ["X2", "Jacquard dress"]] },
    ],
    picks: [
      { id: "S1", name: "Easy jacket", fabric: ["charcoal", "Stretch suiting"], evidence: [["orders", "Strong"], ["market", "Strong"], ["trend", "Medium"]], mods: [["Shoulder", "Padded", "Soft"], ["Length", "Hip", "Longer"]] },
      { id: "S3", name: "Brushed crew", fabric: ["green", "Brushed terry"], evidence: [["orders", "Strong"], ["market", "Strong"], ["trend", "Strong"]], mods: [["Neck", "Crew", "Higher"], ["Hem", "Ribbed", "Split"]] },
      { id: "S4", name: "Pleated skirt", fabric: ["wine", "Satin"], evidence: [["orders", "Strong"], ["market", "Medium"], ["trend", "Strong"]], mods: [["Length", "Midi", "Ankle"], ["Color", "Black", "Wine"]] },
    ],
    columns: ["In stock", "Original", "New fabric", "New style"],
    review: { by: "Sales review", stamp: "Approved" },
    answer: "All 3 picks passed review, with fabric in stock. Ready to go to UNIQLO.",
    file: "UNIQLO fall picks.pdf",
  },
  zh: {
    q: "下一季秋冬，给优衣库推什么款？",
    steps: [
      { short: "找客户", label: "找到客户模型" },
      { short: "连模型", label: "接入 Tela" },
      { short: "分析", label: "他们买什么，还会再买什么" },
      { short: "选款选料", label: "9 款合适，选出 3 款" },
      { short: "出图", label: "用仓内现货做延展" },
      { short: "推荐", label: "3 款推荐给业务员" },
      { short: "审核", label: "业务员审核后，给到客户" },
    ],
    model: { name: "优衣库", sub: "仿真客户", layers: ["公司", "订单", "预测"] },
    mix: { title: "订单构成", rows: MIX, names: ["上衣", "下装", "外套"] },
    forecast: { title: "可能续单", rows: FORECAST, names: ["弹力西装料", "磨毛毛圈布", "缎面"] },
    directions: [
      { name: "轻松西装", styles: [["S1", "轻松西装外套"], ["S2", "九分西裤"], ["U1", "双褶阔腿裤"]] },
      { name: "日常保暖", styles: [["S3", "磨毛圆领卫衣"], ["S5", "高领上衣"], ["U2", "灯芯绒阔腿裤"]] },
      { name: "柔软垂感", styles: [["S4", "百褶中长裙"], ["U3", "层叠连衣裙"], ["X2", "提花连衣裙"]] },
    ],
    picks: [
      { id: "S1", name: "轻松西装外套", fabric: ["charcoal", "弹力西装料"], evidence: [["orders", "Strong"], ["market", "Strong"], ["trend", "Medium"]], mods: [["肩部", "厚垫肩", "软肩"], ["衣长", "到臀线", "加长"]] },
      { id: "S3", name: "磨毛圆领卫衣", fabric: ["green", "磨毛毛圈布"], evidence: [["orders", "Strong"], ["market", "Strong"], ["trend", "Strong"]], mods: [["领口", "圆领", "略高圆领"], ["下摆", "罗纹", "侧开衩"]] },
      { id: "S4", name: "百褶中长裙", fabric: ["wine", "缎面"], evidence: [["orders", "Strong"], ["market", "Medium"], ["trend", "Strong"]], mods: [["裙长", "小腿中部", "及踝"], ["颜色", "黑色", "酒红"]] },
    ],
    columns: ["仓内现货", "原款", "换料", "改款"],
    review: { by: "业务员审核", stamp: "通过" },
    answer: "3 款都通过了审核，面料有现货，可以给到优衣库了。",
    file: "优衣库秋冬推荐.pdf",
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
