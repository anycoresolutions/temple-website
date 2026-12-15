import "server-only";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { isLang, langFromAcceptLanguage, type Lang } from "./i18n";
import { isThemeId, type ThemeId } from "./themes";
import { getTemple } from "./content";

export const LANG_COOKIE = "lang";
export const THEME_COOKIE = "demo-theme";

export function isDemoMode(): boolean {
  return process.env.DEMO_MODE === "true";
}

/** Saved choice first, then the browser's language, then the temple's fallback. */
export const getLang = cache(async (): Promise<Lang> => {
  const saved = (await cookies()).get(LANG_COOKIE)?.value;
  if (isLang(saved)) return saved;
  const temple = await getTemple();
  return langFromAcceptLanguage((await headers()).get("accept-language"), temple.fallbackLang);
});

/** The temple's configured theme, or the demo switcher's choice when demo mode is on. */
export const getThemeId = cache(async (): Promise<ThemeId> => {
  const temple = await getTemple();
  if (isDemoMode()) {
    const picked = (await cookies()).get(THEME_COOKIE)?.value;
    if (isThemeId(picked)) return picked;
  }
  return temple.theme;
});
