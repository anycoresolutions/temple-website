import type { Lang } from "@/content/types";
import { t } from "@/lib/i18n";
import { Icon } from "./Icon";

/** Google Maps embed from a search string or "lat,lng" (no API key needed). */
export function MapEmbed({ query, lang, title }: { query: string; lang: Lang; title: string }) {
  if (!query) {
    return (
      <div className="frame slot map" role="img" aria-label={t("mapSlot", lang)}>
        <span className="slot-text">
          <span className="slot-kind">Google Maps</span>
          <span>{t("mapSlot", lang)}</span>
        </span>
      </div>
    );
  }
  const q = encodeURIComponent(query);
  return (
    <div className="map-wrap">
      <div className="frame map">
        <iframe src={`https://maps.google.com/maps?q=${q}&z=15&output=embed&hl=${lang}`} title={title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
      <a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">
        {t("openMaps", lang)} <Icon name="external" size={16} />
      </a>
    </div>
  );
}
