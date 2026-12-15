import Link from "next/link";
import type { Lang, TempleConfig } from "@/content/types";
import { t, tr } from "@/lib/i18n";
import type { ThemeDef } from "@/lib/themes";
import { LangToggle } from "./LangToggle";
import { Mark } from "./Mark";
import { MobileNav } from "./MobileNav";
import { MotionToggle } from "./MotionToggle";
import { NavLinks, type NavItem } from "./NavLinks";

export function navItems(lang: Lang): NavItem[] {
  return [
    { href: "/", label: t("navHome", lang) },
    { href: "/about", label: t("navAbout", lang) },
    { href: "/darshan", label: t("navDarshan", lang) },
    { href: "/services", label: t("navServices", lang) },
    { href: "/pujaris", label: t("navPujaris", lang) },
    { href: "/gallery", label: t("navGallery", lang) },
    { href: "/festivals", label: t("navFestivals", lang) },
    { href: "/contact", label: t("navContact", lang) },
  ];
}

export function Header({ temple, lang, theme }: { temple: TempleConfig; lang: Lang; theme: ThemeDef }) {
  const items = navItems(lang);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${tr(temple.name, lang)}, ${t("navHome", lang)}`}>
          <Mark />
          <span className="brand-name">{tr(temple.shortName, lang)}</span>
        </Link>
        <nav className="primary-nav" aria-label={t("menu", lang)}>
          <NavLinks items={items} className="nav-list" />
        </nav>
        <div className="header-actions">
          {theme.ambient && <MotionToggle />}
          <LangToggle />
          <Link href="/donate" className="btn btn-quiet header-donate">
            {t("navDonate", lang)}
          </Link>
          <MobileNav items={items} donateLabel={t("navDonate", lang)} />
        </div>
      </div>
    </header>
  );
}
