import type { Lang, TempleConfig } from "@/content/types";
import { t, tr } from "@/lib/i18n";
import { waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";

/** Floating WhatsApp button, shown only once the temple's number is set. */
export function WhatsAppFab({ temple, lang }: { temple: TempleConfig; lang: Lang }) {
  const href = waLink(temple.contact.whatsapp, lang === "hi" ? `${tr(temple.name, lang)}: नमस्ते, मुझे जानकारी चाहिए।` : `${tr(temple.name, lang)}: Namaste, I have a question.`);
  if (!href) return null;
  return (
    <a className="wa-fab" href={href} target="_blank" rel="noopener noreferrer" aria-label={t("chatWhatsapp", lang)}>
      <Icon name="chat" size={26} />
    </a>
  );
}
