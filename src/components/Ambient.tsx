"use client";

import { useEffect, useRef } from "react";
import type { AmbientKind } from "@/lib/themes";

/**
 * The theme's one ambient loop (8s or slower), drawn inside the hero only.
 * It stops when scrolled off-screen, when the visitor presses pause
 * (html[data-motion="paused"]), and entirely under prefers-reduced-motion.
 */
export function Ambient({ kind }: { kind: AmbientKind }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-offscreen", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  if (!kind || kind === "garland") return null; // the garland sways inside the hero's toran itself
  const count = kind === "smoke" ? 5 : 14;
  return (
    <div ref={ref} className={`ambient ambient-${kind}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} style={{ "--i": i } as React.CSSProperties} />
      ))}
    </div>
  );
}
