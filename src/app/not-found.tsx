import Link from "next/link";
import { Ornament } from "@/components/Ornament";
import { t } from "@/lib/i18n";
import { pageContext } from "@/lib/page";

export default async function NotFound() {
  const { lang, theme } = await pageContext();
  return (
    <section className="section not-found">
      <div className="container narrow stack">
        <Ornament kind={theme.ornament} />
        <h1>{t("notFoundHead", lang)}</h1>
        <p>{t("notFoundBody", lang)}</p>
        <Link href="/" className="btn btn-primary">
          {t("goHome", lang)}
        </Link>
      </div>
    </section>
  );
}
