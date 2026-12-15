import Link from "next/link";
import type { Lang, Pujari } from "@/content/types";
import { t, tr } from "@/lib/i18n";
import { Slot } from "./Slot";

export function PujariCard({ pujari, lang, full = false }: { pujari: Pujari; lang: Lang; full?: boolean }) {
  return (
    <article className="pujari" aria-labelledby={`pj-${pujari.id}`}>
      <Slot image={pujari.photo} lang={lang} ratio="4 / 5" sizes="(max-width: 40rem) 100vw, 30vw" />
      <div className="pujari-body">
        <h3 id={`pj-${pujari.id}`}>{tr(pujari.name, lang)}</h3>
        <p className="pujari-role">
          {tr(pujari.role, lang)}
          {pujari.years ? `, ${pujari.years} ${t("yearsOfSeva", lang)}` : ""}
        </p>
        <dl className="pujari-facts">
          <div>
            <dt>{t("specialities", lang)}</dt>
            <dd>{pujari.specialities.map((s) => tr(s, lang)).join(", ")}</dd>
          </div>
          {full && (
            <div>
              <dt>{t("languages", lang)}</dt>
              <dd>{tr(pujari.languages, lang)}</dd>
            </div>
          )}
        </dl>
        {full && <p className="pujari-bio">{tr(pujari.bio, lang)}</p>}
        {full && (
          <Link href={`/contact?pujari=${pujari.id}#booking`} className="text-link">
            {t("requestPujari", lang)}
          </Link>
        )}
      </div>
    </article>
  );
}
