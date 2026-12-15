import type { OrnamentKind } from "@/lib/themes";

/**
 * Each theme's section ornament, drawn in currentColor so the theme's tokens
 * colour it. Decorative only.
 */
export function Ornament({ kind, className = "", wide = false }: { kind: OrnamentKind; className?: string; wide?: boolean }) {
  return (
    <div className={`ornament ornament-${kind} ${className}`} aria-hidden="true">
      {wide && kind === "toran" ? toran(23) : shapes[kind]}
    </div>
  );
}

/** A garland of `n` alternating mango leaves and marigolds, 21.6 units apart. */
function toran(n: number) {
  const w = 24 + (n - 1) * 21.6;
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${w} 34`} fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d={`M0 4q${w / 2} 14 ${w} 0`} />
      {Array.from({ length: n }, (_, i) => {
        const x = 12 + i * 21.6;
        const y = 4 + 7 * Math.sin(Math.PI * (x / w));
        return i % 2 === 0 ? (
          <path key={i} className="leaf" d={`M${x} ${y}c-5 6-5 14 0 22 5-8 5-16 0-22z`} fill="currentColor" fillOpacity=".18" />
        ) : (
          <g key={i} className="bloom">
            <line x1={x} y1={y} x2={x} y2={y + 8} />
            <circle cx={x} cy={y + 13} r="5" fill="currentColor" fillOpacity=".35" />
          </g>
        );
      })}
    </svg>
  );
}

const lotus = (
  <g>
    <path d="M60 4c5 6 7 11 0 18-7-7-5-12 0-18z" />
    <path d="M60 22c-4-6-11-9-18-8 3 6 9 9 18 8zM60 22c4-6 11-9 18-8-3 6-9 9-18 8z" />
  </g>
);

const shapes: Record<OrnamentKind, React.ReactNode> = {
  // Vrindavan: a lotus with a curling vine either side
  vine: (
    <svg aria-hidden="true" viewBox="0 0 120 26" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      {lotus}
      <path d="M40 18c-8 0-10-6-16-6s-7 7-12 5-3-6 1-6M80 18c8 0 10-6 16-6s7 7 12 5 3-6-1-6" />
      <circle cx="4" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="116" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  ),
  // Shakti: a toran of mango leaves and marigolds
  toran: toran(11),
  // Minimal: a hairline with a small diamond
  rule: (
    <svg aria-hidden="true" viewBox="0 0 120 10" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M0 5h52M68 5h52" />
      <path d="M60 1l4 4-4 4-4-4z" />
    </svg>
  ),
  // Sandhya: three diyas
  diyas: (
    <svg aria-hidden="true" viewBox="0 0 120 30" fill="none" stroke="currentColor" strokeWidth="1.2">
      {[30, 60, 90].map((x) => (
        <g key={x}>
          <path d={`M${x - 10} 22q10 8 20 0z`} fill="currentColor" fillOpacity=".25" />
          <path className="flame" d={`M${x} 8c3 4 3 8 0 12-3-4-3-8 0-12z`} fill="currentColor" />
        </g>
      ))}
    </svg>
  ),
  // Kailash: a trishul between two lines
  trishul: (
    <svg aria-hidden="true" viewBox="0 0 120 30" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      <path d="M0 18h46M74 18h46" />
      <path d="M60 4v24M52 8c0 8 3 11 8 11s8-3 8-11M60 4l-2 4h4z" />
      <path d="M56 24h8" />
    </svg>
  ),
  // Dravida: a kolam, a loop drawn around a grid of dots
  kolam: (
    <svg aria-hidden="true" viewBox="0 0 120 30" fill="none" stroke="currentColor" strokeWidth="1.1">
      {[20, 40, 60, 80, 100].map((x) => (
        <circle key={x} cx={x} cy="15" r="1.6" fill="currentColor" stroke="none" />
      ))}
      <path className="kolam-line" pathLength="1" d="M10 15c0-8 20-8 20 0s20 8 20 0 20-8 20 0 20 8 20 0 20-8 20 0-20 8-20 0-20-8-20 0-20 8-20 0-20-8-20 0-20 8-20 0z" />
    </svg>
  ),
};
