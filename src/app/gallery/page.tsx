import { Gallery } from "@/components/Gallery";
import { PageHead } from "@/components/PageHead";
import { t } from "@/lib/i18n";
import { pageContext, titled } from "@/lib/page";

export const generateMetadata = titled("galleryTitle");

export default async function GalleryPage() {
  const { temple, lang, theme } = await pageContext();
  return (
    <>
      <PageHead title={t("galleryTitle", lang)} lead={t("galleryLead", lang)} ornament={theme.ornament} />
      <section className="section" aria-label={t("galleryTitle", lang)}>
        <div className="container">
          <Gallery items={temple.gallery} categories={temple.galleryCategories} />
        </div>
      </section>
    </>
  );
}
