import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icon";
import { MapEmbed } from "@/components/MapEmbed";
import { PageHead } from "@/components/PageHead";
import { formatPhone } from "@/lib/format";
import { t, tr } from "@/lib/i18n";
import { pageContext, titled } from "@/lib/page";
import { waLink } from "@/lib/whatsapp";

export const generateMetadata = titled("contactTitle");

type Search = Promise<{ service?: string; pujari?: string }>;

export default async function Contact({ searchParams }: { searchParams: Search }) {
  const { temple, lang, theme } = await pageContext();
  const { service, pujari } = await searchParams;
  const { contact } = temple;
  const chosen = temple.pujaris.find((p) => p.id === pujari);
  const initialMessage = chosen ? `${lang === "hi" ? "पुजारी" : "Pujari"}: ${tr(chosen.name, lang)}` : undefined;
  const phones = contact.phones.filter((p) => p.number);
  const wa = waLink(contact.whatsapp);

  return (
    <>
      <PageHead title={t("contactTitle", lang)} lead={t("contactLead", lang)} ornament={theme.ornament} />

      <section className="section" aria-label={t("contactTitle", lang)}>
        <div className="container contact-grid">
          <div className="form-panel" id="booking">
            <h2>{t("formTitle", lang)}</h2>
            <EnquiryForm
              ctx={{ services: temple.services, shortName: temple.shortName }}
              categories={temple.serviceCategories}
              whatsapp={contact.whatsapp}
              initialService={service}
              initialMessage={initialMessage}
            />
          </div>

          <div className="contact-info">
            <dl className="contact-list">
              <div>
                <dt>
                  <Icon name="pin" /> {t("address", lang)}
                </dt>
                <dd>
                  <address>{tr(contact.address, lang)}</address>
                </dd>
              </div>
              <div>
                <dt>
                  <Icon name="phone" /> {t("phone", lang)}
                </dt>
                <dd>
                  {phones.length ? (
                    phones.map((p) => (
                      <p key={p.number}>
                        {tr(p.label, lang)}: <a href={`tel:+${p.number}`}>{formatPhone(p.number)}</a>
                      </p>
                    ))
                  ) : (
                    <span className="fill">{t("phoneSlot", lang)}</span>
                  )}
                </dd>
              </div>
              {wa && (
                <div>
                  <dt>
                    <Icon name="chat" /> {t("whatsapp", lang)}
                  </dt>
                  <dd>
                    <a href={wa} target="_blank" rel="noopener noreferrer">
                      {formatPhone(contact.whatsapp)}
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt>
                  <Icon name="mail" /> {t("email", lang)}
                </dt>
                <dd>
                  {contact.emails.map((e) => (
                    <p key={e.email}>
                      {tr(e.label, lang)}: <a href={`mailto:${e.email}`}>{e.email}</a>
                    </p>
                  ))}
                </dd>
              </div>
              <div>
                <dt>
                  <Icon name="clock" /> {t("footerTimings", lang)}
                </dt>
                <dd>{tr(contact.officeHours, lang)}</dd>
              </div>
            </dl>
            <MapEmbed query={contact.mapQuery} lang={lang} title={tr(temple.name, lang)} />
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="visit-head" data-reveal>
        <div className="container two-col">
          <div>
            <h2 id="visit-head">{t("reachHead", lang)}</h2>
            <dl className="attrs attrs-one">
              {temple.visit.howToReach.map((r) => (
                <div key={r.mode.en}>
                  <dt>{tr(r.mode, lang)}</dt>
                  <dd>{tr(r.text, lang)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2>{t("visitHead", lang)}</h2>
            <ul className="guidelines">
              {temple.visit.guidelines.map((g) => (
                <li key={g.en}>{tr(g, lang)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
