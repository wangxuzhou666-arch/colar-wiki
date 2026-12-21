import { UI, SOCIALS } from "@/lib/corner";
import { MusicCredit } from "./Sound";

const FOOTER_LINKS = ["x", "linkedin", "github", "email"];

export default function CornerFooter({ lang = "en" }) {
  const t = UI[lang];
  const links = FOOTER_LINKS.map((k) => SOCIALS.find((s) => s.key === k)).filter((s) => s?.href);
  return (
    <footer className="cc-footer">
      <div className="cc-wrap cc-footer-inner">
        <p>{t.footer}</p>
        <p className="cc-footer-links">
          {links.map((s) => {
            const name = typeof s.name === "object" ? s.name[lang] : s.name;
            const external = s.href.startsWith("http");
            return (
              <a key={s.key} href={s.href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
                {name}
              </a>
            );
          })}
        </p>
        <MusicCredit lang={lang} className="cc-footer-credit" />
      </div>
    </footer>
  );
}
