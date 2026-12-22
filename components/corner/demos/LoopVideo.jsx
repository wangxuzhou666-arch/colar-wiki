"use client";

// 循环短片：静音自动循环，像动图一样；滚进视口才播放，离开就停，省流量也省电。
// 角落有暂停键（动画超过 5 秒必须能停）；带声音的片子再加一个开声音的按钮，出声时背景音乐让开。
// lights 是 [秒, 颜色] 列表：播到哪，外框的 --light 就跟着换成那一段的颜色。
// 系统开了「减弱动效」时不自动播放，停在封面，点播放才开始。

import { useEffect, useRef, useState } from "react";
import { VIDEO_UI } from "@/lib/corner-demos";
import { useSound } from "../Sound";

export default function LoopVideo({ src, poster, width, height, label, lang, sound = false, soundText = false, lights, className = "" }) {
  const ui = VIDEO_UI[lang];
  const { hush } = useSound();
  const ref = useRef(null);
  const boxRef = useRef(null);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(true);
  const userPaused = useRef(false);

  // 在视口里、标签页也在前台时才播；浏览器不让带声音自动播，就退回静音播。
  const play = () => {
    const v = ref.current;
    v.play().catch((err) => {
      if (err.name !== "NotAllowedError" || v.muted) return;
      v.muted = true;
      v.play().catch(() => {});
    });
  };

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) userPaused.current = true;
    let inView = false;
    const sync = () => {
      if (inView && !document.hidden) {
        if (!userPaused.current) play();
      } else v.pause();
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0.4 }
    );
    io.observe(v);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const audible = sound && !paused && !muted;
  useEffect(() => {
    if (!audible) return;
    hush(true);
    return () => hush(false);
  }, [audible, hush]);

  useEffect(() => {
    if (!lights || paused) return;
    const v = ref.current;
    const box = boxRef.current;
    let raf = 0;
    let shown = "";
    const tick = () => {
      const now = v.currentTime;
      const color = lights.reduce((c, [at, next]) => (at <= now ? next : c), lights[0][1]);
      if (color !== shown) {
        shown = color;
        box.style.setProperty("--light", color);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [lights, paused]);

  const toggle = () => {
    const v = ref.current;
    userPaused.current = !v.paused;
    if (v.paused) play();
    else v.pause();
  };

  const toggleSound = () => {
    const v = ref.current;
    v.muted = !v.muted;
    if (!v.muted && v.paused) {
      userPaused.current = false;
      play();
    }
  };

  const soundLabel = muted ? ui.unmute : ui.mute;

  return (
    <div className={`cc-loop ${className}`} ref={boxRef}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      />
      <div className="cc-loop-controls">
        {sound && (
          <button
            type="button"
            className={`cc-loop-btn${soundText ? " has-text" : ""}`}
            onClick={toggleSound}
            aria-label={soundLabel}
            title={soundLabel}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
              {muted ? <path d="M16 9.5l5 5M21 9.5l-5 5" className="cc-loop-stroke" /> : <path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" className="cc-loop-stroke" />}
            </svg>
            {soundText && <span>{soundLabel}</span>}
          </button>
        )}
        <button type="button" className="cc-loop-btn" onClick={toggle} aria-label={paused ? ui.play : ui.pause} title={paused ? ui.play : ui.pause}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {paused ? <path d="M8 5.5v13l11-6.5z" /> : <path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
