"use client";

// 几张截图来回切：上面一排标签，下面一个固定比例的框，图片按比例装进去，切换时舞台高度不跳。
// live 里给了某一页的现场演示时，那一页放演示，不放截图。

import { useState } from "react";
import { pick } from "@/lib/corner";

export default function ShotSlides({ slides, lang, live = {} }) {
  const [on, setOn] = useState(0);
  const s = slides[on];
  const c = s[lang];
  return (
    <div className="cc-slides">
      <div className="cc-slides-tabs" role="group" aria-label={lang === "zh" ? "切换截图" : "Switch screenshot"}>
        {slides.map((x, i) => (
          <button
            key={x.key}
            type="button"
            className={`cc-slides-tab${i === on ? " is-on" : ""}`}
            aria-pressed={i === on}
            onClick={() => setOn(i)}
          >
            {x[lang].tab}
          </button>
        ))}
      </div>
      <figure className="cc-slides-frame" key={s.key}>
        <div className="cc-slides-box" data-k={s.key} data-live={live[s.key] ? "" : undefined}>
          {live[s.key] || (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={pick(s.src, lang)} width={s.w} height={s.h} alt={c.alt} decoding="async" />
          )}
        </div>
        <figcaption className="cc-demo-label">{c.note}</figcaption>
      </figure>
    </div>
  );
}
