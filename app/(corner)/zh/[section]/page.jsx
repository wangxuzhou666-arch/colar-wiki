// 六个分区各一页：/about/ /works/ /experience/ /education/ /research/ /socials/（中文在 /zh/ 下）。
import { notFound } from "next/navigation";
import SectionPage from "@/components/corner/SectionPage";
import { SECTIONS } from "@/lib/corner";
import { sectionMetadata } from "@/lib/corner-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return SECTIONS.map((s) => ({ section: s.key }));
}

export async function generateMetadata({ params }) {
  const { section } = await params;
  const s = SECTIONS.find((x) => x.key === section);
  return s ? sectionMetadata(s, "zh") : {};
}

export default async function SectionPageZh({ params }) {
  const { section } = await params;
  if (!SECTIONS.some((s) => s.key === section)) notFound();
  return <SectionPage sectionKey={section} lang="zh" />;
}
