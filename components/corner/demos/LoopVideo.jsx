"use client";

// 循环短片：静音自动循环，像动图一样；滚进视口才播放，离开就停，省流量也省电。
// 角落有暂停键（动画超过 5 秒必须能停）；带声音的片子再加一个开声音的按钮。
// 系统开了「减弱动效」时不自动播放，停在封面，点播放才开始。

import { useEffect, useRef, useState } from "react";
import { VIDEO_UI } from "@/lib/corner-demos";

export default function LoopVideo({ src, poster, width, height, label, lang, sound = false, className = "" }) {
  const ui = VIDEO_UI[lang];
  const ref = useRef(null);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(true);
  const userPaused = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) userPaused.current = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) v.play().catch(() => {});
        if (!entry.isIntersecting) v.pause();
      },
      { threshold: 0.4 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const toggleSound = () => {
    const v = ref.current;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    }
  };

  return (
    <div className={`cc-loop ${className}`}>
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
      />
      <div className="cc-loop-controls">
        {sound && (
          <button type="button" className="cc-loop-btn" onClick={toggleSound} aria-label={muted ? ui.unmute : ui.mute} title={muted ? ui.unmute : ui.mute}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
              {muted ? <path d="M16 9.5l5 5M21 9.5l-5 5" className="cc-loop-stroke" /> : <path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" className="cc-loop-stroke" />}
            </svg>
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
