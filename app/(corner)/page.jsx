import Cover from "@/components/corner/Cover";
import { homeMetadata } from "@/lib/corner-meta";

export const metadata = homeMetadata("en");

export default function HomePage() {
  return <Cover lang="en" />;
}
