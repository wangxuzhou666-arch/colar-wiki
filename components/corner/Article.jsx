// 详情页：沿用 /wiki/*.md 的正文和 frontmatter 资料卡，换成新站视觉。
// 网址保持 /wiki/<slug>/ 与 /zh/wiki/<slug>/ 不变。

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import { preprocessWikiLinks } from "@/lib/wiki";
import { ART, SECTIONS, SLUG_ART, SLUG_SECTION, UI, sectionHref, wikiHref } from "@/lib/corner";
import CornerBar from "./CornerBar";
import CornerFooter from "./CornerFooter";
import CurtainLink from "./CurtainLink";

const isExternal = (href) => /^(https?:|mailto:)/.test(href || "") || (href || "").endsWith(".pdf");

export default function Article({ slug, frontmatter = {}, body, slugsSet, lang = "en" }) {
  const sectionKey = SLUG_SECTION[slug] || "about";
  const section = SECTIONS.find((s) => s.key === sectionKey);
  const art = ART[SLUG_ART[slug] || section.art];
  const other = lang === "zh" ? "en" : "zh";
  const title = frontmatter.title || slug.replace(/_/g, " ");
  const processed = preprocessWikiLinks(body, slugsSet, lang);

  return (
    <div className="cc cc--article" lang={lang === "zh" ? "zh-CN" : "en"}>
      <a className="cc-skip" href="#article">{UI[lang].skip}</a>
      <CornerBar lang={lang} active={sectionKey} langHref={wikiHref(slug, other)} />

      <header className="cc-art-head">
        <div className="cc-wrap cc-art-head-inner">
          <div>
            <CurtainLink className="cc-crumb" href={sectionHref(sectionKey, lang)} word="WHOOSH!" direction="back">
              <span className="cc-badge" aria-hidden="true">{section.num}</span>
              {section[lang]}
            </CurtainLink>
            <h1 className="cc-art-title" tabIndex={-1} data-page-title>{title}</h1>
            {frontmatter.subtitle && <p className="cc-art-sub">{frontmatter.subtitle}</p>}
          </div>
          {art && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="cc-art-figure"
              src={art.src}
              width={art.w}
              height={art.h}
              alt=""
              style={art.scale ? { "--s": art.scale } : undefined}
            />
          )}
        </div>
      </header>

      <main id="article" className="cc-wrap cc-art-grid">
        {frontmatter.infobox && <FactCard data={frontmatter.infobox} lang={lang} />}
        <div className="cc-prose">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw, rehypeSlug]}
            components={{
              a: ({ node, href, className, children, ...props }) => {
                const ext = isExternal(href);
                const cls = [className, ext ? "external" : null].filter(Boolean).join(" ");
                return (
                  <a
                    href={href}
                    className={cls || undefined}
                    target={ext ? "_blank" : undefined}
                    rel={ext ? "noreferrer" : undefined}
                    {...props}
                  >
                    {children}
                  </a>
                );
              },
            }}
          >
            {processed}
          </ReactMarkdown>
        </div>
      </main>

      <CornerFooter lang={lang} />
    </div>
  );
}

function FactCard({ data, lang }) {
  const { title, image, image_caption, rows = [] } = data;
  return (
    <aside className="cc-panel cc-factcard" aria-label={lang === "zh" ? "资料" : "Facts"}>
      {image && (
        <figure className="cc-factcard-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={title || ""} />
          {image_caption && <figcaption>{image_caption}</figcaption>}
        </figure>
      )}
      {title && <p className="cc-factcard-title">{title}</p>}
      <dl>
        {rows.map((row, i) =>
          row.section ? (
            <div key={i} className="cc-factcard-sec">{row.section}</div>
          ) : (
            <div key={i} className="cc-factcard-row">
              <dt>{row.label}</dt>
              <dd>
                {row.html ? (
                  <span dangerouslySetInnerHTML={{ __html: row.html }} />
                ) : (
                  <span style={{ whiteSpace: "pre-line" }}>{row.value}</span>
                )}
              </dd>
            </div>
          )
        )}
      </dl>
    </aside>
  );
}
