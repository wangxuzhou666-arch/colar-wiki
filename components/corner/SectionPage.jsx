// 分区页骨架：顶栏、头部（标题和专属人物）、正文、页脚。每个分区一页，网址 /<section>/。

import { SECTIONS, UI, sectionHref } from "@/lib/corner";
import CornerBar from "./CornerBar";
import CornerFooter from "./CornerFooter";
import { PoseProvider } from "./Pose";
import ScrollReveal from "./ScrollReveal";
import SectionHead from "./SectionHead";
import About from "./sections/About";
import Works from "./sections/Works";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Research from "./sections/Research";
import Socials from "./sections/Socials";

const BODY = { about: About, works: Works, experience: Experience, education: Education, research: Research, socials: Socials };
// 作品页的人物会随锁定的作品换成这几张。
const HEAD_POSES = { works: ["build", "fabric", "cook"] };

export default function SectionPage({ sectionKey, lang = "en" }) {
  const s = SECTIONS.find((x) => x.key === sectionKey);
  const t = UI[lang];
  const Body = BODY[s.key];
  const other = lang === "zh" ? "en" : "zh";

  return (
    <div className={`cc cc-page cc-page--${s.key}`} lang={lang === "zh" ? "zh-CN" : "en"}>
      <a className="cc-skip" href="#content">
        {t.skip}
      </a>
      <CornerBar lang={lang} active={s.key} langHref={sectionHref(s.key, other)} />
      <PoseProvider initial={s.art}>
        <main id="content" className="cc-wrap cc-main">
          <SectionHead s={s} lang={lang} poses={HEAD_POSES[s.key] || [s.art]} />
          <Body lang={lang} />
          <ScrollReveal />
        </main>
      </PoseProvider>
      <CornerFooter lang={lang} />
    </div>
  );
}
