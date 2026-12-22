"use client";

// 背景音乐和音效。默认开着（Colar 2026-12-21 拍板），但浏览器不许页面没被点过就出声：
// 所以先「待播」，访客第一次点击或按键时再开始下载音乐、0.8 秒淡入。访客关掉后记在本地，下次来还是关着。
// 音量走 Web Audio 的增益节点：iOS 上 audio.volume 是只读的，只能这样调。
// SoundProvider 放在 CornerShell 里，换页、切语言都不会断；标签页切到后台时暂停，切回来再淡入。
// 悬停时的「啵」和音乐共用这一个开关。
// 页面里的视频开了原声时用 hush(true) 让音乐先停下，视频静音、暂停或滚走了再 hush(false) 接着放。

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { BGM, SOUND_UI } from "@/lib/corner";

const SoundContext = createContext({ on: false, playing: false, toggle: () => {}, pop: () => {}, hush: () => {} });
export const useSound = () => useContext(SoundContext);

const FADE_IN = 0.8;
const FADE_OUT = 0.35;
const STORE_KEY = "cc-bgm";
// 第一次点击或按键就开始放（这几种事件浏览器才算「用户手势」，滚动和悬停不算）
export const GESTURES = ["click", "keydown", "touchend"];

// 第一次真正要出声时才搭音频链路：音乐 → 增益 → 扬声器；音效另走一路增益。
function makeRig() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  const ctx = new Ctx();
  const audio = new Audio(BGM.src);
  audio.loop = true;
  const music = ctx.createGain();
  music.gain.value = 0;
  ctx.createMediaElementSource(audio).connect(music).connect(ctx.destination);
  const sfx = ctx.createGain();
  sfx.gain.value = 0.5;
  sfx.connect(ctx.destination);
  return { ctx, audio, music, sfx, timer: 0 };
}

function rampTo(rig, to, secs) {
  const now = rig.ctx.currentTime;
  const gain = rig.music.gain;
  gain.cancelScheduledValues(now);
  gain.setValueAtTime(gain.value, now);
  gain.linearRampToValueAtTime(to, now + secs);
}

const remember = (value) => {
  try {
    if (value) localStorage.removeItem(STORE_KEY);
    else localStorage.setItem(STORE_KEY, "off");
  } catch {}
};

