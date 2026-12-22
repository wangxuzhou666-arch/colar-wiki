"use client";

// 经历：卡片左右交错，一条 S 形墨线按时间串起每一站。
// 往下滑时墨线跟着画出来，线头顶着 Colar 的头像往前走；墨线到哪一站，那张卡片就从一侧弹回原位，
// 并自动点亮、弹出这一站的关键词便签。悬浮锁定照旧：碰到哪一站就点亮哪一站。
// 窄屏时便签排在卡片下面，而且一直开着：边滚边展开、收起的话，下面的卡片会整段往上跳，墨线也要重画。
// 最后一站之后，虚线接着通向「未完待续」：那段路还没走，墨线不画过去，线头停在最后一站。

import { useEffect, useRef, useState } from "react";
import { EXPERIENCE, UI, wikiHref } from "@/lib/corner";
import CurtainLink from "../CurtainLink";
import { POP, THUD, useSound } from "../Sound";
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
  const [lit, bind, setLit] = useHoverLock(0, { delay: 90, tone: POP });
  const { pop } = useSound();
  const [geo, setGeo] = useState(null);
  const [flow, setFlow] = useState(false);
  const [reached, setReached] = useState(EXPERIENCE.length);
  const wrapRef = useRef(null);
  const inkRef = useRef(null);
  const shadowRef = useRef(null);
  const tipRef = useRef(null);
  const lastReached = useRef(null);
  const endLock = useRef(false);
  const tipY = useRef(null);

  // 量出每个徽章的中心，连成曲线；尺寸变化时重算。
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const centerOf = (el) => {
      const o = offsetIn(el, wrap);
      return { x: Math.round(o.x + el.offsetWidth / 2), y: Math.round(o.y + el.offsetHeight / 2) };
    };
    const measure = () => {
      const points = [...wrap.querySelectorAll(".cc-stop-badge")].map(centerOf);
      // 「未完待续」那段单独一条虚线，不并进墨线的路径：减少动态效果时墨线整条画满，这段也不会被画实。
      const sign = wrap.querySelector(".cc-path-next .cc-continued span");
      const next = sign && points.length ? curveThrough([points[points.length - 1], centerOf(sign)]) : null;
      const stacked = getComputedStyle(wrap.querySelector(".cc-note")).position !== "absolute";
      setGeo({ w: wrap.offsetWidth, h: wrap.offsetHeight, d: curveThrough(points), next, ys: points.map((p) => p.y), stacked });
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

    // 重新量过尺寸（转屏、改窗口大小）时，从线头现在的高度接着画，不从头再来一遍。
    let current = tipY.current === null ? 0 : lengthAtY(tipY.current);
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
      tipY.current = pt.y;
      tip.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
      if (current !== target) frame = requestAnimationFrame(paint);
    };
    const update = () => {
      const y = window.innerHeight * TIP_AT - wrap.getBoundingClientRect().top;
      const byLine = Math.max(1, geo.ys.filter((stopY) => stopY <= y + 8).length);
      // 窗口很高时，滚到底线头也碰不到最后一站：滚到底就算走完。往回滚过倒数第二站才解除，
      // 免得最后一站的便签展开、页面高度一变，又在最后两站之间来回跳。放在 ref 里，重新量尺寸时不丢。
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atEnd) endLock.current = true;
      else if (byLine < geo.ys.length - 1) endLock.current = false;
      target = endLock.current ? total : lengthAtY(y);
      setReached(endLock.current ? geo.ys.length : byLine);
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

  // 墨线走到新的一站（或滚回上一站），便签跟着换过去；往下走到新的一站时「咚」一声，像盖了个章。
  useEffect(() => {
    if (!flow) return;
    if (lastReached.current !== null && lastReached.current !== reached) {
      setLit(reached - 1, true);
      if (reached > lastReached.current) pop(THUD);
    }
    lastReached.current = reached;
  }, [reached, flow, setLit, pop]);

  return (
    <div className={`cc-path cc-up${flow ? " is-flow" : ""}`} style={{ "--i": 0 }} ref={wrapRef}>
      {geo && (
        <svg className="cc-path-line" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true">
          <path className="cc-path-track" d={geo.d} />
          {geo.next && <path className="cc-path-track cc-path-future" d={geo.next} />}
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
                aria-expanded={geo?.stacked ? undefined : on}
                aria-controls={`stop-note-${i}`}
                {...bind(i)}
                onClick={() => setLit(i)}
              >
                <span className={`cc-stop-badge${it.badge === "photo" ? " is-photo" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.logo} alt="" loading="lazy" />
                </span>
                <span className="cc-stop-text">
                  <span className="cc-stop-name">{c.name}</span>
                  <span className="cc-stop-role">{c.role}</span>
                  <span className="cc-stop-when">{c.when}</span>
                </span>
              </button>
              <div id={`stop-note-${i}`} className="cc-note" hidden={!on && !geo?.stacked}>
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
      <div className={`cc-path-next${reached >= EXPERIENCE.length ? " is-reached" : ""}`}>
        <p className="cc-continued">
          <span>
            <b>{t.continued}</b>
          </span>
        </p>
      </div>
    </div>
  );
}
