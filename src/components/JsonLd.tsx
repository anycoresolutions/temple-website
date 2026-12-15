import type { Lang, TempleConfig } from "@/content/types";
import { tr } from "@/lib/i18n";
import { seasonFor } from "@/lib/schedule";

/** schema.org HinduTemple, so search engines can show the address and hours. */
export function JsonLd({ temple, lang }: { temple: TempleConfig; lang: Lang }) {
  const season = seasonFor(temple.schedule, new Date().getMonth() + 1);
  const data = {
    "@context": "https://schema.org",
    "@type": "HinduTemple",
    name: tr(temple.name, lang),
    description: tr(temple.seo.description, lang),
    url: temple.seo.siteUrl,
    address: tr(temple.contact.address, lang),
    telephone: temple.contact.phones.find((p) => p.number)?.number ? `+${temple.contact.phones.find((p) => p.number)!.number}` : undefined,
    email: temple.contact.emails[0]?.email,
    openingHoursSpecification: season.sessions.map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: s.open,
      closes: s.close,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
