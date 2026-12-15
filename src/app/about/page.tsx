import { PageHead } from "@/components/PageHead";
import { Slot } from "@/components/Slot";
import { t, tr } from "@/lib/i18n";
import { pageContext, titled } from "@/lib/page";

export const generateMetadata = titled("aboutTitle");

export default async function About() {
  const { temple, lang, theme } = await pageContext();
  const { deity, mandir } = temple;
  return (
    <>
      <PageHead title={t("aboutTitle", lang)} lead={tr(deity.intro, lang)} ornament={theme.ornament} />

      <section className="section" aria-labelledby="vigraha">
        <div className="container split">
          <Slot image={deity.image} lang={lang} ratio="4 / 5" className="split-media" />
          <div className="split-text prose">
            <h2 id="vigraha">{tr(deity.name, lang)}</h2>
            {deity.story.map((p, i) => (
              <p key={i}>{tr(p, lang)}</p>
            ))}
            <dl className="attrs">
              {deity.attributes.map((a) => (
                <div key={a.term.en}>
                  <dt>{tr(a.term, lang)}</dt>
                  <dd>{tr(a.detail, lang)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="history" data-reveal>
        <div className="container split split-even">
          <div className="split-text prose">
            <h2 id="history">{t("mandirHead", lang)}</h2>
            <p>{tr(mandir.intro, lang)}</p>
          </div>
          <ol className="timeline">
            {mandir.history.map((h) => (
              <li key={h.year}>
                <span className="timeline-year">{h.year}</span>
                <p>{tr(h.text, lang)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="arch">
        <div className="container">
          <Slot image={mandir.wideImage} lang={lang} ratio="21 / 9" sizes="(max-width: 75rem) 100vw, 75rem" />
          <div className="two-col">
            <div className="prose">
              <h2 id="arch">{t("architectureHead", lang)}</h2>
              <p>{tr(mandir.architecture, lang)}</p>
            </div>
            <div className="prose">
              <h2>{t("trustHead", lang)}</h2>
              <p>{tr(mandir.trust, lang)}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
