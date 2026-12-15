import Link from "next/link";
import type { Lang, TempleConfig } from "@/content/types";
import { t, tr } from "@/lib/i18n";
import { todayIso } from "@/lib/enquiry";

/** Current notices, in a row that scrolls sideways on narrow screens. Expired ones drop off by date. */
export function NoticeBar({ temple, lang }: { temple: TempleConfig; lang: Lang }) {
  const today = todayIso();
  const live = temple.announcements.filter((a) => !a.until || a.until >= today);
  if (!live.length && !temple.sample) return null;
  return (
    <aside className="notice-bar" aria-label={t("notices", lang)}>
      <div className="container notice-inner">
        {temple.sample && <p className="sample-note">{t("sampleNotice", lang)}</p>}
        {live.length > 0 && (
          <ul className="notice-list">
            {live.map((a) => (
              <li key={a.id}>{a.href ? <Link href={a.href}>{tr(a.text, lang)}</Link> : tr(a.text, lang)}</li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
