"use server";

import { cookies } from "next/headers";
import { refresh } from "next/cache";
import { isLang } from "@/lib/i18n";
import { isThemeId } from "@/lib/themes";
import { LANG_COOKIE, THEME_COOKIE, isDemoMode } from "@/lib/prefs";

const YEAR = 60 * 60 * 24 * 365;

export async function setLang(lang: string) {
  if (!isLang(lang)) return;
  (await cookies()).set(LANG_COOKIE, lang, { maxAge: YEAR, sameSite: "lax", path: "/" });
  refresh();
}

export async function setDemoTheme(theme: string) {
  if (!isDemoMode() || !isThemeId(theme)) return;
  (await cookies()).set(THEME_COOKIE, theme, { maxAge: YEAR, sameSite: "lax", path: "/" });
  refresh();
}
