"use client";

import Image from "next/image";
import { useState } from "react";
import type { Img } from "@/content/types";
import { tr } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { Icon } from "./Icon";
import { useLang } from "./LangProvider";

/**
 * Click-to-load YouTube embed: the page loads a thumbnail, not YouTube's player,
 * until the visitor asks for it. Uses the privacy-enhanced youtube-nocookie domain.
 */
export function YouTube({ id, title }: { id: string; title: string }) {
  const lang = useLang();
  const [play, setPlay] = useState(false);
  if (!id) {
    return (
      <div className="frame slot video" role="img" aria-label={title}>
        <span className="slot-text">
          <span className="slot-kind">YouTube</span>
          <span>{t("videoSlot", lang)}</span>
        </span>
      </div>
    );
  }
  if (play) {
    return (
      <div className="frame video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button type="button" className="frame video video-poster" onClick={() => setPlay(true)} aria-label={`${t("playVideo", lang)}: ${title}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" />
      <span className="play">
        <Icon name="play" size={28} />
      </span>
    </button>
  );
}

/** The channel's current live stream. YouTube shows its own "offline" card when nothing is live. */
export function LiveStream({ channelId, title, poster }: { channelId: string; title: string; poster?: Img }) {
  const lang = useLang();
  const [on, setOn] = useState(false);
  const posterImg = poster?.src ? (
    <Image src={poster.src} alt={channelId ? "" : tr(poster.alt, lang)} fill sizes="(max-width: 75rem) 100vw, 75rem" className="video-poster-img" />
  ) : null;
  if (!channelId && posterImg) {
    // A photo of aarti stands in, with a note, until the channel ID is added.
    return (
      <div className="frame video video-live has-poster">
        {posterImg}
        <span className="video-live-label video-live-note">{t("liveSlot", lang)}</span>
      </div>
    );
  }
  if (!channelId) {
    return (
      <div className="frame slot video" role="img" aria-label={title}>
        <span className="slot-text">
          <span className="slot-kind">{t("liveHead", lang)}</span>
          <span>{t("liveSlot", lang)}</span>
        </span>
      </div>
    );
  }
  if (on) {
    return (
      <div className="frame video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/live_stream?channel=${encodeURIComponent(channelId)}&autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button type="button" className={`frame video video-poster video-live${posterImg ? " has-poster" : ""}`} onClick={() => setOn(true)}>
      {posterImg}
      <span className="play">
        <Icon name="play" size={28} />
      </span>
      <span className="video-live-label">{t("openLive", lang)}</span>
    </button>
  );
}
