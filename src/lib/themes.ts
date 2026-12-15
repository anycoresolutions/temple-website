import type { L } from "@/content/types";

/**
 * Each theme is a distinct design: its own palette, faces, header layout,
 * hero composition, section ornament and (optionally) one ambient animation.
 * Tokens and per-theme rules live in src/app/themes.css under [data-theme="<id>"].
 */
export const THEME_IDS = ["vrindavan", "shakti", "minimal", "sandhya", "kailash", "dravida"] as const;
export type ThemeId = (typeof THEME_IDS)[number];

export type HeroVariant = "arch" | "split" | "editorial" | "glow" | "peak" | "gopuram";
export type OrnamentKind = "vine" | "toran" | "rule" | "diyas" | "trishul" | "kolam";
export type AmbientKind = "petals" | "garland" | "smoke" | "snow" | null;

export type ThemeDef = {
  id: ThemeId;
  name: L;
  suits: L;
  scheme: "light" | "dark";
  hero: HeroVariant;
  ornament: OrnamentKind;
  ambient: AmbientKind;
};

export const THEMES: Record<ThemeId, ThemeDef> = {
  vrindavan: {
    id: "vrindavan",
    name: { hi: "वृंदावन धरोहर", en: "Vrindavan heritage" },
    suits: { hi: "कृष्ण और राधा मंदिर", en: "Krishna and Radha temples" },
    scheme: "light",
    hero: "arch",
    ornament: "vine",
    ambient: "petals",
  },
  shakti: {
    id: "shakti",
    name: { hi: "शक्ति / देवी", en: "Shakti / Devi" },
    suits: { hi: "देवी मंदिर", en: "Devi temples" },
    scheme: "light",
    hero: "split",
    ornament: "toran",
    ambient: "garland",
  },
  minimal: {
    id: "minimal",
    name: { hi: "आधुनिक सादगी", en: "Modern minimal" },
    suits: { hi: "ट्रस्ट और संस्थान", en: "Trusts and institutions" },
    scheme: "light",
    hero: "editorial",
    ornament: "rule",
    ambient: null,
  },
  sandhya: {
    id: "sandhya",
    name: { hi: "संध्या आरती", en: "Sandhya aarti" },
    suits: { hi: "लाइव दर्शन वाले मंदिर", en: "Temples that stream darshan" },
    scheme: "dark",
    hero: "glow",
    ornament: "diyas",
    ambient: "smoke",
  },
  kailash: {
    id: "kailash",
    name: { hi: "कैलाश", en: "Kailash" },
    suits: { hi: "शिव मंदिर", en: "Shiva temples" },
    scheme: "light",
    hero: "peak",
    ornament: "trishul",
    ambient: "snow",
  },
  dravida: {
    id: "dravida",
    name: { hi: "द्रविड़", en: "Dravida" },
    suits: { hi: "दक्षिण भारतीय मंदिर", en: "South Indian temples" },
    scheme: "light",
    hero: "gopuram",
    ornament: "kolam",
    ambient: null,
  },
};

export function isThemeId(v: unknown): v is ThemeId {
  return typeof v === "string" && (THEME_IDS as readonly string[]).includes(v);
}
