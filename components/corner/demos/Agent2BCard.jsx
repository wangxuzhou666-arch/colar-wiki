"use client";

// Agent2B 的真实录屏（合成数据），剪成 15 秒，静音循环；进入视口才播放。

import { AGENT2B } from "@/lib/corner-demos";
import LoopVideo from "./LoopVideo";

export default function Agent2BCard({ lang }) {
  const c = AGENT2B[lang];
  return (
    <div className="cc-a2b">
      <LoopVideo
        className="cc-a2b-screen"
        src={AGENT2B.video}
        poster={AGENT2B.poster}
        width={AGENT2B.w}
        height={AGENT2B.h}
        label={c.label}
        lang={lang}
      />
      <p className="cc-a2b-lead">{c.lead}</p>
      <p className="cc-demo-label">{c.note}</p>
    </div>
  );
}
