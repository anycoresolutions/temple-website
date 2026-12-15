import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { PageHead } from "@/components/PageHead";
import { t } from "@/lib/i18n";
import { pageContext, titled } from "@/lib/page";

export const generateMetadata = titled("faqTitle");

export default async function FaqPage() {
  const { temple, lang, theme } = await pageContext();
  return (
    <>
      <PageHead title={t("faqTitle", lang)} ornament={theme.ornament} />
      <section className="section" aria-label={t("faqTitle", lang)}>
        <div className="container narrow stack">
          <FaqList faqs={temple.faqs} lang={lang} />
          <p>
            {t("faqMore", lang)}{" "}
            <Link href="/contact#booking" className="text-link">
              {t("askUs", lang)}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
