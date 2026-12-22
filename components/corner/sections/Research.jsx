"use client";

// 研究与开源：左边一行一个项目，悬浮锁定；右边的大数字、说明和配图跟着换。
// 窄屏时说明排在清单下面：清单自己不会被推来推去；触屏上点完再把说明滚到眼前。

import { useRef } from "react";
import { RESEARCH, RESEARCH_GROUPS } from "@/lib/corner";
import CurtainLink from "../CurtainLink";
import { TICK } from "../Sound";
import useHoverLock from "../useHoverLock";

const GROUPS = ["research", "oss"];
const isExternal = (href) => href.startsWith("http") || href.endsWith(".pdf");

export default function Research({ lang }) {
  const [lit, bind, setLit] = useHoverLock(RESEARCH[0].key, { delay: 90, tone: TICK });
  const r = RESEARCH.find((x) => x.key === lit) || RESEARCH[0];
  const c = r[lang];
  const href = r.href[lang];
  const panelRef = useRef(null);

  const choose = (key) => {
    setLit(key);
    // 用鼠标时不滚：清单从光标底下滑过去，会把别的项又点亮
    if (!window.matchMedia("(max-width: 960px) and (hover: none)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // 等新内容排好版再滚。一屏放得下就整块露出来，放不下就从开头看起。
    requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const fits = panel.offsetHeight < window.innerHeight - 100;
      panel.scrollIntoView({ block: fits ? "nearest" : "start", behavior: reduce ? "auto" : "smooth" });
    });
  };

  return (
    <div className="cc-research">
      <div className="cc-rlist cc-up" style={{ "--i": 0 }}>
        {GROUPS.map((g) => (
          <section key={g} className="cc-rgroup" aria-labelledby={`rgroup-${g}`}>
            <h2 className="cc-rgroup-label" id={`rgroup-${g}`}>
              {RESEARCH_GROUPS[g][lang]}
            </h2>
            <ul>
              {RESEARCH.filter((x) => x.group === g).map((x) => {
                const on = x.key === r.key;
                return (
                  <li key={x.key}>
                    <button
                      type="button"
                      className={`cc-rrow${on ? " is-lit" : ""}`}
                      aria-pressed={on}
                      aria-controls="research-panel"
                      {...bind(x.key)}
                      onClick={() => choose(x.key)}
                    >
                      <span className="cc-rrow-name">{x[lang].name}</span>
                      <span className="cc-rrow-when">{x[lang].when}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {/* 入场动画放在里面那层：外层自己不动，点完才能准确滚到它 */}
      <div className="cc-rslot" id="research-panel" aria-live="polite" ref={panelRef}>
        <div className="cc-rbig cc-up" style={{ "--i": 1 }}>
          <div className="cc-rbig-body" key={r.key}>
            <p className="cc-rbig-num">{r.big}</p>
            <p className="cc-rbig-cap">{c.cap}</p>
            {c.how && <p className="cc-rbig-how">{c.how}</p>}
            {r.fig && (
              <figure className="cc-rfig">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.fig.src} width={r.fig.w} height={r.fig.h} alt={r.fig[lang]} decoding="async" style={{ "--ar": (r.fig.w / r.fig.h).toFixed(3) }} />
                <figcaption>{r.fig[lang]}</figcaption>
              </figure>
            )}
            <ul className="cc-tags cc-tags--small">
              {c.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            {isExternal(href) ? (
              <a className="cc-btn" href={href} target="_blank" rel="noreferrer">
                {c.cta}
              </a>
            ) : (
              <CurtainLink className="cc-btn" href={href}>
                {c.cta}
              </CurtainLink>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
