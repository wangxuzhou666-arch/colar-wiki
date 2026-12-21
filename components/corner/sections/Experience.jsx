"use client";

// 经历：卡片左右交错，一条 S 形墨线按时间串起每一站。
// 往下滑时墨线跟着画出来，线头顶着 Colar 的头像往前走；墨线到哪一站，那张卡片就从一侧弹回原位，
// 并自动点亮、弹出这一站的关键词便签。悬浮锁定照旧：碰到哪一站就点亮哪一站。

import { useEffect, useRef, useState } from "react";
import { EXPERIENCE, UI, wikiHref } from "@/lib/corner";
import CurtainLink from "../CurtainLink";
import useHoverLock from "../useHoverLock";

// 线头停在视口这个高度：内容往上走，线头留在眼前。
const TIP_AT = 0.62;

// 元素在容器里的布局位置（不受卡片入场位移和点亮时的旋转影响）。
function offsetIn(el, root) {
  let x = 0;
  let y = 0;
  while (el && el !== root) {
    x += el.offsetLeft;
    y += el.offsetTop;
    el = el.offsetParent;
  }
  return { x, y };
}

// 相邻两站之间用竖直切线的三次贝塞尔连接：从上一站往下出发，横着荡过中缝，从上方进入下一站。
function curveThrough(points) {
  return points
    .map((p, i) => {
      if (i === 0) return `M${p.x},${p.y}`;
      const q = points[i - 1];
      const k = (p.y - q.y) * 0.55;
      return `C${q.x},${q.y + k} ${p.x},${p.y - k} ${p.x},${p.y}`;
    })
    .join(" ");
}

export default function Experience({ lang }) {
  const t = UI[lang];
  const [lit, bind, setLit] = useHoverLock(0, { delay: 90 });
  const [geo, setGeo] = useState(null);
  const [flow, setFlow] = useState(false);
  const [reached, setReached] = useState(EXPERIENCE.length);
  const wrapRef = useRef(null);
  const inkRef = useRef(null);
  const shadowRef = useRef(null);
  const tipRef = useRef(null);
  const lastReached = useRef(null);

  // 量出每个徽章的中心，连成曲线；尺寸变化时重算。
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const measure = () => {
      const points = [...wrap.querySelectorAll(".cc-stop-badge")].map((b) => {
        const o = offsetIn(b, wrap);
        return { x: Math.round(o.x + b.offsetWidth / 2), y: Math.round(o.y + b.offsetHeight / 2) };
      });
      setGeo({ w: wrap.offsetWidth, h: wrap.offsetHeight, d: curveThrough(points), ys: points.map((p) => p.y) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [lang]);

  // 滚动驱动：目标长度跟着滚动走，实际画出的长度每帧追上去一点，墨线和线头始终同步、不会一顿一顿。
  useEffect(() => {
    const wrap = wrapRef.current;
    const ink = inkRef.current;
    const shadow = shadowRef.current;
    const tip = tipRef.current;
    if (!geo || !wrap || !ink || !shadow || !tip) return;

    const total = ink.getTotalLength();
    for (const p of [ink, shadow]) p.style.strokeDasharray = `${total} ${total}`;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const p of [ink, shadow]) p.style.strokeDashoffset = "0";
      setFlow(false);
      setReached(EXPERIENCE.length);
      return;
    }
    setFlow(true);

    // 曲线从上往下单调前进，按高度查长度用一张采样表就够了。
    const table = [];
    for (let i = 0; i <= 160; i++) {
      const len = (total * i) / 160;
      table.push([len, ink.getPointAtLength(len).y]);
    }
    const lengthAtY = (y) => {
      if (y <= table[0][1]) return 0;
      for (let i = 1; i < table.length; i++) {
        const [l1, y1] = table[i];
        if (y1 >= y) {
          const [l0, y0] = table[i - 1];
          return l0 + ((y - y0) / Math.max(y1 - y0, 0.001)) * (l1 - l0);
        }
      }
      return total;
    };

    let current = 0;
    let target = 0;
    let frame = 0;
    const paint = () => {
      frame = 0;
      current += (target - current) * 0.16;
      if (Math.abs(target - current) < 0.5) current = target;
      const offset = String(total - current);
      ink.style.strokeDashoffset = offset;
      shadow.style.strokeDashoffset = offset;
      const pt = ink.getPointAtLength(current);
      tip.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
      if (current !== target) frame = requestAnimationFrame(paint);
    };
    const update = () => {
      const y = window.innerHeight * TIP_AT - wrap.getBoundingClientRect().top;
      target = lengthAtY(y);
      setReached(Math.max(1, geo.ys.filter((stopY) => stopY <= y + 8).length));
      if (!frame) frame = requestAnimationFrame(paint);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [geo]);

  // 墨线走到新的一站（或滚回上一站），便签跟着换过去。
  useEffect(() => {
    if (!flow) return;
    if (lastReached.current !== null && lastReached.current !== reached) setLit(reached - 1);
    lastReached.current = reached;
  }, [reached, flow, setLit]);

  return (
    <div className={`cc-path cc-up${flow ? " is-flow" : ""}`} style={{ "--i": 0 }} ref={wrapRef}>
      {geo && (
        <svg className="cc-path-line" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true">
          <path className="cc-path-track" d={geo.d} />
          <path className="cc-path-shadow" d={geo.d} ref={shadowRef} />
          <path className="cc-path-ink" d={geo.d} ref={inkRef} />
        </svg>
      )}
      <span className="cc-path-tip" ref={tipRef} hidden={!geo} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/corner/colar-head.webp" alt="" width="38" height="39" />
      </span>
      <ol className="cc-stops">
        {EXPERIENCE.map((it, i) => {
          const c = it[lang];
          const on = lit === i;
          const cls = ["cc-stop", i % 2 && "is-right", on && "is-lit", i < reached && "is-reached"].filter(Boolean).join(" ");
          return (
            <li key={it.slug} className={cls}>
              <button
                type="button"
                className="cc-stop-card"
                aria-expanded={on}
                aria-controls={`stop-note-${i}`}
                {...bind(i)}
                onClick={() => setLit(i)}
              >
                <span className={`cc-stop-badge${it.logo ? "" : " is-pin"}`}>
                  {it.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={it.logo} alt="" loading="lazy" />
                  ) : (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.5a7 7 0 00-7 7c0 5.2 7 12 7 12s7-6.8 7-12a7 7 0 00-7-7z" />
                      <circle cx="12" cy="9.5" r="2.6" />
                    </svg>
                  )}
                </span>
                <span className="cc-stop-text">
                  <span className="cc-stop-name">{c.name}</span>
                  <span className="cc-stop-role">{c.role}</span>
                  <span className="cc-stop-when">{c.when}</span>
                </span>
              </button>
              <div id={`stop-note-${i}`} className="cc-note" hidden={!on}>
                <ul className="cc-tags cc-tags--small">
                  {c.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <p>{c.line}</p>
                <CurtainLink className="cc-link" href={wikiHref(it.slug, lang)}>
                  {t.readMore}
                </CurtainLink>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
