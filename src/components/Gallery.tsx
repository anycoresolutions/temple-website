"use client";

import { useRef, useState } from "react";
import type { GalleryItem, L } from "@/content/types";
import { t, tr } from "@/lib/i18n";
import { Icon } from "./Icon";
import { useLang } from "./LangProvider";
import { Slot } from "./Slot";

/** Filterable photo grid with a keyboard-friendly lightbox (native <dialog>). */
export function Gallery({ items, categories, filter = true }: { items: GalleryItem[]; categories: { id: string; name: L }[]; filter?: boolean }) {
  const lang = useLang();
  const [cat, setCat] = useState<string>("all");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = cat === "all" ? items : items.filter((i) => i.category === cat);
  const current = shown[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (d: number) => setIndex((i) => (i + d + shown.length) % shown.length);

  return (
    <div className="gallery">
      {filter && (
        <div className="filters" role="group" aria-label={t("navGallery", lang)}>
          {[{ id: "all", name: { hi: t("all", "hi"), en: t("all", "en") } }, ...categories].map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
              {tr(c.name, lang)}
            </button>
          ))}
        </div>
      )}
      <ul className="gallery-grid">
        {shown.map((item, i) => {
          const tall = (item.image.height ?? 0) > (item.image.width ?? 1);
          return (
          <li key={item.id} className={tall ? "tall" : undefined}>
            <button type="button" className="gallery-item" onClick={() => open(i)} aria-label={`${t("enlarge", lang)}: ${tr(item.caption, lang)}`}>
              <Slot image={item.image} lang={lang} ratio={tall ? "3 / 4" : "4 / 3"} sizes="(max-width: 40rem) 100vw, 33vw" className="gallery-slot" />
              <span className="gallery-caption">{tr(item.caption, lang)}</span>
            </button>
          </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={current ? tr(current.caption, lang) : t("navGallery", lang)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        {current && (
          <figure className="lightbox-figure">
            <Slot image={current.image} lang={lang} sizes="90vw" className="lightbox-slot" />
            <figcaption>
              {tr(current.caption, lang)}
              <span className="lightbox-count">
                {index + 1} / {shown.length}
              </span>
            </figcaption>
          </figure>
        )}
        <div className="lightbox-controls">
          <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label={t("previous", lang)}>
            <Icon name="left" />
          </button>
          <button type="button" className="icon-btn" onClick={() => step(1)} aria-label={t("next", lang)}>
            <Icon name="right" />
          </button>
          <button type="button" className="icon-btn" onClick={() => dialog.current?.close()} aria-label={t("close", lang)} autoFocus>
            <Icon name="close" />
          </button>
        </div>
      </dialog>
    </div>
  );
}
