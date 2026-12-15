/** Enquiry shape and validation, shared by the form (client) and the API route (server). */
import type { Lang, TempleConfig } from "@/content/types";
import type { UiKey } from "./i18n";
import { formatDate } from "./format";

export type EnquiryInput = {
  name: string;
  phone: string;
  email: string;
  service: string; // service id, or "other"
  date: string; // YYYY-MM-DD or ""
  slot: "any" | "morning" | "afternoon" | "evening";
  mode: "temple" | "home" | "online";
  city: string;
  people: string;
  message: string;
  lang: Lang;
  // anti-spam
  website: string; // honeypot, must stay empty
  startedAt: number; // ms timestamp when the form was rendered
};

/** The slice of temple content the enquiry helpers need (small enough to pass to the client). */
export type EnquiryContext = Pick<TempleConfig, "services" | "shortName">;

export type FieldErrors = Partial<Record<keyof EnquiryInput, UiKey>>;

export const EMPTY_ENQUIRY: Omit<EnquiryInput, "lang" | "startedAt"> = {
  name: "",
  phone: "",
  email: "",
  service: "other",
  date: "",
  slot: "any",
  mode: "temple",
  city: "",
  people: "",
  message: "",
  website: "",
};

const SLOTS = ["any", "morning", "afternoon", "evening"] as const;
const MODES = ["temple", "home", "online"] as const;

/** Indian mobile: optional +91 / 0 prefix, then 10 digits starting 6 to 9. */
export function normalisePhone(raw: string): string | null {
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

export function todayIso(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

export function validateEnquiry(v: EnquiryInput, serviceIds: string[]): FieldErrors {
  const e: FieldErrors = {};
  const name = v.name.trim();
  if (!name) e.name = "errRequired";
  else if (name.length < 2 || name.length > 80) e.name = "errName";
  if (!v.phone.trim()) e.phone = "errRequired";
  else if (!normalisePhone(v.phone)) e.phone = "errPhone";
  if (v.email.trim() && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()) || v.email.length > 120)) e.email = "errEmail";
  if (v.date && (!/^\d{4}-\d{2}-\d{2}$/.test(v.date) || v.date < todayIso())) e.date = "errDate";
  if (v.mode === "home" && !v.city.trim()) e.city = "errCity";
  if (v.message.length > 1000) e.message = "errMessage";
  if (v.service !== "other" && !serviceIds.includes(v.service)) e.service = "errRequired";
  return e;
}

/** Coerces untrusted JSON into an EnquiryInput (server side). */
export function coerceEnquiry(raw: unknown): EnquiryInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const s = (k: string, max = 200) => (typeof r[k] === "string" ? (r[k] as string).slice(0, max) : "");
  const slot = s("slot") as EnquiryInput["slot"];
  const mode = s("mode") as EnquiryInput["mode"];
  return {
    name: s("name", 100),
    phone: s("phone", 20),
    email: s("email", 120),
    service: s("service", 60) || "other",
    date: s("date", 10),
    slot: SLOTS.includes(slot) ? slot : "any",
    mode: MODES.includes(mode) ? mode : "temple",
    city: s("city", 200),
    people: s("people", 6).replace(/\D/g, ""),
    message: s("message", 1200),
    lang: r.lang === "en" ? "en" : "hi",
    website: s("website", 200),
    startedAt: typeof r.startedAt === "number" ? r.startedAt : 0,
  };
}

const LABELS = {
  name: { hi: "नाम", en: "Name" },
  phone: { hi: "मोबाइल", en: "Mobile" },
  email: { hi: "ईमेल", en: "Email" },
  service: { hi: "सेवा", en: "Service" },
  date: { hi: "तिथि", en: "Date" },
  slot: { hi: "समय", en: "Time" },
  mode: { hi: "कहाँ", en: "Where" },
  city: { hi: "पता", en: "Address" },
  people: { hi: "लोग", en: "People" },
  message: { hi: "संदेश", en: "Message" },
} as const;

const SLOT_TEXT = {
  any: { hi: "कोई भी", en: "Any time" },
  morning: { hi: "सुबह", en: "Morning" },
  afternoon: { hi: "दोपहर", en: "Afternoon" },
  evening: { hi: "शाम", en: "Evening" },
} as const;

const MODE_TEXT = {
  temple: { hi: "मंदिर में", en: "At the temple" },
  home: { hi: "घर पर", en: "At home" },
  online: { hi: "ऑनलाइन", en: "Online" },
} as const;

/** Label/value rows for the email and the WhatsApp message. Empty values are left out. */
export function enquiryRows(v: EnquiryInput, temple: EnquiryContext, lang: Lang): [string, string][] {
  const svc = temple.services.find((s) => s.id === v.service);
  const rows: [keyof typeof LABELS, string][] = [
    ["name", v.name.trim()],
    ["phone", normalisePhone(v.phone) ? `+91 ${normalisePhone(v.phone)}` : v.phone],
    ["email", v.email.trim()],
    ["service", svc ? svc.name[lang] : lang === "hi" ? "अन्य / सामान्य पूछताछ" : "Other / general enquiry"],
    ["date", v.date ? formatDate(v.date, lang) : ""],
    ["slot", SLOT_TEXT[v.slot][lang]],
    ["mode", MODE_TEXT[v.mode][lang]],
    ["city", v.mode === "home" ? v.city.trim() : ""],
    ["people", v.people],
    ["message", v.message.trim()],
  ];
  return rows.filter(([, val]) => val).map(([k, val]) => [LABELS[k][lang], val]);
}

export function whatsappText(v: EnquiryInput, temple: EnquiryContext, lang: Lang, ref?: string): string {
  const head = lang === "hi" ? `${temple.shortName.hi}: बुकिंग अनुरोध` : `${temple.shortName.en}: booking request`;
  const lines = enquiryRows(v, temple, lang).map(([k, val]) => `${k}: ${val}`);
  if (ref) lines.unshift(`${lang === "hi" ? "संदर्भ" : "Ref"}: ${ref}`);
  return [head, "", ...lines].join("\n");
}
