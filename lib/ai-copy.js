// 给 AI 读的纯文本：/llms.txt 是目录，/llms-full.txt 是全站中英文案加 wiki 全文。
// 网页上很多文字要悬停、切换或播放才出现，AI 读网页会漏掉；这里在构建时直接从同一份数据生成，改了文案会自动跟上。
// 每条文案前面的路径（比如 works.tela.pitch）对应数据里的位置，拿到修改意见后能直接找到原处。

import * as C from "./corner";
import * as D from "./corner-demos";
import { sectionMetadata, homeMetadata } from "./corner-meta";
import { getPage, getPageSlugs } from "./wiki";

const SITE = "https://colar.workplay.pro";

// 不分语言、但也是给人看的字段
const PLAIN_KEYS = new Set(["big", "handle", "name", "href"]);
// 演示数据里只给程序用的字段和代号（款号 S1、面料键 charcoal、证据强弱表），不算文案
const isInternal = (key, value) => key === "id" || (key === "evidence" && Array.isArray(value));
const isCode = (s) => /^[A-Z]\d$/.test(s) || s in D.FABRICS;
// 去掉只管排版的记号：[链接]、{不断行}、零宽空格；{n}、{total} 这种填数字的占位留着
const clean = (s) =>
  s
    .replace(/\u200b/g, "")
    .replace(/[[\]]/g, "")
    .replace(/\{(?!(?:n|done|total|title|by)\})([^}]*)\}/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
const label = (item, i) => (item && typeof item === "object" && (item.key || item.id)) || String(i + 1);
const isPair = (x) => x && typeof x === "object" && !Array.isArray(x) && x.en !== undefined && x.zh !== undefined;
const join = (...parts) => parts.filter((p) => p !== "" && p !== undefined).join(".");

// 两种语言的同一处文案并排写出来
function pair(path, en, zh, out) {
  // 演示里的小图表：名字和百分比写在一起
  if (Array.isArray(en?.rows) && Array.isArray(en.names)) {
    pair(join(path, "title"), en.title, zh.title, out);
    en.names.forEach((name, i) =>
      pair(join(path, "names", i + 1), `${name}, ${en.rows[i][1]}%`, `${zh.names[i]}，${zh.rows[i][1]}%`, out)
    );
    return;
  }
  if (en !== null && typeof en === "object") {
    Object.keys(en).forEach((k) => {
      if (!isInternal(k, en[k])) pair(join(path, Array.isArray(en) ? label(en[k], Number(k)) : k), en[k], zh?.[k], out);
    });
    return;
  }
  if (typeof en !== "string" || en.startsWith("/") || isCode(en)) return;
  const a = clean(en);
  const b = typeof zh === "string" ? clean(zh) : "";
  if (!a) return;
  out.push(a === b ? `- ${path}: ${a}` : `- ${path}\n  - EN: ${a}\n  - ZH: ${b}`);
}

function walk(path, node, out) {
  if (isPair(node)) {
    pair(path, node.en, node.zh, out);
    Object.entries(node).forEach(([k, v]) => {
      if (k === "en" || k === "zh") return;
      if (typeof v === "string") {
        if (PLAIN_KEYS.has(k)) out.push(`- ${join(path, k)}: ${v}`);
      } else walk(join(path, k), v, out);
    });
    return;
  }
  if (Array.isArray(node)) node.forEach((v, i) => walk(join(path, label(v, i)), v, out));
  else if (node && typeof node === "object") {
    Object.entries(node).forEach(([k, v]) => {
      if (typeof v === "string") {
        if (PLAIN_KEYS.has(k)) out.push(`- ${join(path, k)}: ${v}`);
      } else walk(join(path, k), v, out);
    });
  }
}

