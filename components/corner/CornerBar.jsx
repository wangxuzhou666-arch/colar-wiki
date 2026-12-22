"use client";

// 顶栏（分区页和详情页）：头像回封面、六个分区胶囊、背景音乐开关、语言切换、关闭回封面。跳转都走分镜幕布。
// 窄屏放不下六个胶囊：只留当前分区，点一下展开全部。
// 鼠标碰到别的分区胶囊时「啵」一声，和首页菜单一样（音乐开着才响）。

import { useEffect, useRef, useState } from "react";
import { SECTIONS, UI, homeHref, sectionHref } from "@/lib/corner";
import CurtainLink from "./CurtainLink";
import LangIcon from "./LangIcon";
import { SoundToggle, useSound } from "./Sound";

export default function CornerBar({ lang = "en", active, langHref }) {
  const t = UI[lang];
  const home = homeHref(lang);
  const other = lang === "zh" ? "en" : "zh";
  const current = SECTIONS.find((s) => s.key === active);
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const { pop } = useSound();

  // 展开后，点别处、按 Esc 或窗口变宽都收起。外壳也在听 Esc（回封面），所以在捕获阶段先拦下。
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onDown = (e) => {
      if (!menuRef.current?.contains(e.target)) setOpen(false);
    };
    const narrow = window.matchMedia("(max-width: 960px)");
    const onResize = () => setOpen(false);
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("pointerdown", onDown);
    narrow.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("pointerdown", onDown);
      narrow.removeEventListener("change", onResize);
    };
  }, [open]);

  // 选好就收起。选的是当前页时不会跳转，焦点还给按钮
  const onPick = (key) => {
    setOpen(false);
    if (key === active) toggleRef.current?.focus();
  };

  // 键盘走出菜单也收起
  const onBlur = (e) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
  };

  return (
    <div className="cc-bar">
      <div className="cc-bar-inner">
        <CurtainLink className="cc-bar-home" href={home} word="POW!" direction="back">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/corner/colar-head.webp" alt="" width="38" height="39" />
          <span>Colar Wang</span>
        </CurtainLink>
        <div className="cc-bar-menu" ref={menuRef} onBlur={onBlur}>
          <button
            type="button"
            className="cc-pill is-active cc-bar-toggle"
            ref={toggleRef}
            aria-expanded={open}
            aria-controls="cc-bar-nav"
            onClick={() => setOpen(!open)}
          >
            {current && <span className="sr-only">{t.menu} </span>}
            {current ? current[lang] : t.menu}
            <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
              <path d="M4 8.5l8 8 8-8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <nav className={`cc-bar-nav${open ? " is-open" : ""}`} id="cc-bar-nav" aria-label={t.menu}>
            {SECTIONS.map((s) => (
              <CurtainLink
                key={s.key}
                className={`cc-pill${active === s.key ? " is-active" : ""}`}
                href={sectionHref(s.key, lang)}
                aria-current={active === s.key ? "page" : undefined}
                word="WHOOSH!"
                onClick={() => onPick(s.key)}
                onPointerEnter={(e) => e.pointerType === "mouse" && active !== s.key && pop()}
              >
                <span className="cc-num" aria-hidden="true">
                  {s.num}
                </span>
                {s[lang]}
              </CurtainLink>
            ))}
          </nav>
        </div>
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
