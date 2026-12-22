// 教育：两张卡片，学位、年份、课程关键词。
// 还在读的学校角上贴一个「未完待续」箭头；有毕业照的学校，旁边压一张拍立得，几张照片交替淡入淡出（纯 CSS）。

import { Fragment } from "react";
import { EDUCATION, UI, pick, wikiHref } from "@/lib/corner";
import CurtainLink from "../CurtainLink";

export default function Education({ lang }) {
  const t = UI[lang];
  return (
    <div className="cc-edu">
      {EDUCATION.map((e, i) => {
        const c = e[lang];
        const photos = e.photos || [];
        return (
          <Fragment key={e.slug}>
            <article className="cc-panel cc-school cc-up" style={{ "--i": i }}>
              <div className="cc-school-main">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="cc-shield" src={e.logo} alt="" loading="lazy" />
                <div className="cc-school-body">
                  <h2 className="cc-card-name">{c.name}</h2>
                  <p className="cc-card-role">{c.role}</p>
                  <p className="cc-card-when">{c.when}</p>
                  <ul className="cc-tags cc-tags--small">
                    {c.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  {c.note && <p className="cc-school-note">{c.note}</p>}
                  <CurtainLink className="cc-link" href={wikiHref(e.slug, lang)}>
                    {t.readMore}
                  </CurtainLink>
                </div>
              </div>
              {e.continued && (
                <p className="cc-continued">
                  <span>
                    <b>{pick(e.continued, lang)}</b>
                  </span>
                </p>
              )}
            </article>
            {photos.length > 0 && (
              <figure className="cc-gradpic cc-up" style={{ "--i": i + 1, "--n": photos.length }}>
                <div className="cc-gradpic-stack">
                  {photos.map((p, k) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={p.src}
                      src={p.src}
                      width={p.w}
                      height={p.h}
                      alt={p[lang]}
                      loading="lazy"
                      decoding="async"
                      style={{ "--k": k }}
                    />
                  ))}
                </div>
                <figcaption>{pick(e.photosCap, lang)}</figcaption>
              </figure>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
