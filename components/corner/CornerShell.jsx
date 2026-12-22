"use client";

// 跨页面常驻的转场层：站内跳转先拉上两层分镜幕布（墨色打头、红色紧跟），盖满时换页，新页面就位后红色先退、墨色跟上。
// 放在 app/(corner)/layout.jsx 里，切换分区时它不会卸载，所以幕布能连贯地盖住整个换页过程。

import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SoundProvider } from "./Sound";

const CurtainContext = createContext({
  navigate: (href) => {
    window.location.href = href;
  },
});

export const useCurtain = () => useContext(CurtainContext);

const EASE_IN = "cubic-bezier(.6,0,.8,.3)";
const EASE_OUT = "cubic-bezier(.2,.75,.3,1)";
const SPRING = "cubic-bezier(.34,1.56,.64,1)";
const IN_MS = 360;
const OUT_MS = 460;
const LAG = 70;
// 幕布退场时，新页面入场动画直接从第 180ms 开始播（入场延迟大多在 0.15 到 0.4 秒之间）。
const HEAD_START = 180; // 两层幕布错开的时间：进场墨色在前，退场红色先走
const LEFT = "polygon(0% 0%, 0% 0%, -18% 100%, -18% 100%)";
const FULL = "polygon(0% 0%, 118% 0%, 100% 100%, -18% 100%)";
const RIGHT = "polygon(118% 0%, 118% 0%, 100% 100%, 100% 100%)";
// 往里走从左扫到右；回封面镜像，从右进、向左出。
const PATHS = {
  forward: [LEFT, FULL, RIGHT],
  back: [RIGHT, FULL, LEFT],
};

const trim = (p) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const homeOf = (path) => (path.startsWith("/zh") ? "/zh/" : "/");

export default function CornerShell({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtainRef = useRef(null);
  const inkRef = useRef(null);
  const redRef = useRef(null);
  const wordRef = useRef(null);
  const busy = useRef(false);
  const arrival = useRef(null);

  // 新页面渲染完成、地址变化后，放行正在等待的幕布。
  useEffect(() => {
    const pending = arrival.current;
    if (pending && trim(pathname) === trim(pending.path)) {
      arrival.current = null;
      pending.resolve();
    }
  }, [pathname]);

  const navigate = useCallback(
    async (href, { word = "ZOOM!", direction = "forward" } = {}) => {
      const target = new URL(href, window.location.href);
      if (target.origin !== window.location.origin) {
        window.location.href = href;
        return;
      }
      // 点当前页不重播幕布，也不重复写历史记录。
      if (trim(target.pathname) === trim(window.location.pathname)) return;
      if (busy.current) return;

      const el = curtainRef.current;
      if (!el || reducedMotion()) {
        router.push(href);
        return;
      }

      busy.current = true;
      const [from, full, to] = PATHS[direction] || PATHS.forward;
      const root = document.documentElement;
      wordRef.current.textContent = word;
      // 幕布盖着的时候，新页面的入场动画先停在第一帧；幕布一拉开就接着播，内容跟在幕布后面出来。
      root.dataset.veil = "";
      el.hidden = false;

      // 旧页面顺着幕布的方向被轻轻推开、变淡。
      const shift = direction === "back" ? "-4vw" : "4vw";
      const page = document.querySelector(".cc");
      const nudge = page?.animate(
        [
          { transform: "none", opacity: 1 },
          { transform: `translateX(${shift})`, opacity: 0.55 },
        ],
        { duration: IN_MS + LAG, easing: EASE_IN, fill: "forwards" }
      );
      const sweep = (layers, a, b, duration, easing) =>
        Promise.all(
          layers.map(
            (layer, i) =>
              layer.animate([{ clipPath: a }, { clipPath: b }], { duration, delay: i * LAG, easing, fill: "both" }).finished
          )
        );

      try {
        wordRef.current.animate(
          [
            { opacity: 0, transform: "scale(0.45)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          { duration: 420, delay: LAG + 140, easing: SPRING, fill: "both" }
        );
        await sweep([inkRef.current, redRef.current], from, full, IN_MS, EASE_IN);
        const arrived = new Promise((resolve) => {
          arrival.current = { path: target.pathname, resolve };
        });
        router.push(href);
        // 网络慢时最多等 2.5 秒，幕布照常退场，页面随后自己换上。
        await Promise.race([arrived, wait(2500)]);
        nudge?.cancel();
        document.querySelector("[data-page-title]")?.focus({ preventScroll: true });
        delete root.dataset.veil;
        // 入场动画快进一小段：幕布一拉开，内容已经在往上浮，而不是先露出一片空白再出现。
        document
          .querySelector(".cc")
          ?.getAnimations({ subtree: true })
          .forEach((a) => {
            if (a instanceof CSSAnimation && a.currentTime !== null && a.currentTime < HEAD_START) a.currentTime = HEAD_START;
          });
        await sweep([redRef.current, inkRef.current], full, to, OUT_MS, EASE_OUT);
      } finally {
        nudge?.cancel();
        delete root.dataset.veil;
        el.getAnimations({ subtree: true }).forEach((a) => a.cancel());
        el.hidden = true;
        arrival.current = null;
        busy.current = false;
      }
    },
    [router]
  );

  // Esc 从任何分区页或详情页回到封面。
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      const home = homeOf(window.location.pathname);
      if (trim(window.location.pathname) === trim(home)) return;
      navigate(home, { word: "POW!", direction: "back" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  const value = useMemo(() => ({ navigate }), [navigate]);

  return (
    <CurtainContext.Provider value={value}>
      <SoundProvider>{children}</SoundProvider>
      <div className="cc-curtain" ref={curtainRef} hidden aria-hidden="true">
        <div className="cc-curtain-layer cc-curtain-ink" ref={inkRef} />
        <div className="cc-curtain-layer cc-curtain-red" ref={redRef}>
          <span className="cc-curtain-word" ref={wordRef}>
            ZOOM!
          </span>
        </div>
      </div>
    </CurtainContext.Provider>
  );
}
