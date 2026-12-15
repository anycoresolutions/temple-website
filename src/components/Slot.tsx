import Image from "next/image";
import type { Img, Lang } from "@/content/types";
import { tr, t } from "@/lib/i18n";

type Props = {
  image: Img;
  lang: Lang;
  /** CSS aspect-ratio for the frame, e.g. "4 / 5". Defaults to the image's own ratio. */
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * A photo, or (until the temple supplies one) a labelled slot that says exactly
 * what belongs there and at what size. Replace by setting `src` in the content file.
 */
export function Slot({ image, lang, ratio, sizes = "(max-width: 60rem) 100vw, 50vw", priority, className = "" }: Props) {
  const w = image.width ?? 1200;
  const h = image.height ?? 800;
  const aspect = ratio ?? `${w} / ${h}`;
  if (image.src) {
    return (
      <div className={`frame ${className}`} style={{ aspectRatio: aspect }}>
        <Image src={image.src} alt={tr(image.alt, lang)} fill sizes={sizes} priority={priority} />
      </div>
    );
  }
  return (
    <div className={`frame slot ${className}`} style={{ aspectRatio: aspect }} role="img" aria-label={tr(image.alt, lang)}>
      <span className="slot-text">
        <span className="slot-kind">{t("photoSlot", lang)}</span>
        <span>{tr(image.alt, lang)}</span>
        <span className="slot-size">
          {w} × {h}
        </span>
      </span>
    </div>
  );
}
