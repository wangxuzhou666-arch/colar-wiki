// 找不到页面：摊手的 Colar，中英双语，链回两个封面。
import "./corner.css";

export const metadata = { title: "Page not found | Colar Wang" };

export default function NotFound() {
  return (
    <div className="cc cc-lost">
      <main className="cc-wrap cc-lost-inner">
        <div className="cc-lost-text">
          <p className="cc-lost-code">404</p>
          <h1 className="cc-lost-title">This page wandered off.</h1>
          <p className="cc-lost-zh" lang="zh-CN">这一页走丢了。</p>
          <p className="cc-actions">
            <a className="cc-btn" href="/">Back to the cover</a>
            <a className="cc-btn cc-btn--ghost" href="/zh/" lang="zh-CN">回到封面</a>
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cc-lost-art" src="/corner/colar-lost.webp" width="586" height="1100" alt="Cartoon of Colar shrugging" />
      </main>
    </div>
  );
}
