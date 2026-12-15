import Link from "next/link";
import type { Lang, TempleConfig } from "@/content/types";
import { formatPhone, formatTime } from "@/lib/format";
import { t, tr } from "@/lib/i18n";
import { seasonFor, templeClock } from "@/lib/schedule";
import { Icon, type IconName } from "./Icon";
import { Mark } from "./Mark";

export function Footer({ temple, lang }: { temple: TempleConfig; lang: Lang }) {
  const season = seasonFor(temple.schedule, templeClock().month);
  const { contact } = temple;
  const social = (Object.entries(contact.social) as [IconName, string | undefined][]).filter(([, url]) => url);
  // The header already lists every main page; the footer adds the two it doesn't.
  const links = [{ href: "/donate", label: t("navDonate", lang) }, { href: "/faq", label: t("navFaq", lang) }];
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Mark size={44} />
          <p className="footer-name">{tr(temple.name, lang)}</p>
          <address>{tr(contact.address, lang)}</address>
          <p>{tr(contact.officeHours, lang)}</p>
        </div>

        <div>
          <h2 className="footer-head">{t("footerTimings", lang)}</h2>
          <dl className="footer-times">
            {season.sessions.map((s) => (
              <div key={s.open}>
                <dt>{tr(s.label, lang)}</dt>
                <dd>
                  {formatTime(s.open, lang)} {lang === "hi" ? "से" : "to"} {formatTime(s.close, lang)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <nav aria-label={t("footerLinks", lang)}>
          <h2 className="footer-head">{t("footerLinks", lang)}</h2>
          <ul className="footer-links">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer-head">{t("navContact", lang)}</h2>
          <ul className="footer-contact">
            {contact.phones
              .filter((p) => p.number)
              .map((p) => (
                <li key={p.number}>
                  <a href={`tel:+${p.number}`}>
                    <Icon name="phone" size={18} /> {formatPhone(p.number)}
                  </a>
                </li>
              ))}
            {contact.emails.map((e) => (
              <li key={e.email}>
                <a href={`mailto:${e.email}`}>
                  <Icon name="mail" size={18} /> {e.email}
                </a>
              </li>
            ))}
          </ul>
          {social.length > 0 && (
            <ul className="social">
              {social.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="icon-btn">
                    <Icon name={name} label={name} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="container footer-base">
        <p>
          © {new Date().getFullYear()} {tr(temple.name, lang)}. {t("rights", lang)}.
        </p>
      </div>
    </footer>
  );
}
