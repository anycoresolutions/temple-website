import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LangProvider } from "@/components/LangProvider";
import { NoticeBar } from "@/components/NoticeBar";
import { RevealObserver } from "@/components/Reveal";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { getTemple } from "@/lib/content";
import { t, tr } from "@/lib/i18n";
import { imageFor } from "@/lib/images";
import { getLang, getThemeId, isDemoMode } from "@/lib/prefs";
import { THEMES } from "@/lib/themes";
import { fontVariables } from "./fonts";
import "./globals.css";
import "./themes.css";

export async function generateMetadata(): Promise<Metadata> {
  const [temple, lang, themeId] = await Promise.all([getTemple(), getLang(), getThemeId()]);
  const name = tr(temple.name, lang);
  const og = temple.seo.ogImage.src ?? imageFor(temple.seo.ogImage.key ?? "og", themeId);
  return {
    metadataBase: new URL(temple.seo.siteUrl),
    title: { default: name, template: `%s | ${tr(temple.shortName, lang)}` },
    description: tr(temple.seo.description, lang),
    openGraph: {
      siteName: name,
      type: "website",
      locale: lang === "hi" ? "hi_IN" : "en_IN",
      ...(og ? { images: [{ url: og, width: 1200, height: 630, alt: name }] } : {}),
    },
    robots: temple.sample ? { index: false, follow: false } : undefined,
  };
}

export async function generateViewport(): Promise<Viewport> {
  const theme = THEMES[await getThemeId()];
  return { colorScheme: theme.scheme, width: "device-width", initialScale: 1 };
}

/* Runs before paint: marks JS as available (for the reveal) and restores a paused-motion choice. */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('motion')==='paused')d.dataset.motion='paused'}catch(e){}})();`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [temple, lang, themeId] = await Promise.all([getTemple(), getLang(), getThemeId()]);
  const theme = THEMES[themeId];
  return (
    <html lang={lang} data-theme={themeId} data-scheme={theme.scheme} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <LangProvider lang={lang}>
          <a className="skip-link" href="#main">
            {t("skip", lang)}
          </a>
          <NoticeBar temple={temple} lang={lang} />
          <Header temple={temple} lang={lang} theme={theme} />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer temple={temple} lang={lang} />
          <WhatsAppFab temple={temple} lang={lang} />
          {isDemoMode() && <ThemeSwitcher current={themeId} />}
          <RevealObserver />
        </LangProvider>
      </body>
    </html>
  );
}
