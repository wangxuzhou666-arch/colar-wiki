"use client";

// 站内链接：普通左键点击走分镜幕布；新标签页、修饰键和没有 JS 时就是普通链接。

import Link from "next/link";
import { useCurtain } from "./CornerShell";

export default function CurtainLink({ href, word = "ZOOM!", direction = "forward", onClick, children, ...rest }) {
  const { navigate } = useCurtain();
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target) return;
        e.preventDefault();
        navigate(href, { word, direction });
      }}
    >
      {children}
    </Link>
  );
}
