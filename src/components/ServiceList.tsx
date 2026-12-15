import Link from "next/link";
import type { Lang, Service, ServiceMode } from "@/content/types";
import { formatPrice } from "@/lib/format";
import { t, tr, type UiKey } from "@/lib/i18n";

const MODE_KEY: Record<ServiceMode, UiKey> = { temple: "modeTemple", home: "modeHome", online: "modeOnline" };

export function Price({ service, lang }: { service: Service; lang: Lang }) {
  if (service.price === null) return <span className="price price-ask">{t("onRequest", lang)}</span>;
  return (
    <span className="price">
      {formatPrice(service.price, lang)}
      {service.priceNote && <span className="price-note"> {tr(service.priceNote, lang)}</span>}
    </span>
  );
}

/** A price list: name and description on the left, fee and the booking link on the right. */
export function ServiceList({ services, lang }: { services: Service[]; lang: Lang }) {
  return (
    <ul className="service-list">
      {services.map((s) => (
        <li key={s.id} className="service-row" id={`service-${s.id}`}>
          <div className="service-main">
            <h3>{tr(s.name, lang)}</h3>
            <p>{tr(s.description, lang)}</p>
            <p className="service-meta">
              {s.modes.map((m) => t(MODE_KEY[m], lang)).join(", ")}
              {s.duration && (
                <>
                  <span className="sep" aria-hidden="true" />
                  {t("duration", lang)}: {tr(s.duration, lang)}
                </>
              )}
            </p>
          </div>
          <div className="service-side">
            <Price service={s} lang={lang} />
            <Link href={`/contact?service=${s.id}#booking`} className="btn btn-secondary btn-small" aria-label={`${t("book", lang)}: ${tr(s.name, lang)}`}>
              {t("book", lang)}
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
