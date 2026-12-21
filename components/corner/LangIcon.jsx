// 语言切换的图标：左上一个「文」、右下一个「A」，和翻译软件的图标一个意思。
// 一整串英文里冒出「中文」两个字太突兀，换成图标；读屏读的是 aria-label。

export default function LangIcon() {
  return (
    <svg className="cc-lang-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.5 2.5v2M3 5.5h9M10.5 6.2c-1 3.4-3.4 5.9-7.5 7.3M4.5 6.2c1 3.4 3.4 5.9 7.5 7.3" />
      <path d="M13 21.5l4-10.5 4 10.5M14.45 17.8h5.1" />
    </svg>
  );
}
