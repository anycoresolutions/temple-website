import { CopyButton } from "@/components/CopyButton";
import { PageHead } from "@/components/PageHead";
import { Upi } from "@/components/Upi";
import { t, tr } from "@/lib/i18n";
import { pageContext, titled } from "@/lib/page";

export const generateMetadata = titled("donateTitle");

export default async function Donate() {
  const { temple, lang, theme } = await pageContext();
  const { donation } = temple;
  return (
    <>
      <PageHead title={t("donateTitle", lang)} lead={tr(donation.intro, lang)} ornament={theme.ornament} />
      <section className="section" aria-label={t("donateTitle", lang)}>
        <div className="container split">
          <div className="pay-panel">
            <h2>{t("payUpi", lang)}</h2>
            <Upi donation={donation} lang={lang} />
          </div>
          <div className="split-text">
            <h2>{t("causesHead", lang)}</h2>
            <dl className="attrs attrs-wide">
              {donation.causes.map((c) => (
                <div key={c.name.en}>
                  <dt>{tr(c.name, lang)}</dt>
                  <dd>{tr(c.text, lang)}</dd>
                </div>
              ))}
            </dl>
            <h2>{t("bankHead", lang)}</h2>
            {donation.bank ? (
              <dl className="bank">
                {(
                  [
                    ["accountName", donation.bank.accountName],
                    ["accountNumber", donation.bank.accountNumber],
                    ["ifsc", donation.bank.ifsc],
                    ["bankName", donation.bank.bankName],
                    ["branch", donation.bank.branch],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt>{t(k, lang)}</dt>
                    <dd>
                      <span>{v}</span>
                      {(k === "accountNumber" || k === "ifsc") && <CopyButton value={v} />}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p>
                <span className="fill">{t("bankSlot", lang)}</span>
              </p>
            )}
            <p className="note">{tr(donation.taxNote, lang)}</p>
          </div>
        </div>
      </section>
    </>
  );
}
