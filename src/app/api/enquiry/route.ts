import { Resend } from "resend";
import { getTemple } from "@/lib/content";
import { coerceEnquiry, enquiryRows, normalisePhone, validateEnquiry } from "@/lib/enquiry";
import { waLink } from "@/lib/whatsapp";

export const runtime = "nodejs";

/**
 * Best-effort rate limit: 5 enquiries per 10 minutes per IP, per server instance.
 * Serverless instances don't share memory, so add Upstash/Vercel KV if spam becomes a problem.
 */
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function makeRef(): string {
  const d = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "2-digit", month: "2-digit", day: "2-digit" })
    .format(new Date())
    .replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ENQ-${d}-${rand}`;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const input = coerceEnquiry(body);
  if (!input) return Response.json({ ok: false, error: "bad_request" }, { status: 400 });

  // Spam traps: a filled honeypot, or a form submitted within 3 seconds of loading.
  // Answer like a success so bots learn nothing, but send nothing.
  if (input.website || (input.startedAt && Date.now() - input.startedAt < 3000)) {
    return Response.json({ ok: true, ref: makeRef(), delivered: false });
  }

  if (rateLimited(ip)) return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const temple = await getTemple();
  const errors = validateEnquiry(input, temple.services.map((s) => s.id));
  if (Object.keys(errors).length) return Response.json({ ok: false, error: "invalid", fields: errors }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL?.split(",").map((s) => s.trim()).filter(Boolean);
  const from = process.env.ENQUIRY_FROM_EMAIL || "onboarding@resend.dev";
  if (!key || !to?.length) {
    console.warn("[enquiry] RESEND_API_KEY or ENQUIRY_TO_EMAIL is not set; nothing was sent.");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const ref = makeRef();
  // The office reads the email in Hindi and English, whatever language the visitor used.
  const rowsHi = enquiryRows(input, temple, "hi");
  const rowsEn = enquiryRows(input, temple, "en");
  const phone = normalisePhone(input.phone);
  const replyOnWa = phone ? waLink(`91${phone}`) : null;
  const service = temple.services.find((s) => s.id === input.service)?.name.en ?? "General enquiry";

  const table = (rows: [string, string][]) =>
    `<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:15px">${rows
      .map(
        ([k, v]) =>
          `<tr><td style="color:#555;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`,
      )
      .join("")}</table>`;

  const html = `
    <p style="font-family:sans-serif">New booking request from the website. Reference <strong>${ref}</strong>.</p>
    ${table(rowsEn)}
    <hr style="border:0;border-top:1px solid #ddd;margin:16px 0">
    ${table(rowsHi)}
    ${replyOnWa ? `<p style="font-family:sans-serif"><a href="${replyOnWa}">Reply on WhatsApp</a></p>` : ""}
    <p style="font-family:sans-serif;color:#777;font-size:13px">Visitor chose ${input.lang === "hi" ? "Hindi" : "English"} on the site.</p>`;

  const text = [`Booking request ${ref}`, "", ...rowsEn.map(([k, v]) => `${k}: ${v}`), "", ...rowsHi.map(([k, v]) => `${k}: ${v}`)].join(
    "\n",
  );

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from,
      to,
      subject: `${service}: ${input.name.trim()} (${ref})`,
      html,
      text,
      ...(input.email.trim() ? { replyTo: input.email.trim() } : {}),
    });
    if (error) {
      console.error("[enquiry] Resend error", error);
      return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("[enquiry] send threw", err);
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return Response.json({ ok: true, ref, delivered: true });
}
