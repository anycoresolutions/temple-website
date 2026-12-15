import Link from "next/link";
import type { Lang, TempleConfig } from "@/content/types";
import { t, tr } from "@/lib/i18n";
import type { ThemeDef } from "@/lib/themes";
import { Ambient } from "./Ambient";
import { DarshanStatus } from "./DarshanStatus";
import { Ornament } from "./Ornament";
import { Slot } from "./Slot";

/**
 * One hero, six compositions. The words and actions are the same in every theme;
 * the frame around the deity's photo is what each theme makes its own.
 */
export function Hero({ temple, lang, theme }: { temple: TempleConfig; lang: Lang; theme: ThemeDef }) {
  const liveFirst = theme.hero === "glow";
  const actions = (
    <div className="hero-actions">
      {liveFirst ? (
        <>
          <Link href="/darshan#live" className="btn btn-primary">
            {t("watchLive", lang)}
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            {t("bookPuja", lang)}
          </Link>
        </>
      ) : (
        <>
          <Link href="/contact" className="btn btn-primary">
            {t("bookPuja", lang)}
          </Link>
          <Link href="/darshan" className="btn btn-secondary">
            {t("seeTimings", lang)}
          </Link>
        </>
      )}
    </div>
  );

  const words = (
    <div className="hero-words">
      <h1 className="hero-title" id="hero-title">{tr(temple.name, lang)}</h1>
      <p className="hero-lead">{tr(temple.tagline, lang)}</p>
      {actions}
      <DarshanStatus schedule={temple.schedule} />
    </div>
  );

  const ratio = theme.hero === "split" ? "1 / 1" : theme.hero === "gopuram" ? "3 / 4" : "4 / 5";
  const deity = <Slot image={temple.deity.image} lang={lang} ratio={ratio} priority sizes="(max-width: 60rem) 90vw, 40vw" className="hero-slot" />;

  return (
    <section className={`hero hero-${theme.hero}`} aria-labelledby="hero-title">
      <Ambient kind={theme.ambient} />
      {theme.hero === "split" && <Ornament kind="toran" className="hero-toran" wide />}
      <div className="container hero-grid">
        {theme.hero === "editorial" ? (
          <>
            {words}
            <div className="hero-visual">
              <Slot image={temple.mandir.wideImage} lang={lang} ratio="21 / 9" priority sizes="(max-width: 75rem) 100vw, 75rem" className="hero-slot" />
            </div>
          </>
        ) : (
          <>
            {words}
            <div className="hero-visual">
              {theme.hero === "arch" && (
                <svg className="arch-line" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    vectorEffect="non-scaling-stroke"
                    d="M2 125V44C2 20 22 4 50 2c28 2 48 18 48 42v81M8 125V46C8 25 26 10 50 8c24 2 42 17 42 38v79"
                  />
                </svg>
              )}
              {theme.hero === "peak" && (
                <svg className="moon" viewBox="0 0 40 40" aria-hidden="true">
                  <path d="M26 4a16 16 0 1 0 10 26A13 13 0 0 1 26 4z" />
                </svg>
              )}
              {deity}
              {theme.hero === "glow" && <Ornament kind="diyas" className="hero-diyas" />}
            </div>
          </>
        )}
      </div>
      {theme.hero === "peak" && (
        <svg className="range" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
          <path className="range-far" d="M0 160V96l140-50 110 40 150-74 120 60 140-42 160 66 130-38 170 56 120-30 200 62v80z" />
          <path className="range-near" d="M0 160v-38l200-46 160 40 190-58 170 52 210-40 160 36 180-30 170 46v38z" />
        </svg>
      )}
      {theme.hero === "gopuram" && <Ornament kind="kolam" className="hero-kolam" />}
    </section>
  );
}
