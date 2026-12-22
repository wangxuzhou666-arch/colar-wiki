"use client";

// 「悬浮锁定」：碰到哪项就点亮哪项，离开也不熄灭，直到碰到下一项。
// 鼠标可以设一点停留时间，斜着划过别的项时不会误切；键盘聚焦立即生效。
// 只有鼠标算「碰到」，只有键盘算「聚焦」；手指点按在抬手时由各处的 onClick 点亮。
// 手指刚按下就换内容的话，版面会跟着挪，这一下就点到别的项上了；按着滑动页面也会误切。
// 给了 tone 时，换亮另一项会轻响一声（和首页菜单一样，音乐开着才响）；
// 程序里自动切换的（比如经历页墨线走到下一站）调用时第二个参数传 true，不响。

import { useCallback, useEffect, useRef, useState } from "react";
import { useSound } from "./Sound";

// 手指点完再滚页面，有的浏览器会在刚才点的位置补发一次「鼠标进入」，滑到那里的项就被误点亮。
// 所以手机和平板一律不看「鼠标进入」，只认点击。
const canHover = () => window.matchMedia("(hover: hover)").matches;

export default function useHoverLock(initial = null, { delay = 0, tone = null } = {}) {
  const [lit, setLit] = useState(initial);
  const litRef = useRef(initial);
  const timer = useRef(0);
  const { pop } = useSound();

  useEffect(() => () => clearTimeout(timer.current), []);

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
      onPointerEnter: (e) => {
        if (e.pointerType !== "mouse" || !canHover()) return;
        clearTimeout(timer.current);
        if (delay > 0) timer.current = setTimeout(() => light(key), delay);
        else light(key);
      },
      onPointerLeave: () => clearTimeout(timer.current),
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
