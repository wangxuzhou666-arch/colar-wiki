// 首页与详情页的 <head> 元数据和分享卡片。
const IMAGE = {
  url: "/og/colar-corner.jpg",
  width: 1200,
  height: 630,
  alt: "Comic-style cover: Colar Wang waving next to his name on a yellow sunburst.",
};

// 每一页都告诉 AI 工具：全站文案有一份纯文本（见 lib/ai-copy.js）
const TEXT_COPY = { "text/plain": [{ url: "/llms-full.txt", title: "All text on this site, for AI tools" }] };

const HOME = {
  en: {
    title: "Colar Wang",
    description:
      "Colar Wang builds AI products. Co-founder of Tela, an AI workspace for apparel manufacturers, and graduate student in Systems Engineering at the University of Pennsylvania.",
  },
  zh: {
    title: "Colar Wang 的个人主页",
    description: "Colar Wang 做 AI 产品。Tela（织锦）联合创始人，宾夕法尼亚大学系统工程硕士在读。",
  },
};

export function homeMetadata(lang) {
  const { title, description } = HOME[lang];
  const url = lang === "zh" ? "/zh/" : "/";
  return {
    title,
    description,
    alternates: { canonical: url, types: TEXT_COPY, languages: { en: "/", "zh-CN": "/zh/" } },
    openGraph: { title, description, type: "website", url, images: [IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [IMAGE.url] },
  };
}

const SECTION_DESC = {
  en: {
    about: "Colar Wang used to model markets and now builds AI agents. Graduating from Penn in May 2027, open to full-time AI product and engineering roles.",
    works: "Products Colar Wang has built: Tela, Agent2B, KitchenSurvivor and flightstrip, with small demos.",
    experience: "Colar Wang's path from Shanghai to the UK to the US: the University of Nottingham, CICC, CITIC Futures, China Galaxy Securities, the University of Pennsylvania and TikTok.",
    education: "Colar Wang's education: University of Pennsylvania and University of Nottingham.",
    research: "Colar Wang's course research and open-source pull requests.",
    socials: "Street dance, travel photos, and where to find Colar Wang: X, Instagram, RedNote, LinkedIn, GitHub and email.",
  },
  zh: {
    about: "Colar Wang 以前给市场建模，现在做 AI Agent。2027 年 5 月从宾大毕业，AI 产品和 AI 工程的全职机会都可以聊。",
    works: "Colar Wang 做过的产品：Tela、Agent2B、云端小灶和塔台 flightstrip，附小 demo。",
    experience: "Colar Wang 从上海到英国再到美国：诺丁汉大学、中金公司、中信期货、银河证券、宾夕法尼亚大学和 TikTok。",
    education: "Colar Wang 的教育经历：宾夕法尼亚大学和诺丁汉大学。",
    research: "Colar Wang 的课程研究和开源贡献。",
    socials: "Colar Wang 的街舞和旅行照片，以及在 X、Instagram、小红书、LinkedIn、GitHub 和邮箱找到他。",
  },
};

export function sectionMetadata(section, lang) {
  const title = `${section[lang]} | Colar Wang`;
  const description = SECTION_DESC[lang][section.key];
  const url = lang === "zh" ? `/zh/${section.key}/` : `/${section.key}/`;
  return {
    title,
    description,
    alternates: { canonical: url, types: TEXT_COPY, languages: { en: `/${section.key}/`, "zh-CN": `/zh/${section.key}/` } },
    openGraph: { title, description, type: "website", url, images: [IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [IMAGE.url] },
  };
}

export function articleMetadata(page, slug, lang) {
  const name = page.frontmatter?.title || slug.replace(/_/g, " ");
  const title = slug === "Colar_Wang" ? name : `${name} | Colar Wang`;
  const description = page.frontmatter?.description || page.frontmatter?.subtitle || "";
  const url = lang === "zh" ? `/zh/wiki/${slug}/` : `/wiki/${slug}/`;
  return {
    title,
    description,
    alternates: { canonical: url, types: TEXT_COPY, languages: { en: `/wiki/${slug}/`, "zh-CN": `/zh/wiki/${slug}/` } },
    openGraph: { title, description, type: "article", url, images: [IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [IMAGE.url] },
  };
}
