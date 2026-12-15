import type { Lang, Season } from "@/content/types";
import { formatTime } from "@/lib/format";
import { t, tr } from "@/lib/i18n";

/** One season's darshan windows and aartis, as two definition lists. */
export function Timings({ season, lang, current }: { season: Season; lang: Lang; current?: boolean }) {
  return (
    <section className="timings" aria-labelledby={`season-${season.id}`}>
      <h3 id={`season-${season.id}`}>
        {tr(season.label, lang)}
        {current && <span className="tag">{t("currentSeason", lang)}</span>}
      </h3>
      <div className="timings-cols">
        <div>
          <h4>{t("sessions", lang)}</h4>
          <dl className="times">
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
        <div>
          <h4>{t("aartis", lang)}</h4>
          <dl className="times">
            {season.aartis.map((a) => (
              <div key={a.time}>
                <dt>{tr(a.name, lang)}</dt>
                <dd>{formatTime(a.time, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
