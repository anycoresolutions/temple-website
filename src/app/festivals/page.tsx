import Link from "next/link";
import { FestivalList, upcoming } from "@/components/FestivalList";
import { PageHead } from "@/components/PageHead";
import { todayIso } from "@/lib/enquiry";
import { t } from "@/lib/i18n";
import { pageContext, titled } from "@/lib/page";

export const generateMetadata = titled("festivalsTitle");

export default async function Festivals() {
  const { temple, lang, theme } = await pageContext();
  const list = upcoming(temple.festivals, todayIso());
  return (
    <>
      <PageHead title={t("festivalsTitle", lang)} lead={t("festivalsLead", lang)} ornament={theme.ornament} />
      <section className="section" aria-label={t("festivalsTitle", lang)}>
        <div className="container narrow stack">
          {list.length ? <FestivalList festivals={list} lang={lang} /> : <p>{t("noFestivals", lang)}</p>}
          <Link href="/contact#booking" className="btn btn-primary">
            {t("bookFestivalSeva", lang)}
          </Link>
        </div>
      </section>
    </>
  );
}
