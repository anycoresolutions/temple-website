import type { Metadata } from "next";
import { getTemple } from "./content";
import { withThemeImages } from "./images";
import { t, type UiKey } from "./i18n";
import { getLang, getThemeId } from "./prefs";
import { THEMES } from "./themes";

/** Everything a page needs, fetched once, with images resolved for the active theme. */
export async function pageContext() {
  const [temple, lang, themeId] = await Promise.all([getTemple(), getLang(), getThemeId()]);
  return { temple: withThemeImages(temple, themeId), lang, theme: THEMES[themeId] };
}

export function titled(key: UiKey) {
  return async (): Promise<Metadata> => ({ title: t(key, await getLang()) });
}
