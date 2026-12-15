import type { Img } from "@/content/types";
import manifest from "@/content/images.manifest.json";
import type { ThemeId } from "./themes";

const files = manifest as Record<string, string>;

/** The file for an image key in this theme, falling back to public/images/common. */
export function imageFor(key: string, theme: ThemeId): string | undefined {
  return files[`${theme}/${key}`] ?? files[`common/${key}`];
}

const isImg = (v: unknown): v is Img =>
  typeof v === "object" && v !== null && "alt" in v && ("key" in v || "src" in v);

/**
 * Returns a copy of the content with every image's `src` filled from
 * public/images/<theme>/<key>.* (see scripts/scan-images.mjs). An explicit `src`
 * in the content always wins; images with no file keep their placeholder slot.
 */
export function withThemeImages<T>(value: T, theme: ThemeId): T {
  if (Array.isArray(value)) return value.map((v) => withThemeImages(v, theme)) as T;
  if (typeof value !== "object" || value === null) return value;
  if (isImg(value)) {
    if (value.src || !value.key) return value;
    const src = imageFor(value.key, theme);
    return (src ? { ...value, src } : value) as T;
  }
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value)) out[k] = withThemeImages(v, theme);
  return out as T;
}
