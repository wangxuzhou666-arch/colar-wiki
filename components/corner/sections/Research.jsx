"use client";

// 研究与开源：左边一行一个项目，悬浮锁定；右边的大数字、说明和配图跟着换。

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
                      onClick={() => setLit(x.key)}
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

      <div className="cc-rbig cc-up" style={{ "--i": 1 }} id="research-panel" aria-live="polite">
        <div className="cc-rbig-body" key={r.key}>
          <p className="cc-rbig-num">{r.big}</p>
          <p className="cc-rbig-cap">{c.cap}</p>
          {c.how && <p className="cc-rbig-how">{c.how}</p>}
          {r.fig && (
            <figure className="cc-rfig">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.fig.src} width={r.fig.w} height={r.fig.h} alt={r.fig[lang]} decoding="async" />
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
  );
}
