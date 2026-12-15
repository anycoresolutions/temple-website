/**
 * Content model for one temple. Every visitor-facing string is bilingual.
 * Keep this shape stable: a CMS added later only has to return a TempleConfig.
 */
import type { ThemeId } from "@/lib/themes";

export type Lang = "hi" | "en";

/** A bilingual string. */
export type L = { hi: string; en: string };

/**
 * A photo. Resolution order:
 *   1. `src`, if set ("/images/deity.jpg" or a remote URL);
 *   2. public/images/<active theme>/<key>.(webp|jpg|jpeg|png);
 *   3. public/images/common/<key>.*;
 *   4. otherwise a labelled placeholder slot.
 */
export type Img = {
  src?: string;
  /** File name (without extension) to look for per theme, e.g. "deity" or "gallery-3". */
  key?: string;
  alt: L;
  width?: number;
  height?: number;
};

export type DarshanSession = { label: L; open: string; close: string }; // "HH:MM" 24h, IST
export type Aarti = { name: L; time: string; note?: L };

export type Season = {
  id: string;
  label: L;
  /** Calendar months (1 to 12) this schedule applies to. */
  months: number[];
  sessions: DarshanSession[];
  aartis: Aarti[];
};

export type ServiceMode = "temple" | "home" | "online";

export type Service = {
  id: string;
  category: string;
  name: L;
  description: L;
  /** Price in rupees. `null` shows "on request". */
  price: number | null;
  /** Shown after the price, e.g. "onwards" or "per family". */
  priceNote?: L;
  duration?: L;
  modes: ServiceMode[];
  featured?: boolean;
};

export type Pujari = {
  id: string;
  name: L;
  role: L;
  /** Years of seva. Leave undefined if not known. */
  years?: number;
  specialities: L[];
  languages: L;
  bio: L;
  photo: Img;
};

export type GalleryItem = {
  id: string;
  category: string;
  image: Img;
  caption: L;
};

export type Festival = {
  id: string;
  name: L;
  /** ISO date "YYYY-MM-DD". */
  date: string;
  endDate?: string;
  description: L;
};

export type Announcement = {
  id: string;
  text: L;
  href?: string;
  /** ISO date after which the notice hides automatically. */
  until?: string;
};

export type Faq = { q: L; a: L };

export type TempleConfig = {
  /** Shows a "sample content" notice across the site. Set false once real content is in. */
  sample: boolean;
  /** Design for this temple. Demo mode can override it. */
  theme: ThemeId;
  /** Used when the browser language is neither Hindi nor English. */
  fallbackLang: Lang;

  name: L;
  shortName: L;
  /** One sentence under the name in the hero. */
  tagline: L;
  seo: { siteUrl: string; description: L; ogImage: Img };

  deity: {
    name: L;
    /** Short form of address used in headings, e.g. "Thakur ji". */
    epithet: L;
    intro: L;
    story: L[];
    attributes: { term: L; detail: L }[];
    image: Img;
  };

  mandir: {
    intro: L;
    history: { year: string; text: L }[];
    architecture: L;
    trust: L;
    image: Img;
    /** Panoramic 21:9 view: About page banner, and the hero in the Modern minimal theme. */
    wideImage: Img;
  };

  schedule: {
    seasons: Season[];
    note: L;
  };

  live: {
    /** YouTube channel ID (starts with "UC"). Embeds the channel's current live stream. */
    youtubeChannelId: string;
    note: L;
    /** Shown behind the play button (and in place of the stream until a channel is set). */
    poster: Img;
  };
  videos: { youtubeId: string; title: L }[];

  serviceCategories: { id: string; name: L; intro: L }[];
  services: Service[];
  servicesNote: L;

  pujaris: Pujari[];

  galleryCategories: { id: string; name: L }[];
  gallery: GalleryItem[];

  festivals: Festival[];
  announcements: Announcement[];

  donation: {
    intro: L;
    /** UPI VPA, e.g. "trustname@sbi". Empty shows a placeholder instead of a QR. */
    upiId: string;
    payeeName: string;
    bank: { accountName: string; accountNumber: string; ifsc: string; bankName: string; branch: string } | null;
    causes: { name: L; text: L }[];
    taxNote: L;
  };

  contact: {
    address: L;
    /** Numbers with country code, digits only, e.g. "919876543210". Empty hides the link. */
    phones: { label: L; number: string }[];
    whatsapp: string;
    emails: { label: L; email: string }[];
    officeHours: L;
    /** Google Maps search text or "lat,lng". Empty shows a placeholder. */
    mapQuery: string;
    social: { youtube?: string; facebook?: string; instagram?: string; x?: string };
  };

  visit: {
    howToReach: { mode: L; text: L }[];
    guidelines: L[];
  };

  faqs: Faq[];
};
