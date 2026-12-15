import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { FestivalList, upcoming } from "@/components/FestivalList";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Ornament } from "@/components/Ornament";
import { PujariCard } from "@/components/PujariCard";
import { Price } from "@/components/ServiceList";
import { Slot } from "@/components/Slot";
import { todayIso } from "@/lib/enquiry";
import { t, tr } from "@/lib/i18n";
import { pageContext } from "@/lib/page";

export default async function Home() {
  const { temple, lang, theme } = await pageContext();
  const featured = temple.services.filter((s) => s.featured).slice(0, 6);
  const festivals = upcoming(temple.festivals, todayIso());

  return (
    <>
      <JsonLd temple={temple} lang={lang} />
      <Hero temple={temple} lang={lang} theme={theme} />

      {/* The deity */}
      <section className="section deity-intro" aria-labelledby="deity-head" data-reveal>
        <div className="container split">
          <div className="split-text">
            <h2 id="deity-head">{tr(temple.deity.name, lang)}</h2>
            <p className="lead">{tr(temple.deity.intro, lang)}</p>
            <dl className="attrs">
              {temple.deity.attributes.slice(0, 3).map((a) => (
                <div key={a.term.en}>
                  <dt>{tr(a.term, lang)}</dt>
                  <dd>{tr(a.detail, lang)}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about" className="text-link">
              {t("readMore", lang)}
            </Link>
          </div>
          <Slot image={temple.mandir.image} lang={lang} ratio="4 / 3" className="split-media" />
        </div>
      </section>

      {/* Services and fees, opened by the theme's ornament */}
      <section className="section" aria-labelledby="svc-head">
        <div className="container">
          <Ornament kind={theme.ornament} className="seam" />
          <div className="section-head">
            <h2 id="svc-head">{t("homeServicesHead", lang)}</h2>
            <Link href="/services" className="text-link">
              {t("allServices", lang)}
            </Link>
          </div>
          <ul className="offer-grid">
            {featured.map((s) => (
              <li key={s.id} className="offer">
                <h3>{tr(s.name, lang)}</h3>
                <p>{tr(s.description, lang)}</p>
                <div className="offer-foot">
                  <Price service={s} lang={lang} />
                  <Link href={`/contact?service=${s.id}#booking`} className="text-link" aria-label={`${t("book", lang)}: ${tr(s.name, lang)}`}>
                    {t("book", lang)}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pujaris */}
      <section className="section band" aria-labelledby="pj-head">
        <div className="container">
          <div className="section-head">
            <h2 id="pj-head">{t("homePujarisHead", lang)}</h2>
            <Link href="/pujaris" className="text-link">
              {t("meetPujaris", lang)}
            </Link>
          </div>
          <div className="pujari-grid">
            {temple.pujaris.slice(0, 3).map((p) => (
              <PujariCard key={p.id} pujari={p} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      {/* Festivals */}
      <section className="section" aria-labelledby="fest-head">
        <div className="container split split-even">
          <div className="split-text">
            <h2 id="fest-head">{t("homeFestivalsHead", lang)}</h2>
            <p>{tr(temple.live.note, lang)}</p>
            <div className="inline-actions">
              <Link href="/festivals" className="text-link">
                {t("allFestivals", lang)}
              </Link>
              <Link href="/darshan#live" className="text-link">
                {t("watchLive", lang)}
              </Link>
            </div>
          </div>
          {festivals.length ? <FestivalList festivals={festivals} lang={lang} limit={3} /> : <p>{t("noFestivals", lang)}</p>}
        </div>
      </section>

      {/* Gallery strip */}
      <section className="section band" aria-labelledby="gal-head">
        <div className="container">
          <div className="section-head">
            <h2 id="gal-head">{t("homeGalleryHead", lang)}</h2>
            <Link href="/gallery" className="text-link">
              {t("openGallery", lang)}
            </Link>
          </div>
          {/* Four landscape photos make one clean row on the home page; the full gallery mixes in the tall ones. */}
          <Gallery
            items={temple.gallery.filter((g) => (g.image.height ?? 0) <= (g.image.width ?? 1)).slice(0, 4)}
            categories={temple.galleryCategories}
            filter={false}
          />
        </div>
      </section>

      {/* Donate */}
      <section className="section donate-band" aria-labelledby="don-head">
        <div className="container donate-inner">
          <h2 id="don-head">{t("homeDonateHead", lang)}</h2>
          <p className="lead">{tr(temple.donation.intro, lang)}</p>
          <Link href="/donate" className="btn btn-secondary">
            {t("navDonate", lang)}
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-head">
        <div className="container split">
          <div className="split-text">
            <h2 id="faq-head">{t("homeFaqHead", lang)}</h2>
            <Link href="/faq" className="text-link">
              {t("allFaqs", lang)}
            </Link>
          </div>
          <FaqList faqs={temple.faqs.slice(0, 3)} lang={lang} />
        </div>
      </section>
    </>
  );
}
