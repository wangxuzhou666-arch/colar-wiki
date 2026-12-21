"use client";

// 人物姿势：几张图叠在同一个框里，只显示当前那张；换姿势时新图弹性弹入。
// 全部预先挂载，悬浮锁定换图时不会闪白。PoseProvider 让分区头部和正文共用当前姿势。

import { createContext, useContext, useState } from "react";
import { ART } from "@/lib/corner";

const PoseContext = createContext([null, () => {}]);

export function PoseProvider({ initial, children }) {
  const state = useState(initial);
  return <PoseContext.Provider value={state}>{children}</PoseContext.Provider>;
}

export const usePose = () => useContext(PoseContext);

export function PoseStack({ keys, active, priority = false, className = "" }) {
  // 框宽按最宽的姿势算，所有姿势底部居中对齐。
  const ratio = Math.max(...keys.map((k) => (ART[k].w / ART[k].h) * (ART[k].scale ?? 1)));
  return (
    <div className={`cc-pose-stack ${className}`} style={{ "--ratio": ratio.toFixed(3) }}>
      {keys.map((k) => {
        const a = ART[k];
        const on = k === active;
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={k}
            className={`cc-pose${on ? " is-on" : ""}`}
            src={a.src}
            width={a.w}
            height={a.h}
            alt=""
            style={a.scale ? { "--s": a.scale } : undefined}
            fetchPriority={priority && on ? "high" : "low"}
            decoding="async"
          />
        );
      })}
    </div>
  );
}
