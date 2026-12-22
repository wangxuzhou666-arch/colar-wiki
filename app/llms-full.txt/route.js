// 给 AI 工具的全站文案，见 lib/ai-copy.js。
import { llmsFull } from "@/lib/ai-copy";

export const dynamic = "force-static";

export const GET = () => new Response(llmsFull(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