// [标题, 说明, { 路径: 数据 }]，顺序就是访客看到的顺序
const PARTS = [
  ["Cover and shared labels", "/", { ui: C.UI, menu: C.SECTIONS }],
  ["About", "/about/", { about: C.ABOUT }],
  ["Works", "/works/", { works: C.WORKS }],
  [
    "Works: Tela demo",
    "/works/ (an animated replay; the customer is simulated and has no affiliation with UNIQLO)",
    { telaDemo: D.TELA_FLOW, telaDemoUi: D.TELA_FLOW_UI },
  ],
  ["Works: Agent2B demo", "/works/", { agent2b: D.AGENT2B }],
  [
    "Works: KitchenSurvivor demo",
    "/works/ (promo video, dish photos and a small fridge game)",
    { kitchen: D.KITCHEN_REEL, fridge: D.FRIDGE_UI, ingredients: D.INGREDIENTS, recipes: D.RECIPES, fallback: D.FALLBACK },
  ],
  ["Works: flightstrip demo", "/works/ (sample data)", { stripDemo: D.STRIP_FLOW }],
  ["Experience", "/experience/", { experience: C.EXPERIENCE }],
  ["Education", "/education/", { education: C.EDUCATION }],
  ["Research and open source", "/research/", { research: C.RESEARCH, researchGroups: C.RESEARCH_GROUPS }],
  [
    "Socials",
    "/socials/",
    { dance: C.DANCE, travel: C.TRAVEL, socials: C.SOCIALS, repos: C.REPOS, socialUi: C.SOCIAL_UI },
  ],
  ["Buttons on videos and music", "every page", { videoUi: D.VIDEO_UI, soundUi: C.SOUND_UI }],
];

function previewCards() {
  const pages = [["home", homeMetadata], ...C.SECTIONS.map((s) => [s.key, (lang) => sectionMetadata(s, lang)])];
  return pages.flatMap(([key, meta]) => {
    const [en, zh] = [meta("en"), meta("zh")];
    const out = [];
    pair(`preview.${key}.title`, en.title, zh.title, out);
    pair(`preview.${key}.description`, en.description, zh.description, out);
    return out;
  });
}

// 文章右侧的信息栏（时间、地点、角色），一行一条
function infobox(box) {
  const text = (row) =>
    String(row.value ?? (row.html || "").replace(/<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, ""))
      .trim()
      .split(/\s*\n\s*/)
      .join(" / ");
  return [
    ...(box?.rows || []).filter((row) => row.label).map((row) => `- ${row.label}: ${text(row)}`),
    ...(box?.image_caption ? [`- (image) ${box.image_caption}`] : []),
  ].join("\n");
}

// wiki 正文：双链换成普通文字，去掉 HTML 标签（图注的文字保留）
function article(slug, lang) {
  const { frontmatter: f, body } = getPage(slug, lang);
  const text = body
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target, shown) => (shown || target).trim())
    .replace(/<[^>]+>/g, "")
    .replace(/^#/gm, "###")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return [`### ${f.title} (${lang.toUpperCase()})`, `${SITE}${C.wikiHref(slug, lang)}`, f.subtitle, infobox(f.infobox), text]
    .filter(Boolean)
    .join("\n\n");
}

const INTRO = `# Colar Wang

> Personal site of Colar Wang: co-founder of Tela, an AI workspace for apparel manufacturers, and graduate student in Systems Engineering at the University of Pennsylvania. The site is in English and Chinese.`;

export function llmsIndex() {
  const page = (s) =>
    `- [${s.en}](${SITE}${C.sectionHref(s.key, "en")}): ${sectionMetadata(s, "en").description} [中文](${SITE}${C.sectionHref(s.key, "zh")})`;
  const wiki = (slug) => {
    const { frontmatter: f } = getPage(slug, "en");
    return `- [${f.title}](${SITE}${C.wikiHref(slug, "en")}): ${f.subtitle || f.description || ""} [中文](${SITE}${C.wikiHref(slug, "zh")})`;
  };
  return `${INTRO}

All text on the site is public and may be read, quoted and summarized by AI tools. Much of it appears only on hover, on click or during playback, so read the full text file instead of the pages.

## Full text

- [Everything in one file](${SITE}/llms-full.txt): all copy in English and Chinese, plus every article

## Pages

${C.SECTIONS.map(page).join("\n")}

## Articles

${getPageSlugs().map(wiki).join("\n")}

## Files

- [Résumé (PDF)](${SITE}/Colar_Wang_Resume.pdf)
`;
}

export function llmsFull() {
  const parts = PARTS.map(([title, where, data]) => {
    const out = [];
    Object.entries(data).forEach(([path, node]) => walk(path, node, out));
    return `## ${title}\n\nShown at: ${where}\n\n${out.join("\n")}`;
  });
  return `${INTRO}

This file holds all the text on ${SITE}, generated from the same data as the pages. Each line starts with its path, such as works.tela.pitch. EN and ZH are the English and Chinese versions of the same line. Placeholders such as {n} are filled in on the page.

${parts.join("\n\n")}

## Link previews

Shown when a page is shared on LinkedIn, X and similar sites.

${previewCards().join("\n")}

## Articles

${getPageSlugs().map((slug) => `${article(slug, "en")}\n\n${article(slug, "zh")}`).join("\n\n---\n\n")}
`;
}
