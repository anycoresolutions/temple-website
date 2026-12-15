"use client";

import { useEffect, useRef, useState } from "react";
import type { L } from "@/content/types";
import {
  EMPTY_ENQUIRY,
  todayIso,
  validateEnquiry,
  whatsappText,
  type EnquiryContext,
  type EnquiryInput,
  type FieldErrors,
} from "@/lib/enquiry";
import { t, tr, type UiKey } from "@/lib/i18n";
import { waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";
import { useLang } from "./LangProvider";

type Props = {
  ctx: EnquiryContext;
  categories: { id: string; name: L }[];
  whatsapp: string;
  initialService?: string;
  initialMessage?: string;
};

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; ref: string }
  | { kind: "error"; message: UiKey };

const ORDER: (keyof EnquiryInput)[] = ["name", "phone", "email", "service", "date", "city", "message"];

/**
 * Booking request. Posts to /api/enquiry (emailed via Resend), and always offers
 * the same details as a pre-filled WhatsApp message to the temple's number.
 */
export function EnquiryForm({ ctx, categories, whatsapp, initialService, initialMessage }: Props) {
  const lang = useLang();
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [startedAt, setStartedAt] = useState(0);
  const [values, setValues] = useState({
    ...EMPTY_ENQUIRY,
    service: initialService && ctx.services.some((s) => s.id === initialService) ? initialService : "other",
    message: initialMessage ?? "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setStartedAt(Date.now());
    setMinDate(todayIso());
  }, []);

  useEffect(() => {
    if (status.kind === "sent" || status.kind === "error") resultRef.current?.focus();
  }, [status]);

  const input: EnquiryInput = { ...values, lang, startedAt };
  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const wa = (ref?: string) => waLink(whatsapp, whatsappText(input, ctx, lang, ref));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateEnquiry(input, ctx.services.map((s) => s.id));
    setErrors(found);
    const first = ORDER.find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; ref?: string; error?: string; fields?: FieldErrors };
      if (res.ok && data.ok && data.ref) {
        setStatus({ kind: "sent", ref: data.ref });
        return;
      }
      if (data.error === "invalid" && data.fields) {
        setErrors(data.fields);
        setStatus({ kind: "error", message: "errFix" });
        return;
      }
      setStatus({
        kind: "error",
        message: data.error === "not_configured" ? "errNotConfigured" : data.error === "rate_limited" ? "errRateLimited" : "errSendFailed",
      });
    } catch {
      setStatus({ kind: "error", message: "errSendFailed" });
    }
  }

  if (status.kind === "sent") {
    const link = wa(status.ref);
    return (
      <div className="form-result" ref={resultRef} tabIndex={-1} role="status">
        <h3>{t("sentHead", lang)}</h3>
        <p>
          {t("sentBody", lang)} <strong className="ref">{status.ref}</strong>
        </p>
        <div className="form-actions">
          {link && (
            <a className="btn btn-primary" href={link} target="_blank" rel="noopener noreferrer">
              <Icon name="chat" size={18} /> {t("alsoWhatsapp", lang)}
            </a>
          )}
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setValues({ ...EMPTY_ENQUIRY });
              setStartedAt(Date.now());
              setStatus({ kind: "idle" });
            }}
          >
            {t("newRequest", lang)}
          </button>
        </div>
      </div>
    );
  }

  const field = (name: keyof FieldErrors) => ({
    id: `f-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": `f-${name}-msg`,
  });
  const msg = (name: keyof FieldErrors, help?: UiKey) => (
    <p className={`field-msg${errors[name] ? " is-error" : ""}`} id={`f-${name}-msg`}>
      {errors[name] ? t(errors[name]!, lang) : help ? t(help, lang) : ""}
    </p>
  );

  const sending = status.kind === "sending";
  const fallbackLink = status.kind === "error" ? wa() : null;

  return (
    <form ref={formRef} className="enquiry" onSubmit={onSubmit} noValidate aria-describedby="form-status">
      <div className="field">
        <label htmlFor="f-name">{t("fName", lang)}</label>
        <input {...field("name")} type="text" autoComplete="name" required value={values.name} onChange={set("name")} />
        {msg("name")}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="f-phone">{t("fPhone", lang)}</label>
          <input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" required value={values.phone} onChange={set("phone")} />
          {msg("phone", "fPhoneHelp")}
        </div>
        <div className="field">
          <label htmlFor="f-email">{t("fEmail", lang)}</label>
          <input {...field("email")} type="email" inputMode="email" autoComplete="email" value={values.email} onChange={set("email")} />
          {msg("email")}
        </div>
      </div>

      <div className="field">
        <label htmlFor="f-service">{t("fService", lang)}</label>
        <select {...field("service")} value={values.service} onChange={set("service")}>
          <option value="other">{t("fServiceOther", lang)}</option>
          {categories.map((c) => (
            <optgroup key={c.id} label={tr(c.name, lang)}>
              {ctx.services
                .filter((s) => s.category === c.id)
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {tr(s.name, lang)}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        {msg("service")}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="f-date">{t("fDate", lang)}</label>
          <input {...field("date")} type="date" min={minDate || undefined} value={values.date} onChange={set("date")} />
          {msg("date")}
        </div>
        <div className="field">
          <label htmlFor="f-slot">{t("fSlot", lang)}</label>
          <select id="f-slot" name="slot" value={values.slot} onChange={set("slot")}>
            <option value="any">{t("slotAny", lang)}</option>
            <option value="morning">{t("slotMorning", lang)}</option>
            <option value="afternoon">{t("slotAfternoon", lang)}</option>
            <option value="evening">{t("slotEvening", lang)}</option>
          </select>
          <p className="field-msg" />
        </div>
      </div>

      <fieldset className="field">
        <legend>{t("fMode", lang)}</legend>
        <div className="segmented">
          {(["temple", "home", "online"] as const).map((m) => (
            <label key={m}>
              <input type="radio" name="mode" value={m} checked={values.mode === m} onChange={set("mode")} />
              <span>{t(m === "temple" ? "modeTemple" : m === "home" ? "modeHome" : "modeOnline", lang)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {values.mode === "home" && (
        <div className="field">
          <label htmlFor="f-city">{t("fCity", lang)}</label>
          <input {...field("city")} type="text" autoComplete="street-address" value={values.city} onChange={set("city")} />
          {msg("city")}
        </div>
      )}

      <div className="field field-narrow">
        <label htmlFor="f-people">{t("fPeople", lang)}</label>
        <input id="f-people" name="people" type="number" inputMode="numeric" min={1} max={9999} value={values.people} onChange={set("people")} />
        <p className="field-msg" />
      </div>

      <div className="field">
        <label htmlFor="f-message">{t("fMessage", lang)}</label>
        <textarea {...field("message")} rows={4} maxLength={1000} value={values.message} onChange={set("message")} />
        {msg("message", "fMessageHelp")}
      </div>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
      </div>

      <div id="form-status" ref={resultRef} tabIndex={-1} aria-live="polite" className={status.kind === "error" ? "form-error" : undefined}>
        {status.kind === "error" && (
          <>
            <p>{t(status.message, lang)}</p>
            {fallbackLink ? (
              <a className="btn btn-secondary" href={fallbackLink} target="_blank" rel="noopener noreferrer">
                <Icon name="chat" size={18} /> {t("chatWhatsapp", lang)}
              </a>
            ) : (
              <p>{t("waUnavailable", lang)}</p>
            )}
          </>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={sending} aria-busy={sending || undefined}>
          {sending && <span className="spinner keep-motion" aria-hidden="true" />}
          {sending ? t("sending", lang) : t("submit", lang)}
        </button>
        {wa() && status.kind !== "error" && (
          <a className="btn btn-secondary" href={wa()!} target="_blank" rel="noopener noreferrer">
            <Icon name="chat" size={18} /> {t("chatWhatsapp", lang)}
          </a>
        )}
      </div>
    </form>
  );
}
