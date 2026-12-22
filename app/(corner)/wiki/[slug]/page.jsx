// 每个条目的详情页：构建时读取 /wiki/<slug>.md 渲染。
import { notFound } from "next/navigation";
import { getPage, getPageSlugs, getSlugsSet } from "@/lib/wiki";
import { articleMetadata } from "@/lib/corner-meta";
import Article from "@/components/corner/Article";

export function generateStaticParams() {
  return getPageSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getPage(slug);
  return page ? articleMetadata(page, slug, "en") : { title: "Not found | Colar Wang" };
}

export default async function WikiArticle({ params }) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return notFound();
  return <Article slug={slug} frontmatter={page.frontmatter} body={page.body} slugsSet={getSlugsSet()} lang="en" />;
}
