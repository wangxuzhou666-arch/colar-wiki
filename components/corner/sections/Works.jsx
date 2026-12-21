"use client";

// 作品：左边清单悬浮锁定，右边舞台换成对应作品的 demo、关键词和数字。
// 鼠标停留 140ms 才切换，斜着划向舞台时不会误切到别的作品。锁定时分区头像换成对应姿势。

import { useEffect } from "react";
import { UI, WORKS, pick, wikiHref } from "@/lib/corner";
import CurtainLink from "../CurtainLink";
import { usePose } from "../Pose";
import { TICK } from "../Sound";
import useHoverLock from "../useHoverLock";
import TelaFlow from "../demos/TelaFlow";
import Agent2BCard from "../demos/Agent2BCard";
import FridgeGame from "../demos/FridgeGame";
import KitchenReel from "../demos/KitchenReel";
import ShotSlides from "../demos/ShotSlides";
import StripFlow from "../demos/StripFlow";

const KEYS = WORKS.map((w) => w.key);

export default function Works({ lang }) {
  const t = UI[lang];
  const [lit, bind, setLit] = useHoverLock(KEYS[0], { delay: 140, tone: TICK });
  const [, setPose] = usePose();
  const w = WORKS.find((x) => x.key === lit) || WORKS[0];
  const c = w[lang];

  useEffect(() => setPose(w.pose), [w.pose, setPose]);

  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = KEYS[(KEYS.indexOf(w.key) + step + KEYS.length) % KEYS.length];
    setLit(next);
    document.getElementById(`work-tab-${next}`)?.focus();
  };

  return (
    <div className="cc-works">
      <div
        className="cc-worklist cc-up"
        style={{ "--i": 0 }}
        role="tablist"
        aria-orientation="vertical"
        aria-label={lang === "zh" ? "作品" : "Works"}
        onKeyDown={onKeyDown}
      >
        {WORKS.map((x) => {
          const on = x.key === w.key;
          return (
            <button
              key={x.key}
              id={`work-tab-${x.key}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="work-stage"
              tabIndex={on ? 0 : -1}
              className={`cc-worktab${on ? " is-lit" : ""}`}
              {...bind(x.key)}
              onClick={() => setLit(x.key)}
            >
              <span className="cc-worktab-name">{x[lang].name}</span>
              <span className="cc-worktab-line">{x[lang].line}</span>
            </button>
          );
        })}
      </div>

      <section
        id="work-stage"
        className="cc-stage cc-up"
        style={{ "--i": 1 }}
        role="tabpanel"
        aria-labelledby={`work-tab-${w.key}`}
      >
        <div className="cc-stage-body" key={w.key}>
          <div className="cc-stage-demo">
            {w.demo === "tela" && <TelaFlow lang={lang} />}
            {w.demo === "agent2b" && <Agent2BCard lang={lang} />}
            {w.demo === "fridge" && (
              <>
                <FridgeGame lang={lang} />
                <KitchenReel lang={lang} />
              </>
            )}
            {w.demo === "slides" && (
              <ShotSlides slides={w.slides} lang={lang} live={w.key === "flightstrip" ? { strip: <StripFlow lang={lang} /> } : undefined} />
            )}
            {w.demo === "shot" && (
              <figure className="cc-shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pick(w.shot.src, lang)} width={w.shot.w} height={w.shot.h} alt={c.shotAlt} loading="lazy" />
                {c.shotNote && <figcaption className="cc-demo-label">{c.shotNote}</figcaption>}
              </figure>
            )}
          </div>

          <div className="cc-stage-info">
            {c.pitch && <p className="cc-stage-pitch cc-rise">{c.pitch}</p>}
            <div className="cc-stage-meta cc-rise">
              {w.logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="cc-logo" src={w.logo} alt="" width="52" height="52" loading="lazy" />
              )}
              <div>
                <h2 className="cc-stage-name">{c.name}</h2>
                <p className="cc-stage-sub">{c.meta}</p>
              </div>
            </div>
            <ul className="cc-tags cc-rise">
              {c.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            {c.stats.length > 0 && (
              <dl className="cc-stats cc-rise">
                {c.stats.map(([n, cap]) => (
                  <div key={cap}>
                    <dt>{n}</dt>
                    <dd>{cap}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="cc-actions cc-rise">
              {w.slug && (
                <CurtainLink className="cc-btn" href={wikiHref(w.slug, lang)}>
                  {t.readMore}
                </CurtainLink>
              )}
              {w.links.map((l) => (
                <a key={l.href} className="cc-btn cc-btn--ghost" href={l.href} target="_blank" rel="noreferrer">
                  {l[lang]}
                </a>
              ))}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
