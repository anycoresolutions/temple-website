import type { Festival, Lang } from "@/content/types";
import { formatDate } from "@/lib/format";
import { tr } from "@/lib/i18n";

/** Upcoming festivals, each with its date set large as the row's anchor. */
export function FestivalList({ festivals, lang, limit }: { festivals: Festival[]; lang: Lang; limit?: number }) {
  const list = limit ? festivals.slice(0, limit) : festivals;
  return (
    <ol className="festivals">
      {list.map((f) => (
        <li key={f.id} className="festival">
          <time dateTime={f.date} className="festival-date">
            <span className="festival-day">{formatDate(f.date, lang, { day: "numeric" })}</span>
            <span className="festival-month">{formatDate(f.date, lang, { month: "short", year: "numeric" })}</span>
          </time>
          <div>
            <h3>{tr(f.name, lang)}</h3>
            <p>
              {f.endDate && (
                <span className="festival-range">
                  {formatDate(f.date, lang, { day: "numeric", month: "long" })} {lang === "hi" ? "से" : "to"}{" "}
                  {formatDate(f.endDate, lang, { day: "numeric", month: "long" })}.{" "}
                </span>
              )}
              {tr(f.description, lang)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function upcoming(festivals: Festival[], todayIso: string): Festival[] {
  return festivals.filter((f) => (f.endDate ?? f.date) >= todayIso).sort((a, b) => a.date.localeCompare(b.date));
}
