"use client";

// 封面：只有名字和六个分区入口。
// 悬浮锁定对齐参考站：碰到哪项就点亮哪项，离开不熄灭；点亮时主角换成该分区的姿势、
// 气泡换台词、朝菜单方向倾斜、背后的放射线转一小格。点击先弹一下，330ms 后拉幕布进分区页。

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ART, SECTIONS, UI, homeHref, sectionHref } from "@/lib/corner";
import { useCurtain } from "./CornerShell";
import CurtainLink from "./CurtainLink";
import { PoseStack } from "./Pose";
import useHoverLock from "./useHoverLock";
import LangIcon from "./LangIcon";
import { SoundToggle, useSound } from "./Sound";

const POSES = ["hello", ...SECTIONS.map((s) => s.art)];
// 菜单在主角左边，越靠上的项，主角往左倾得越多。
const LEAN = [-5, -4.2, -3.4, -2.6, -1.8, -1];
const SPRING = "cubic-bezier(.34,1.56,.64,1)";

export default function Cover({ lang = "en" }) {
  const t = UI[lang];
  const other = lang === "zh" ? "en" : "zh";
  const { navigate } = useCurtain();
  const router = useRouter();
  const [lit, bind, setLit] = useHoverLock(null);
  const [step, setStep] = useState(0);
  const links = useRef({});
  const { pop } = useSound();

  useEffect(() => {
    if (!lit) return;
    setStep((n) => n + 1);
    pop();
  }, [lit, pop]);

  // 旧版单页的 #works 这类锚点，转到对应的分区页。
  useEffect(() => {
    const key = window.location.hash.slice(1);
    if (SECTIONS.some((s) => s.key === key)) router.replace(sectionHref(key, lang));
  }, [router, lang]);

  const index = SECTIONS.findIndex((s) => s.key === lit);
  const current = index >= 0 ? SECTIONS[index] : null;
  const pose = current ? current.art : "hello";

  const open = (e, s) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setLit(s.key);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      links.current[s.key]?.animate([{ transform: "scale(1.15)" }, { transform: "scale(1)" }], {
        duration: 350,
        easing: SPRING,
      });
    }
    setTimeout(() => navigate(sectionHref(s.key, lang), { word: "ZOOM!" }), reduce ? 0 : 330);
  };

  return (
    <div className="cc cc-coverpage" lang={lang === "zh" ? "zh-CN" : "en"}>
      <main className="cc-cover">
        <div className="cc-rays-step" style={{ "--step": step }} aria-hidden="true">
          <div className="cc-rays" />
        </div>

        <div className="cc-cover-inner cc-wrap">
          <div className="cc-cover-text">
            <p className="cc-hello">{t.hello}</p>
            <h1 className="cc-name" tabIndex={-1} data-page-title>
              <span>Colar</span> <span>Wang</span>
            </h1>
            <nav aria-label={t.menu}>
              <ol className="cc-menu">
                {SECTIONS.map((s, i) => (
                  <li key={s.key} style={{ "--i": i }}>
                    <Link
                      href={sectionHref(s.key, lang)}
                      ref={(el) => {
                        links.current[s.key] = el;
                      }}
                      className={lit === s.key ? "is-lit" : undefined}
                      {...bind(s.key)}
                      onClick={(e) => open(e, s)}
                    >
                      <span className="cc-num" aria-hidden="true">
                        {s.num}
                      </span>
                      <span className="cc-menu-label">{s[lang]}</span>
                      <svg className="cc-menu-arrow" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 12h15M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="cc-cover-tools">
              <SoundToggle lang={lang} />
              <CurtainLink
                className="cc-pill cc-lang"
                href={homeHref(other)}
                hrefLang={other === "zh" ? "zh-CN" : "en"}
                aria-label={t.langLabel}
                title={t.langLabel}
                word="POW!"
              >
                <LangIcon />
              </CurtainLink>
            </div>
          </div>

          <figure
            className={`cc-hero${current ? " is-lit" : ""}`}
            style={{ "--lean": `${current ? LEAN[index] : 0}deg`, "--hs": ART[pose].scale ?? 1 }}
            role="img"
            aria-label={lang === "zh" ? "Colar 的卡通形象" : "Cartoon of Colar"}
          >
            <p className="cc-bubble" key={lit || "idle"} aria-hidden="true">
              {current ? t.peek[current.key] : t.bubble}
            </p>
            <div className="cc-hero-rise">
              <div className="cc-hero-lean">
                <div className="cc-hero-sway">
                  <PoseStack keys={POSES} active={pose} priority />
                </div>
              </div>
            </div>
          </figure>
        </div>
      </main>
    </div>
  );
}
