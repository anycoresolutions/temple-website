"use client";

import { useTransition } from "react";
import { setLang } from "@/app/actions";
import { t } from "@/lib/i18n";
import { useLang } from "./LangProvider";

/** Swaps Hindi and English in place. The choice is saved in a cookie for a year. */
export function LangToggle() {
  const lang = useLang();
  const [pending, start] = useTransition();
  const next = lang === "hi" ? "en" : "hi";
  return (
    <button
      type="button"
      className="lang-toggle"
      lang={next}
      aria-label={t("switchLang", lang)}
      title={t("switchLang", lang)}
      aria-busy={pending || undefined}
      disabled={pending}
      onClick={() =>
        start(async () => {
          document.documentElement.lang = next;
          await setLang(next);
        })
      }
    >
      <span aria-hidden="true">{t("switchLangShort", lang)}</span>
    </button>
  );
}