export function SoundProvider({ children }) {
  // on：访客的选择；playing：真的在出声。开着但还没出声 = 待播，等第一次点击。
  const [on, setOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const onRef = useRef(false);
  const [hushed, setHushed] = useState(false);
  const hushedRef = useRef(false);
  const busy = useRef(false);
  const rigRef = useRef(null);
  const lastPop = useRef(0);

  const setChoice = useCallback((value) => {
    onRef.current = value;
    setOn(value);
  }, []);

  // 开始出声。resume 和 play 要在用户手势的同一轮里发出，Safari 才认。
  const start = useCallback(async () => {
    const rig = rigRef.current || (rigRef.current = makeRig());
    if (!rig) return;
    // 先撤掉「淡出后暂停」的定时器：刚停下又要放时，别让它把音乐掐掉
    clearTimeout(rig.timer);
    if (busy.current) return;
    busy.current = true;
    try {
      await Promise.all([rig.ctx.resume(), rig.audio.play()]);
      // 等待期间又被关掉了，或者视频开了原声，就不再淡入。
      if (onRef.current && !hushedRef.current) {
        rampTo(rig, BGM.gain, FADE_IN);
        setPlaying(true);
      } else {
        rig.audio.pause();
      }
    } catch {
      // 浏览器还不让放：保持待播，等下一次点击。
    } finally {
      busy.current = false;
    }
  }, []);

  const stop = useCallback(() => {
    const rig = rigRef.current;
    setPlaying(false);
    if (!rig) return;
    rampTo(rig, 0, FADE_OUT);
    clearTimeout(rig.timer);
    rig.timer = setTimeout(() => rig.audio.pause(), FADE_OUT * 1000 + 60);
  }, []);

  // 打开页面：访客没关过，就默认开着（待播）。
  useEffect(() => {
    let stored = null;
    try {
      stored = localStorage.getItem(STORE_KEY);
    } catch {}
    if (stored !== "off") setChoice(true);
  }, [setChoice]);

  // 待播时，第一次点击或按键就开始放；点的是开关本身时交给开关处理。
  useEffect(() => {
    if (!on || playing || hushed) return;
    const kick = (e) => {
      if (e.target instanceof Element && e.target.closest(".cc-sound")) return;
      start();
    };
    GESTURES.forEach((type) => window.addEventListener(type, kick, true));
    return () => GESTURES.forEach((type) => window.removeEventListener(type, kick, true));
  }, [on, playing, hushed, start]);

  const hush = useCallback(
    (quiet) => {
      if (hushedRef.current === quiet) return;
      hushedRef.current = quiet;
      setHushed(quiet);
      if (quiet) stop();
      // 标签页切到后台也会让视频停下，这时别让音乐在后台响起来。
      else if (onRef.current && !document.hidden) start();
    },
    [start, stop]
  );

  // 开关：在放 → 关；待播 → 马上放；关着 → 打开并放。正给视频让路时只改选择，等视频停了再生效。
  const toggle = useCallback(() => {
    if (onRef.current && (playing || hushedRef.current)) {
      setChoice(false);
      remember(false);
      stop();
      return;
    }
    setChoice(true);
    remember(true);
    if (!hushedRef.current) start();
  }, [playing, setChoice, start, stop]);

  // 标签页切走就停，切回来从静音再淡入（只在正放着的时候）。
  useEffect(() => {
    const onVisibility = () => {
      const rig = rigRef.current;
      if (!rig || !onRef.current || !playing) return;
      if (document.hidden) {
        rig.audio.pause();
        return;
      }
      rampTo(rig, 0, 0.02);
      Promise.all([rig.ctx.resume(), rig.audio.play()])
        .then(() => onRef.current && rampTo(rig, BGM.gain, FADE_IN))
        .catch(() => setPlaying(false));
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [playing]);

  // 离开新站（比如去 /action/）时关掉音频，不让它在后台接着响。
  useEffect(
    () => () => {
      const rig = rigRef.current;
      if (!rig) return;
      clearTimeout(rig.timer);
      rig.audio.pause();
      rig.ctx.close();
      rigRef.current = null;
    },
    []
  );

  // 音效：tone 是起止频率和时长。默认是气泡弹出的「啵」：正弦波 60 毫秒内往上滑一个八度。
  // 连着划过几项时，60 毫秒内只响一次。只在音乐真的在放时才响。
  const pop = useCallback((tone = POP) => {
    const rig = rigRef.current;
    if (!onRef.current || !rig || rig.ctx.state !== "running") return;
    const t = rig.ctx.currentTime;
    if (t - lastPop.current < 0.06) return;
    lastPop.current = t;
    const osc = rig.ctx.createOscillator();
    const env = rig.ctx.createGain();
    osc.type = tone.type;
    osc.frequency.setValueAtTime(tone.from, t);
    osc.frequency.exponentialRampToValueAtTime(tone.to, t + tone.glide);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(tone.peak, t + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, t + tone.decay);
    osc.connect(env).connect(rig.sfx);
    osc.start(t);
    osc.stop(t + tone.decay + 0.01);
  }, []);

  const value = useMemo(() => ({ on, playing, toggle, pop, hush }), [on, playing, toggle, pop, hush]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

// 几种音色：啵（气泡）、嗒（切换）、咚（盖章）。都很轻。
export const POP = { type: "sine", from: 560, to: 1150, glide: 0.06, peak: 0.18, decay: 0.12 };
export const TICK = { type: "triangle", from: 1500, to: 1100, glide: 0.03, peak: 0.12, decay: 0.06 };
export const THUD = { type: "sine", from: 190, to: 70, glide: 0.09, peak: 0.32, decay: 0.16 };

// 开关：胶囊里一张小黑胶。关着「BGM: OFF」；开着但还没出声「BGM: ON」；在放「PLAYING」，唱片转起来。
// 三种字叠在同一格里、只显示一个，胶囊宽度不变，旁边的语言切换不会跟着挪。鼠标停留时显示曲目署名。
export function SoundToggle({ lang, className = "" }) {
  const { on, playing, toggle } = useSound();
  const t = SOUND_UI[lang];
  const state = playing ? "on" : on ? "ready" : "off";
  return (
    <button
      type="button"
      className={`cc-pill cc-sound is-${state}${className ? ` ${className}` : ""}`}
      title={creditText(lang) + BGM.license}
      onClick={toggle}
    >
      <svg className="cc-sound-disc" viewBox="0 0 24 24" aria-hidden="true">
        <circle className="cc-sound-vinyl" cx="12" cy="12" r="11" />
        <circle className="cc-sound-groove" cx="12" cy="12" r="8.2" />
        <circle className="cc-sound-groove" cx="12" cy="12" r="6" />
        <circle className="cc-sound-label" cx="12" cy="12" r="3.6" />
        <circle className="cc-sound-hole" cx="12" cy="12" r="1.1" />
      </svg>
      <span className="cc-sound-text">
        {["off", "ready", "on"].map((k) => (
          <span key={k} className={`cc-sound-${k}`}>
            {t[k]}
          </span>
        ))}
      </span>
    </button>
  );
}

const creditText = (lang) => SOUND_UI[lang].credit.replace("{title}", BGM.title).replace("{by}", BGM.by);

// 署名：曲名、作者、授权，授权条款带链接（CC 授权要求）。放在分区页页脚。
export function MusicCredit({ lang, className = "" }) {
  return (
    <p className={`cc-music-credit${className ? ` ${className}` : ""}`}>
      {creditText(lang)}
      <a href={BGM.licenseUrl} target="_blank" rel="noreferrer">
        {BGM.license}
      </a>
    </p>
  );
}
