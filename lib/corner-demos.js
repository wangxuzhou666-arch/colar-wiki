// 作品页两个小 demo 的脚本和数据。
// Tela 回放全部是样例数据（编号都以 DEMO 开头），只演示 wiki 写明的能力：
// 查面料和订单、翻译文件、每个回答附出处、数字先对照记录再显示、按角色权限遮蔽价格。

export const TELA_UI = {
  en: {
    label: "Illustrative replay. Sample data, not customer data.",
    ask: "Try a question",
    records: "Sample records",
    you: "You",
    replay: "Replay",
  },
  zh: {
    label: "示意回放，样例数据，非客户数据",
    ask: "选一个问题",
    records: "样例记录",
    you: "你",
    replay: "重播",
  },
};

// answer 里的 [1] [2] 是出处标记；sources[n].rows 是它在下方样例表里对应的行。
export const TELA_SCENARIOS = [
  {
    key: "fabric",
    en: {
      chip: "Find a fabric",
      q: "Recycled polyester twill, around 200 gsm, for an autumn jacket. What's in stock?",
      steps: ["Search fabrics", "Check stock", "Check every number against the records"],
      answer:
        "Two fabrics fit. DEMO-0412 is a recycled polyester twill at 205 gsm, with 1,240 m in stock [1]. DEMO-0587 is a recycled poly-cotton twill at 198 gsm, with 860 m in stock [2].",
      sources: [
        { n: 1, label: "Fabric record DEMO-0412", rows: [0] },
        { n: 2, label: "Fabric record DEMO-0587", rows: [1] },
      ],
      columns: ["ID", "Fabric", "gsm", "Stock (m)"],
      rows: [
        ["DEMO-0412", "Recycled polyester twill", "205", "1,240"],
        ["DEMO-0587", "Recycled poly-cotton twill", "198", "860"],
        ["DEMO-0233", "Polyester twill", "240", "0"],
      ],
    },
    zh: {
      chip: "找面料",
      q: "做秋冬夹克，要再生涤纶斜纹，200 克左右，有现货吗？",
      steps: ["查面料", "查库存", "数字逐个对照记录"],
      answer:
        "有两款符合。DEMO-0412 是再生涤纶斜纹，205 克，现货 1,240 米 [1]。DEMO-0587 是再生涤棉斜纹，198 克，现货 860 米 [2]。",
      sources: [
        { n: 1, label: "面料记录 DEMO-0412", rows: [0] },
        { n: 2, label: "面料记录 DEMO-0587", rows: [1] },
      ],
      columns: ["编号", "面料", "克重", "现货（米）"],
      rows: [
        ["DEMO-0412", "再生涤纶斜纹", "205", "1,240"],
        ["DEMO-0587", "再生涤棉斜纹", "198", "860"],
        ["DEMO-0233", "涤纶斜纹", "240", "0"],
      ],
    },
  },
  {
    key: "translate",
    en: {
      chip: "Translate a file",
      q: "Translate the care note on spec sheet DEMO-S18 into English for the buyer.",
      steps: ["Open the spec sheet", "Translate", "Keep the source next to the translation"],
      answer: "Machine wash cold, inside out. Do not tumble dry. Iron on low heat and avoid the print [1].",
      sources: [{ n: 1, label: "Spec sheet DEMO-S18, care note", rows: [0, 1, 2] }],
      columns: ["Field", "Original text"],
      rows: [
        ["Washing", "冷水反面机洗"],
        ["Drying", "不可滚筒烘干"],
        ["Ironing", "低温熨烫，避开印花"],
      ],
    },
    zh: {
      chip: "翻译文件",
      q: "把工艺单 DEMO-S18 上的洗涤说明翻成英文，发给客户。",
      steps: ["打开工艺单", "翻译", "译文旁附上原文出处"],
      answer: "译文：Machine wash cold, inside out. Do not tumble dry. Iron on low heat and avoid the print [1].",
      sources: [{ n: 1, label: "工艺单 DEMO-S18 的洗涤说明", rows: [0, 1, 2] }],
      columns: ["字段", "原文"],
      rows: [
        ["洗涤", "冷水反面机洗"],
        ["烘干", "不可滚筒烘干"],
        ["熨烫", "低温熨烫，避开印花"],
      ],
    },
  },
  {
    key: "orders",
    en: {
      chip: "Look up an order",
      q: "What did customer DEMO-C07 order last autumn, and at what unit price?",
      steps: ["Look up the customer", "Look up orders", "Apply your role's permissions", "Check every number against the records"],
      answer:
        "Last autumn DEMO-C07 placed 3 orders: 14 styles and 38,600 pieces in total [1]. Unit prices are not visible for your role [2].",
      sources: [
        { n: 1, label: "Order records, autumn", rows: [0, 1, 2] },
        { n: 2, label: "Permission rule: sales role", rows: [], column: 3 },
      ],
      columns: ["Order", "Styles", "Pieces", "Unit price"],
      masked: "Not visible for your role",
      rows: [
        ["DEMO-PO-311", "6", "16,200", null],
        ["DEMO-PO-326", "5", "13,400", null],
        ["DEMO-PO-340", "3", "9,000", null],
      ],
    },
    zh: {
      chip: "查订单",
      q: "客户 DEMO-C07 去年秋季下了哪些单？单价多少？",
      steps: ["查客户", "查订单", "按你的角色过滤权限", "数字逐个对照记录"],
      answer: "DEMO-C07 去年秋季下了 3 张单，共 14 款、38,600 件 [1]。你的角色看不到单价 [2]。",
      sources: [
        { n: 1, label: "秋季订单记录", rows: [0, 1, 2] },
        { n: 2, label: "权限规则：业务员角色", rows: [], column: 3 },
      ],
      columns: ["订单", "款数", "件数", "单价"],
      masked: "你的角色不可见",
      rows: [
        ["DEMO-PO-311", "6", "16,200", null],
        ["DEMO-PO-326", "5", "13,400", null],
        ["DEMO-PO-340", "3", "9,000", null],
      ],
    },
  },
];

export const AGENT2B = {
  // 从 44 秒的原始录屏剪成 14.5 秒：提问、查表、人工批准、写入结果，部分片段加速。
  video: "/corner/agent2b-short.mp4",
  poster: "/corner/agent2b-short-poster.jpg",
  w: 1280,
  h: 720,
  en: {
    label: "Agent2B demo: a question, a table lookup, a write waiting for approval",
    lead: "Fixed workflows and agent exploration share one set of permissions. A person approves every write, and every action is audited.",
    note: "Recorded on the project's own synthetic data. Trimmed to 15 seconds, with some parts sped up.",
  },
  zh: {
    label: "Agent2B 演示：提问、查表、写操作等人批准",
    lead: "固定流程和智能体探索共用一套权限，写操作由人批准，每个动作都留审计记录。",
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
