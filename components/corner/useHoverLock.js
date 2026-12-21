"use client";

// 「悬浮锁定」：碰到哪项就点亮哪项，离开也不熄灭，直到碰到下一项。
// 鼠标可以设一点停留时间，斜着划过别的项时不会误切；键盘聚焦、触屏点按立即生效。

import { useCallback, useEffect, useRef, useState } from "react";

export default function useHoverLock(initial = null, { delay = 0 } = {}) {
  const [lit, setLit] = useState(initial);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const bind = useCallback(
    (key) => ({
      onPointerEnter: (e) => {
        clearTimeout(timer.current);
        if (e.pointerType === "mouse" && delay > 0) {
          timer.current = setTimeout(() => setLit(key), delay);
        } else {
          setLit(key);
        }
      },
      onPointerLeave: () => clearTimeout(timer.current),
      onFocus: () => {
        clearTimeout(timer.current);
        setLit(key);
      },
    }),
    [delay]
  );

  return [lit, bind, setLit];
}
