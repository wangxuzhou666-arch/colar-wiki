import Cover from "@/components/corner/Cover";
import { homeMetadata } from "@/lib/corner-meta";

export const metadata = homeMetadata("zh");

export default function HomePageZh() {
  return <Cover lang="zh" />;
}
