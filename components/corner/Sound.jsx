"use client";

// 背景音乐和音效，默认静音。点开关才开始下载音乐，0.8 秒淡入；再点一下淡出后暂停。
// 音量走 Web Audio 的增益节点：iOS 上 audio.volume 是只读的，只能这样调。
// SoundProvider 放在 CornerShell 里，换页、切语言都不会断；标签页切到后台时暂停，切回来再淡入。
// 首页悬停分区、换人物和气泡时响一声很轻的「啵」，和音乐共用这一个开关。

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { BGM, SOUND_UI } from "@/lib/corner";

const SoundContext = createContext({ on: false, toggle: () => {}, pop: () => {} });
export const useSound = () => useContext(SoundContext);

const FADE_IN = 0.8;
const FADE_OUT = 0.35;

// 第一次打开时才搭音频链路：音乐 → 增益 → 扬声器；音效另走一路增益。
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

// resume 和 play 要在点击的同一轮里发出，Safari 才认这是用户手势。
const start = (rig) => Promise.all([rig.ctx.resume(), rig.audio.play()]);

export function SoundProvider({ children }) {
  const [on, setOn] = useState(false);
  const onRef = useRef(false);
  const rigRef = useRef(null);
  const lastPop = useRef(0);

  const turnOff = useCallback(() => {
    onRef.current = false;
    setOn(false);
  }, []);

  const toggle = useCallback(async () => {
    const rig = rigRef.current || (rigRef.current = makeRig());
    if (!rig) return;
    clearTimeout(rig.timer);
    if (onRef.current) {
      turnOff();
      rampTo(rig, 0, FADE_OUT);
      rig.timer = setTimeout(() => rig.audio.pause(), FADE_OUT * 1000 + 60);
      return;
    }
    onRef.current = true;
    setOn(true);
    try {
      await start(rig);
      // 等待期间又被点掉了，就不再淡入。
      if (onRef.current) rampTo(rig, BGM.gain, FADE_IN);
    } catch {
      if (onRef.current) turnOff();
    }
  }, [turnOff]);

  // 标签页切走就停，切回来从静音再淡入（只在开着的时候）。
  useEffect(() => {
    const onVisibility = () => {
      const rig = rigRef.current;
      if (!rig || !onRef.current) return;
      if (document.hidden) {
        rig.audio.pause();
        return;
      }
      rampTo(rig, 0, 0.02);
      start(rig)
        .then(() => onRef.current && rampTo(rig, BGM.gain, FADE_IN))
        .catch(turnOff);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [turnOff]);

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

  // 「啵」：正弦波 60 毫秒内往上滑一个八度，0.12 秒内收掉。连着划过几项时，60 毫秒内只响一次。
  const pop = useCallback(() => {
    const rig = rigRef.current;
    if (!onRef.current || !rig || rig.ctx.state !== "running") return;
    const t = rig.ctx.currentTime;
    if (t - lastPop.current < 0.06) return;
    lastPop.current = t;
    const osc = rig.ctx.createOscillator();
    const env = rig.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(560, t);
    osc.frequency.exponentialRampToValueAtTime(1150, t + 0.06);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(0.18, t + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    osc.connect(env).connect(rig.sfx);
    osc.start(t);
    osc.stop(t + 0.13);
  }, []);

  const value = useMemo(() => ({ on, toggle, pop }), [on, toggle, pop]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

// 开关：胶囊里一张小黑胶。开着时胶囊变红、唱片转起来，字从「BGM: OFF」换成「PLAYING」。
// 两种字叠在同一格里、只显示一个，胶囊宽度不随开关变化，旁边的语言切换不会跟着挪。
export function SoundToggle({ lang, className = "" }) {
  const { on, toggle } = useSound();
  const t = SOUND_UI[lang];
  return (
    <button
      type="button"
      className={`cc-pill cc-sound${on ? " is-on" : ""}${className ? ` ${className}` : ""}`}
      title={on ? t.pause : t.play}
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
        <span className="cc-sound-off">{t.off}</span>
        <span className="cc-sound-on">{t.on}</span>
      </span>
    </button>
  );
}

// 署名：曲名、作者、授权，授权条款带链接（CC 授权要求）。
export function MusicCredit({ lang, className = "" }) {
  const t = SOUND_UI[lang];
  return (
    <p className={`cc-music-credit${className ? ` ${className}` : ""}`}>
      {t.credit.replace("{title}", BGM.title).replace("{by}", BGM.by)}
      <a href={BGM.licenseUrl} target="_blank" rel="noreferrer">
        {BGM.license}
      </a>
    </p>
  );
}

// 封面没有页脚：音乐开着时，在开关下面显示正在放什么。
export function NowPlaying({ lang }) {
  const { on } = useSound();
  return on ? <MusicCredit lang={lang} className="cc-now-playing" /> : null;
}
