import { PageHead } from "@/components/PageHead";
import { PujariCard } from "@/components/PujariCard";
import { t } from "@/lib/i18n";
import { pageContext, titled } from "@/lib/page";

export const generateMetadata = titled("pujarisTitle");

export default async function Pujaris() {
  const { temple, lang, theme } = await pageContext();
  return (
    <>
      <PageHead title={t("pujarisTitle", lang)} lead={t("pujarisLead", lang)} ornament={theme.ornament} />
      <section className="section" aria-label={t("pujarisTitle", lang)}>
        <div className="container pujari-grid pujari-grid-full">
          {temple.pujaris.map((p) => (
            <PujariCard key={p.id} pujari={p} lang={lang} full />
          ))}
        </div>
      </section>
    </>
  );
}
