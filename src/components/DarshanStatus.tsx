"use client";

import { useEffect, useState } from "react";
import type { TempleConfig } from "@/content/types";
import { formatTime } from "@/lib/format";
import { t, tr } from "@/lib/i18n";
import { darshanState, templeClock, type DarshanState } from "@/lib/schedule";
import { Icon } from "./Icon";
import { useLang } from "./LangProvider";

/**
 * Live "open now / next aarti" line, computed in India time on the visitor's device.
 * Renders a neutral line on the server so the first paint never shows a wrong state.
 */
export function DarshanStatus({ schedule, variant = "chip" }: { schedule: TempleConfig["schedule"]; variant?: "chip" | "panel" }) {
  const lang = useLang();
  const [state, setState] = useState<DarshanState | null>(null);

  useEffect(() => {
    const tick = () => setState(darshanState(schedule, templeClock()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [schedule]);

  if (!state) {
    return (
      <p className={`status status-${variant}`} role="status">
        <Icon name="clock" size={18} />
        <span>{t("checking", lang)}</span>
      </p>
    );
  }

  const change = state.changeAt ? formatTime(state.changeAt, lang) : null;
  const when = state.changeTomorrow ? ` ${t("tomorrow", lang)}` : "";
  const headline = state.open ? t("statusOpen", lang) : t("statusClosed", lang);
  const detail = change
    ? lang === "hi"
      ? `${when ? "कल " : ""}${change} बजे ${state.open ? t("closesAt", lang) : t("opensAt", lang)}`
      : `${state.open ? t("closesAt", lang) : t("opensAt", lang)} ${change}${when}`
    : null;
  const aarti = state.nextAarti;

  return (
    <div className={`status status-${variant}`} role="status" data-open={state.open}>
      <Icon name="clock" size={18} />
      <p>
        <strong>{headline}</strong>
        {detail && <span className="status-detail">, {detail}</span>}
      </p>
      {aarti && (
        <p className="status-aarti">
          {t("nextAarti", lang)}: {tr(aarti.name, lang)}, {formatTime(aarti.time, lang)}
          {aarti.tomorrow ? ` (${t("tomorrow", lang)})` : ""}
        </p>
      )}
    </div>
  );
}
