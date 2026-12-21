"use client";

// 往下滚时内容跟着流入。一开始就在屏幕里的元素不管：.cc-up 照旧随页面一起弹出来，.cc-rise 直接摆着。
// 在屏幕下面的先停在入场动画的起点（data-reveal="later"），滚到它时（"in"）再从下面浮上来，同一批进来的依次错开一点。
// 状态记在 data 属性上而不是 class 上：React 重写 className 时不会把它冲掉。
// 作品页切换作品会换上一批新元素，用 MutationObserver 接着收。减少动态效果时什么都不做。

import { useEffect } from "react";

const SELECTOR = ".cc-up, .cc-rise";
const FOLD = 0.92; // 顶边低于视口这个高度，才算「在屏幕下面」

export default function ScrollReveal() {
  useEffect(() => {
    const root = document.getElementById("content");
    if (!root || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        // 同一批按页面里的先后顺序错开
        shown.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        shown.forEach((el, j) => {
          el.style.setProperty("--j", j);
          el.dataset.reveal = "in";
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -6% 0px" }
    );

    const seen = new WeakSet();
    const scan = () => {
      root.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.getBoundingClientRect().top < window.innerHeight * FOLD) return;
        el.dataset.reveal = "later";
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
