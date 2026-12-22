"use client";

// 「悬浮锁定」：碰到哪项就点亮哪项，离开也不熄灭，直到碰到下一项。
// 鼠标可以设一点停留时间，斜着划过别的项时不会误切；键盘聚焦立即生效。
// 只有鼠标算「碰到」，而且要鼠标自己动了才算：换内容或滚动时，别的项会滑到光标底下，
// 浏览器照样报「进入」，当真的话两项会来回切个不停。
// 手机和平板只认点击，在抬手时由各处的 onClick 点亮：手指刚按下就换内容，版面一挪就点到别的项上了。
// 只有键盘算「聚焦」。
// 给了 tone 时，换亮另一项会轻响一声（和首页菜单一样，音乐开着才响）；
// 程序里自动切换的（比如经历页墨线走到下一站）调用时第二个参数传 true，不响。

import { useCallback, useEffect, useRef, useState } from "react";
import { useSound } from "./Sound";

const canHover = () => window.matchMedia("(hover: hover)").matches;

export default function useHoverLock(initial = null, { delay = 0, tone = null } = {}) {
  const [lit, setLit] = useState(initial);
  const litRef = useRef(initial);
  const timer = useRef(0);
  const aim = useRef(null); // 鼠标正指着、已经处理过的那一项
  const at = useRef([-1, -1]); // 指针上一次真正到过的位置
  const { pop } = useSound();

  useEffect(() => {
    const track = (e) => {
      at.current = [e.clientX, e.clientY];
    };
    window.addEventListener("pointermove", track, { passive: true });
    window.addEventListener("pointerdown", track, { passive: true });
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener("pointermove", track);
      window.removeEventListener("pointerdown", track);
    };
  }, []);

  const light = useCallback(
    (key, quiet = false) => {
      if (tone && !quiet && key !== litRef.current) pop(tone);
      litRef.current = key;
      setLit(key);
    },
    [pop, tone]
  );

  const bind = useCallback(
    (key) => ({
      onPointerMove: (e) => {
        if (e.pointerType !== "mouse" || aim.current === key || !canHover()) return;
        const [x, y] = at.current;
        if (Math.abs(e.clientX - x) < 1 && Math.abs(e.clientY - y) < 1) return;
        aim.current = key;
        clearTimeout(timer.current);
        if (delay > 0) timer.current = setTimeout(() => light(key), delay);
        else light(key);
      },
      onPointerLeave: () => {
        aim.current = null;
        clearTimeout(timer.current);
      },
      onFocus: (e) => {
        if (!e.currentTarget.matches(":focus-visible")) return;
        clearTimeout(timer.current);
        light(key);
      },
    }),
    [delay, light]
  );

  return [lit, bind, light];
}
