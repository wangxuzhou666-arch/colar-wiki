"use client";

// 分区页头部：标题逐字落下，人物弹入后轻轻上下浮动，并朝鼠标方向小幅倾斜。
// 作品页的人物会随正文里锁定的作品换姿势（通过 PoseProvider）。

import { useEffect, useRef } from "react";
import { UI } from "@/lib/corner";
import { PoseStack, usePose } from "./Pose";

export default function SectionHead({ s, lang, poses }) {
  const t = UI[lang];
  const [pose] = usePose();
  const tiltRef = useRef(null);
  const title = s[lang];

  useEffect(() => {
    const el = tiltRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
        el.style.setProperty("--tilt", `${(Math.max(-1, Math.min(1, dx)) * 4).toFixed(2)}deg`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="cc-head">
      <div className="cc-head-text">
        <span className="cc-badge" aria-hidden="true">
          {s.num}
        </span>
        <h1 className="cc-title" tabIndex={-1} data-page-title aria-label={title}>
          {Array.from(title).map((ch, i) => (
            <span key={i} className="cc-title-ch" style={{ "--i": i }} aria-hidden="true">
              {ch === " " ? " " : ch}
            </span>
          ))}
        </h1>
        <p className="cc-head-lede">{t.lede[s.key]}</p>
      </div>
      <div className="cc-head-art" aria-hidden="true">
        <div className="cc-head-pop">
          <div className="cc-head-tilt" ref={tiltRef}>
            <div className="cc-head-bob">
              <PoseStack keys={poses} active={pose || s.art} priority />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
