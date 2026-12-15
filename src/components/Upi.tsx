import QRCode from "qrcode";
import type { Lang, TempleConfig } from "@/content/types";
import { t } from "@/lib/i18n";
import { CopyButton } from "./CopyButton";

/** UPI QR and pay link, generated on the server from the trust's VPA. No payment gateway. */
export async function Upi({ donation, lang }: { donation: TempleConfig["donation"]; lang: Lang }) {
  if (!donation.upiId) {
    return (
      <div className="frame slot upi-slot" role="img" aria-label={t("upiSlot", lang)}>
        <span className="slot-text">
          <span className="slot-kind">UPI QR</span>
          <span>{t("upiSlot", lang)}</span>
        </span>
      </div>
    );
  }
  const uri = `upi://pay?pa=${encodeURIComponent(donation.upiId)}&pn=${encodeURIComponent(donation.payeeName)}&cu=INR`;
  // Ink and paper come from the theme via currentColor; the QR is drawn black-on-white for scanners.
  const svg = await QRCode.toString(uri, { type: "svg", margin: 1, errorCorrectionLevel: "M" });
  return (
    <div className="upi">
      <div className="qr" role="img" aria-label={`${t("scanQr", lang)}: ${donation.upiId}`} dangerouslySetInnerHTML={{ __html: svg }} />
      <p className="upi-help">{t("scanQr", lang)}</p>
      <div className="upi-id">
        <span>
          {t("upiId", lang)}: <strong>{donation.upiId}</strong>
        </span>
        <CopyButton value={donation.upiId} />
      </div>
      <a href={uri} className="btn btn-primary upi-pay">
        {t("payUpi", lang)}
      </a>
    </div>
  );
}
