import { PageHead } from "@/components/PageHead";
import { ServiceList } from "@/components/ServiceList";
import { t, tr } from "@/lib/i18n";
import { pageContext, titled } from "@/lib/page";

export const generateMetadata = titled("servicesTitle");

export default async function Services() {
  const { temple, lang, theme } = await pageContext();
  const groups = temple.serviceCategories
    .map((c) => ({ ...c, items: temple.services.filter((s) => s.category === c.id) }))
    .filter((g) => g.items.length);
  return (
    <>
      <PageHead title={t("servicesTitle", lang)} lead={t("servicesLead", lang)} ornament={theme.ornament}>
        <nav className="jump" aria-label={t("servicesTitle", lang)}>
          {groups.map((g) => (
            <a key={g.id} href={`#cat-${g.id}`} className="chip">
              {tr(g.name, lang)}
            </a>
          ))}
        </nav>
      </PageHead>
      <div className="section">
        <div className="container stack-lg">
          {groups.map((g) => (
            <section key={g.id} id={`cat-${g.id}`} className="service-group" aria-labelledby={`h-${g.id}`}>
              <div className="service-group-head">
                <h2 id={`h-${g.id}`}>{tr(g.name, lang)}</h2>
                <p>{tr(g.intro, lang)}</p>
              </div>
              <ServiceList services={g.items} lang={lang} />
            </section>
          ))}
          <p className="note">{tr(temple.servicesNote, lang)}</p>
        </div>
      </div>
    </>
  );
}
