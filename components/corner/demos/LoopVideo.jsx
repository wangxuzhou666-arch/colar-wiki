"use client";

// 循环短片：静音自动循环，像动图一样；滚进视口才播放，离开就停，省流量也省电。
// 角落有暂停键（动画超过 5 秒必须能停）；带声音的片子再加一个开声音的按钮，出声时背景音乐让开。
// autoSound：网站声音开着时，滚到这支片子就淡入原声、背景音乐让开，滑走再切回背景音乐。
// 浏览器不许没被点过的页面出声，所以直接打开这一页的人先看到静音画面，点一下任意位置才有声音。
// lights 是 [秒, 颜色] 列表：播到哪，外框的 --light 就跟着换成那一段的颜色。
// 系统开了「减弱动效」时不自动播放，停在封面，点播放才开始。

import { useCallback, useEffect, useRef, useState } from "react";
import { VIDEO_UI } from "@/lib/corner-demos";
import { GESTURES, useSound } from "../Sound";

export default function LoopVideo({ src, poster, width, height, label, lang, sound = false, soundText = false, autoSound = false, lights, className = "" }) {
  const ui = VIDEO_UI[lang];
  const { on, playing, hush } = useSound();
  const ref = useRef(null);
  const boxRef = useRef(null);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const userPaused = useRef(false);
  const choice = useRef(null); // 访客自己按过声音键：true 要声音，false 不要；没按过就是 null
  const fading = useRef(0);

  // 浏览器不让带声音播，就退回静音播。结果是「有没有真的带着声音播起来」。
  const play = useCallback(() => {
    const v = ref.current;
    return v.play().then(
      () => !v.muted,
      (err) => {
        if (err.name === "NotAllowedError" && !v.muted) {
          v.muted = true;
          v.play().catch(() => {});
        }
        return false;
      }
    );
  }, []);

  // 原声淡入淡出（iOS 上 volume 是只读的，那里就是直接切）。
  const fade = useCallback((to, ms, then) => {
    cancelAnimationFrame(fading.current);
    const v = ref.current;
    const from = v.volume;
    const begin = performance.now();
    const step = (now) => {
      const k = Math.min(1, Math.max(0, (now - begin) / Math.max(ms, 1)));
      v.volume = from + (to - from) * k;
      if (k < 1) fading.current = requestAnimationFrame(step);
      else then?.();
    };
    fading.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) userPaused.current = true;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(fading.current);
    };
  }, []);

  // 在视口里、标签页也在前台时才播；滑走时原声先淡出再停。
  useEffect(() => {
    const v = ref.current;
    const sync = () => {
      if (document.hidden) v.pause();
      else if (!inView) fade(0, v.muted || v.paused ? 0 : 300, () => v.pause());
      else {
        fade(1, 500);
        if (!userPaused.current) play();
      }
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [inView, play, fade]);

  // 网站的声音开关一动，就重新跟着它走，不再记着之前在视频上按过什么。
  useEffect(() => {
    choice.current = null;
  }, [on]);

  useEffect(() => {
    if (!autoSound || !inView) return;
    const v = ref.current;
    const wanted = () => choice.current ?? on;
    if (!wanted()) {
      v.muted = true;
      return;
    }
    const speak = () => {
      if (!v.muted || !wanted() || userPaused.current) return;
      v.volume = 0;
      v.muted = false;
      // 浏览器没让出声：把拦下的背景音乐还回去，不然音乐会一直停着
      play().then((heard) => heard || hush(false));
      fade(1, 500);
    };
    if (playing || navigator.userActivation?.hasBeenActive) speak();
    // 还没被点过：等第一次点击，同时拦下背景音乐，免得它先响一声。
    // 视频本来就停着（访客按过暂停，或系统开了减弱动效）时不拦，让背景音乐照常放。
    const onGesture = (e) => {
      if (!v.muted || !wanted() || userPaused.current) return;
      if (e.target instanceof Element && e.target.closest(".cc-sound, .cc-loop-btn")) return;
      hush(true);
      speak();
    };
    GESTURES.forEach((type) => window.addEventListener(type, onGesture, true));
    return () => GESTURES.forEach((type) => window.removeEventListener(type, onGesture, true));
  }, [autoSound, inView, on, playing, play, fade, hush]);

  // 刚拦下音乐、原声还没响就换了页：离开时也要还回去
  useEffect(() => {
    if (!autoSound) return;
    return () => hush(false);
  }, [autoSound, hush]);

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
    if (v.paused) {
      if (autoSound && (choice.current ?? on)) v.muted = false;
      play();
    } else v.pause();
  };

  const toggleSound = () => {
    const v = ref.current;
    choice.current = v.muted;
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
