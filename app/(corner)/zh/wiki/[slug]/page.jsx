// 中文详情页：读取 <slug>.zh.md，没有时回退英文。
import { notFound } from "next/navigation";
import { getPage, getPageSlugs, getSlugsSet } from "@/lib/wiki";
import { articleMetadata } from "@/lib/corner-meta";
import Article from "@/components/corner/Article";

export function generateStaticParams() {
  return getPageSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getPage(slug, "zh");
  return page ? articleMetadata(page, slug, "zh") : { title: "未找到 | Colar Wang" };
}

export default async function WikiArticleZh({ params }) {
  const { slug } = await params;
  const page = getPage(slug, "zh");
  if (!page) return notFound();
  return <Article slug={slug} frontmatter={page.frontmatter} body={page.body} slugsSet={getSlugsSet()} lang="zh" />;
}
