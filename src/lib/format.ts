import type { Lang } from "./i18n";

const locale = (lang: Lang) => (lang === "hi" ? "hi-IN" : "en-IN");

export function formatPrice(amount: number, lang: Lang): string {
  return new Intl.NumberFormat(locale(lang), { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}

/** "05:30" -> "5:30 am" / "सुबह 5:30" */
export function formatTime(hhmm: string, lang: Lang): string {
  const [h, m] = hhmm.split(":").map(Number);
  if (lang === "hi") {
    // Spoken Hindi names the part of the day instead of am/pm.
    const part = h >= 4 && h < 12 ? "सुबह" : h >= 12 && h < 16 ? "दोपहर" : h >= 16 && h < 20 ? "शाम" : "रात";
    return `${part} ${h % 12 || 12}:${String(m).padStart(2, "0")}`;
  }
  const d = new Date(Date.UTC(2000, 0, 1, h, m));
  return new Intl.DateTimeFormat(locale(lang), { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "UTC" }).format(d);
}

export function formatDate(iso: string, lang: Lang, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }): string {
  const [y, mo, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(locale(lang), { ...opts, timeZone: "UTC" }).format(new Date(Date.UTC(y, mo - 1, d)));
}

export function formatPhone(digits: string): string {
  // 91XXXXXXXXXX -> +91 XXXXX XXXXX
  if (digits.length === 12 && digits.startsWith("91")) return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  return `+${digits}`;
}
