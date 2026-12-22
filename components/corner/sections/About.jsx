"use client";

// 简介：做什么一句、求职方向一句、两个按钮（简历放主位，第一屏就能点到）、四条资料（Tela 链到作品页），右边一面六张的拍立得墙，旅行和做菜穿插，街舞那张点进去看视频。
// 拍立得排成对齐的网格，也是悬浮锁定：碰到哪张，哪张歪一下、浮到最上面，保持到碰下一张。

import { ABOUT, UI, sectionHref, wikiHref } from "@/lib/corner";
import CurtainLink from "../CurtainLink";
import { POP } from "../Sound";
import useHoverLock from "../useHoverLock";

// [文字] 链到作品页，{文字} 整组不断行，其余原样输出。
function richLine(text, lang) {
  return text.split(/(\[[^\]]+\]|\{[^}]+\})/).map((part, i) => {
    if (part.startsWith("[")) {
      return (
        <CurtainLink key={i} className="cc-about-link" href={sectionHref("works", lang)}>
          {part.slice(1, -1)}
        </CurtainLink>
      );
    }
    if (part.startsWith("{")) {
      return (
        <span key={i} className="cc-nowrap">
          {part.slice(1, -1)}
        </span>
      );
    }
    return part;
  });
}

export default function About({ lang }) {
  const t = UI[lang];
  const a = ABOUT[lang];
  const [lit, bind, setLit] = useHoverLock(null, { delay: 60, tone: POP });

  return (
    <div className="cc-about">
      <div className="cc-about-text">
        <p className="cc-about-line cc-up" style={{ "--i": 0 }}>
          {a.line.map((sentence) => (
            <span key={sentence} className="cc-about-sentence">
              {richLine(sentence, lang)}
            </span>
          ))}
        </p>
        <p className="cc-actions cc-up" style={{ "--i": 1 }}>
          <a className="cc-btn" href="/Colar_Wang_Resume.pdf">
            {t.resume}
          </a>
          <CurtainLink className="cc-btn cc-btn--ghost" href={wikiHref("Colar_Wang", lang)}>
            {t.fullBio}
          </CurtainLink>
        </p>
        <dl className="cc-facts cc-up" style={{ "--i": 2 }}>
          {a.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{richLine(v, lang)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ul className="cc-wall cc-up" style={{ "--i": 2 }} aria-label={a.photosLabel}>
        {ABOUT.photos.map((p, i) => {
          const body = (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} width={p.w} height={p.h} alt={p.video ? "" : p[lang]} loading="lazy" decoding="async" />
              <span className="cc-polaroid-cap" aria-hidden="true">
                {p[lang]}
              </span>
            </>
          );
          return (
            <li key={p.src} className={`cc-polaroid${lit === i ? " is-lit" : ""}`} style={{ "--i": i }}>
              {p.video ? (
                <CurtainLink
                  className="cc-polaroid-btn"
                  href={sectionHref(p.video.section, lang) + p.video.hash}
                  aria-label={p.video[lang]}
                  {...bind(i)}
                >
                  {body}
                  <span className="cc-polaroid-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M8 5.5v13l11-6.5z" />
                    </svg>
                  </span>
                </CurtainLink>
              ) : (
                <button type="button" className="cc-polaroid-btn" {...bind(i)} onClick={() => setLit(i)}>
                  {body}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
