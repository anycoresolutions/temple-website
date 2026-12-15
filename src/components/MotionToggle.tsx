"use client";

import { useEffect, useState } from "react";
import { t } from "@/lib/i18n";
import { Icon } from "./Icon";
import { useLang } from "./LangProvider";

/** Visible pause control for the theme's ambient loop. Remembered per device. */
export function MotionToggle() {
  const lang = useLang();
  const [paused, setPaused] = useState(false);
  useEffect(() => setPaused(document.documentElement.dataset.motion === "paused"), []);
  const toggle = () => {
    const next = !paused;
    setPaused(next);
    if (next) document.documentElement.dataset.motion = "paused";
    else delete document.documentElement.dataset.motion;
    try {
      localStorage.setItem("motion", next ? "paused" : "on");
    } catch {}
  };
  const label = paused ? t("playMotion", lang) : t("pauseMotion", lang);
  return (
    <button type="button" className="icon-btn motion-toggle" onClick={toggle} aria-pressed={paused} aria-label={label} title={label}>
      <Icon name={paused ? "play" : "pause"} size={18} />
    </button>
  );
}
