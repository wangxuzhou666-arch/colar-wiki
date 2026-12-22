"use client";

// 云端小灶的宣传片和 Colar 自己做的菜：左边竖屏短片，右边一叠实拍照片。
// 照片也是悬浮锁定：碰到哪张，哪张转正、放大、压到最上面。

import { KITCHEN_REEL } from "@/lib/corner-demos";
import LoopVideo from "./LoopVideo";
import useHoverLock from "../useHoverLock";

const TILT = [-4, 3, -2, 4, -3];

export default function KitchenReel({ lang }) {
  const c = KITCHEN_REEL[lang];
  const v = KITCHEN_REEL.video;
  const [lit, bind, setLit] = useHoverLock(2, { delay: 60 });

  return (
    <div className="cc-reel">
      <h3 className="cc-reel-title">{c.title}</h3>
      <figure className="cc-reel-video">
        <LoopVideo src={v.src} poster={v.poster} width={v.w} height={v.h} label={c.video} lang={lang} sound />
        <figcaption>{c.video}</figcaption>
      </figure>
      <figure className="cc-reel-photos">
        <ul>
          {KITCHEN_REEL.photos.map((p, i) => (
            <li
              key={p.src}
              className={`cc-dishpic${lit === i ? " is-lit" : ""}`}
              style={{ "--tilt": `${TILT[i % TILT.length]}deg`, "--i": i }}
            >
              <button type="button" {...bind(i)} onClick={() => setLit(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} width={p.w} height={p.h} alt={p[lang]} loading="lazy" decoding="async" />
              </button>
            </li>
          ))}
        </ul>
        <figcaption>
          <span>{c.photos}</span>
          <span className="cc-reel-current" aria-live="polite">
            {KITCHEN_REEL.photos[lit][lang]}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
