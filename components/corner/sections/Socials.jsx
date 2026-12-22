"use client";

// 社交：最上面是街舞视频，接着一条旅行照片分格；中间是账号卡片（名字旁带品牌图标，悬停弹性倾斜，邮箱卡片点击复制）；最后是 GitHub 主页 README 里列出的项目。

import { useEffect, useRef, useState } from "react";
import { DANCE, GITHUB_HOME, REPOS, SOCIALS, SOCIAL_UI, TRAVEL, pick } from "@/lib/corner";
import LoopVideo from "../demos/LoopVideo";
import SocialIcon from "../SocialIcon";
import { POP } from "../Sound";
import useHoverLock from "../useHoverLock";

const TILT = [-1.5, 1, -0.8, 1.4, -1.1];
const IG = SOCIALS.find((s) => s.key === "instagram");

export default function Socials({ lang }) {
  const ui = SOCIAL_UI[lang];
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  const [lit, bind, setLit] = useHoverLock(null, { delay: 60, tone: POP });

  useEffect(() => () => clearTimeout(timer.current), []);

  // 有剪贴板就复制邮箱，复制失败或没有剪贴板时照常打开 mailto。
  const copyEmail = async (e, s) => {
    if (!navigator.clipboard) return;
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(s.handle);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = s.href;
    }
  };

  return (
    <>
      {/* 入场动画放在里面的元素上：#dance 自己不动，从 About 跳过来时才能准确停在标题上 */}
      <section className="cc-dance" id="dance" aria-labelledby="dance-title">
        <h2 className="cc-repos-title cc-up" id="dance-title">
          {DANCE[lang].title}
        </h2>
        <LoopVideo
          className="cc-dance-video cc-up"
          src={DANCE.src}
          poster={DANCE.poster}
          width={DANCE.w}
          height={DANCE.h}
          label={DANCE[lang].label}
          lang={lang}
          lights={DANCE.lights}
          sound
          soundText
          autoSound
        />
      </section>

      <section className="cc-travel cc-up" style={{ "--i": 1 }} aria-labelledby="travel-title">
        <div className="cc-travel-head">
          <h2 className="cc-repos-title" id="travel-title">
            {ui.travel}
          </h2>
          <a className="cc-link" href={IG.href} target="_blank" rel="noreferrer">
            {ui.moreIg}
          </a>
        </div>
        <ul className="cc-strip">
          {TRAVEL.map((p, i) => (
            <li
              key={p.src}
              className={`cc-strip-panel${lit === i ? " is-lit" : ""}`}
              style={{ "--ar": (p.w / p.h).toFixed(3), "--tilt": `${TILT[i % TILT.length]}deg` }}
            >
              <button type="button" {...bind(i)} onClick={() => setLit(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} width={p.w} height={p.h} alt={p[lang]} loading="lazy" decoding="async" />
                <span className="cc-strip-cap" aria-hidden="true">
                  {p[lang]}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="cc-find" aria-labelledby="find-title">
        <h2 className="cc-repos-title cc-up" id="find-title" style={{ "--i": 2 }}>
          {ui.find}
        </h2>
        <ul className="cc-socials">
        {SOCIALS.map((s, i) => {
          const external = s.href?.startsWith("http");
          const body = (
            <>
              <span className="cc-social-title">
                <SocialIcon name={s.key} />
                <span className="cc-social-name">{pick(s.name, lang)}</span>
              </span>
              {s.note && <span className="cc-social-note">{pick(s.note, lang)}</span>}
              <span className="cc-social-handle">{s.handle}</span>
              {s.copy && <span className="cc-social-hint">{copied ? ui.copied : ui.copy}</span>}
            </>
          );
          return (
            <li key={s.key} className={`cc-up${s.copy ? " is-wide" : ""}`} style={{ "--i": i + 3 }}>
              {s.href ? (
                <a
                  className={`cc-social cc-social--${s.key}${s.copy && copied ? " is-copied" : ""}`}
                  href={s.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  onClick={s.copy ? (e) => copyEmail(e, s) : undefined}
                >
                  {body}
                </a>
              ) : (
                <div className={`cc-social cc-social--${s.key} is-static`}>{body}</div>
              )}
            </li>
          );
        })}
        </ul>
      </section>
      <span className="sr-only" aria-live="polite">
        {copied ? ui.copied : ""}
      </span>

      <section className="cc-repos" aria-labelledby="repos-title">
        <h2 className="cc-repos-title cc-up" id="repos-title" style={{ "--i": SOCIALS.length + 3 }}>
          {ui.repos}
        </h2>
        <ul className="cc-repo-list">
          {REPOS.map((r, k) => (
            <li key={r.name} className="cc-up" style={{ "--i": SOCIALS.length + 4 + k }}>
              <a className="cc-repo" href={r.href} target="_blank" rel="noreferrer">
                <span className="cc-repo-name">{r.name}</span>
                <span className="cc-repo-line">{r[lang]}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="cc-actions cc-up" style={{ "--i": SOCIALS.length + 4 + REPOS.length }}>
          <a className="cc-btn cc-btn--ghost" href={GITHUB_HOME} target="_blank" rel="noreferrer">
            {ui.allRepos}
          </a>
        </p>
      </section>
    </>
  );
}
