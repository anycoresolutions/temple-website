"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { setDemoTheme } from "@/app/actions";
import { t, tr } from "@/lib/i18n";
import { THEMES, THEME_IDS, type ThemeId } from "@/lib/themes";
import { Icon } from "./Icon";
import { useLang } from "./LangProvider";

/**
 * Demo-only (DEMO_MODE=true). Each swatch carries its own data-theme, so it is
 * painted by that theme's tokens rather than by colours written here.
 */
export function ThemeSwitcher({ current }: { current: ThemeId }) {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const root = useRef<HTMLDivElement>(null);

  // Close on Escape or a click elsewhere on the page.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div className="theme-switcher" data-open={open} ref={root}>
      <button type="button" className="switcher-toggle" aria-expanded={open} aria-controls="theme-list" onClick={() => setOpen(!open)}>
        <Icon name="palette" size={18} />
        <span>{t("demoThemes", lang)}</span>
      </button>
      {open && (
        <ul id="theme-list" className="switcher-list" aria-label={t("demoLabel", lang)} aria-busy={pending || undefined}>
          {THEME_IDS.map((id) => (
            <li key={id}>
              <button
                type="button"
                aria-pressed={id === current}
                disabled={pending}
                onClick={() => start(() => setDemoTheme(id))}
              >
                <span className="swatch" data-theme={id} aria-hidden="true">
                  <span /> <span /> <span />
                </span>
                <span className="switcher-text">
                  <span>{tr(THEMES[id].name, lang)}</span>
                  <small>{tr(THEMES[id].suits, lang)}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
