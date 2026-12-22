"use client";

// 顶栏（分区页和详情页）：头像回封面、六个分区胶囊、背景音乐开关、语言切换、关闭回封面。跳转都走分镜幕布。
// 鼠标碰到别的分区胶囊时「啵」一声，和首页菜单一样（音乐开着才响）。

import { useEffect, useRef } from "react";
import { SECTIONS, UI, homeHref, sectionHref } from "@/lib/corner";
import CurtainLink from "./CurtainLink";
import LangIcon from "./LangIcon";
import { SoundToggle, useSound } from "./Sound";

export default function CornerBar({ lang = "en", active, langHref }) {
  const t = UI[lang];
  const home = homeHref(lang);
  const other = lang === "zh" ? "en" : "zh";
  const navRef = useRef(null);
  const { pop } = useSound();

  // 手机上胶囊横向滚动：把当前分区滚到中间。
  useEffect(() => {
    const nav = navRef.current;
    const pill = nav?.querySelector(".is-active");
    if (!nav || !pill || nav.scrollWidth <= nav.clientWidth) return;
    // offsetLeft 是相对有定位的顶栏算的，会多出头像那一段；这里按导航条自身的坐标算。
    const left = pill.getBoundingClientRect().left - nav.getBoundingClientRect().left + nav.scrollLeft;
    nav.scrollLeft = left - nav.clientWidth / 2 + pill.offsetWidth / 2;
  }, [active]);

  return (
    <div className="cc-bar">
      <div className="cc-bar-inner">
        <CurtainLink className="cc-bar-home" href={home} word="POW!" direction="back">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/corner/colar-head.webp" alt="" width="38" height="39" />
          <span>Colar Wang</span>
        </CurtainLink>
        <nav className="cc-bar-nav" aria-label={t.menu} ref={navRef}>
          {SECTIONS.map((s) => (
            <CurtainLink
              key={s.key}
              className={`cc-pill${active === s.key ? " is-active" : ""}`}
              href={sectionHref(s.key, lang)}
              aria-current={active === s.key ? "page" : undefined}
              word="WHOOSH!"
              onPointerEnter={(e) => e.pointerType === "mouse" && active !== s.key && pop()}
            >
              {s[lang]}
            </CurtainLink>
          ))}
        </nav>
        <SoundToggle lang={lang} className="cc-bar-sound" />
        <CurtainLink
          className="cc-pill cc-lang cc-bar-lang"
          href={langHref}
          hrefLang={other === "zh" ? "zh-CN" : "en"}
          aria-label={t.langLabel}
          title={t.langLabel}
          word="POW!"
        >
          <LangIcon />
        </CurtainLink>
        <CurtainLink className="cc-bar-close" href={home} aria-label={t.back} title={t.back} word="POW!" direction="back">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
        </CurtainLink>
      </div>
    </div>
  );
}
