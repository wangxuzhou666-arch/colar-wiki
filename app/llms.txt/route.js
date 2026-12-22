// 给 AI 工具的目录，见 lib/ai-copy.js。
import { llmsIndex } from "@/lib/ai-copy";

export const dynamic = "force-static";

export const GET = () => new Response(llmsIndex(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
