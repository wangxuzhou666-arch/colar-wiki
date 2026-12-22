"use client";

// 「悬浮锁定」：碰到哪项就点亮哪项，离开也不熄灭，直到碰到下一项。
// 鼠标可以设一点停留时间，斜着划过别的项时不会误切；键盘聚焦、触屏点按立即生效。
// 给了 tone 时，换亮另一项会轻响一声（和首页菜单一样，音乐开着才响）；
// 程序里自动切换的（比如经历页墨线走到下一站）调用时第二个参数传 true，不响。

import { useCallback, useEffect, useRef, useState } from "react";
import { useSound } from "./Sound";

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
        clearTimeout(timer.current);
        if (e.pointerType === "mouse" && delay > 0) {
          timer.current = setTimeout(() => light(key), delay);
        } else {
          light(key);
        }
      },
      onPointerLeave: () => clearTimeout(timer.current),
      onFocus: () => {
        clearTimeout(timer.current);
        light(key);
      },
    }),
    [delay, light]
  );

  return [lit, bind, light];
}
