"use client";

// 简介：两句话（Tela 链到作品页）、关键词、四条资料、两个按钮，右边一面拍立得墙，旅行和做菜穿插。
// 拍立得也是悬浮锁定：碰到哪张，哪张转正、浮到最上面，保持到碰下一张。

import { ABOUT, UI, sectionHref, wikiHref } from "@/lib/corner";
import CurtainLink from "../CurtainLink";
import useHoverLock from "../useHoverLock";

const TILT = [-6, 4, -3, 5, -4, 3, -5, 6, -2];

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
  const [lit, bind, setLit] = useHoverLock(0, { delay: 60 });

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
        <ul className="cc-tags cc-up" style={{ "--i": 1 }}>
          {a.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <dl className="cc-facts cc-up" style={{ "--i": 2 }}>
          {a.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="cc-actions cc-up" style={{ "--i": 3 }}>
          <CurtainLink className="cc-btn" href={wikiHref("Colar_Wang", lang)}>
            {t.fullBio}
          </CurtainLink>
          <a className="cc-btn cc-btn--ghost" href="/Colar_Wang_Resume.pdf">
            {t.resume}
          </a>
        </p>
      </div>

      <ul className="cc-wall cc-up" style={{ "--i": 2 }} aria-label={a.photosLabel}>
        {ABOUT.photos.map((p, i) => (
          <li
            key={p.src}
            className={`cc-polaroid${lit === i ? " is-lit" : ""}`}
            style={{ "--tilt": `${TILT[i % TILT.length]}deg`, "--i": i }}
          >
            <button type="button" className="cc-polaroid-btn" {...bind(i)} onClick={() => setLit(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} width={p.w} height={p.h} alt={p[lang]} loading="lazy" decoding="async" />
              <span className="cc-polaroid-cap" aria-hidden="true">
                {p[lang]}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
