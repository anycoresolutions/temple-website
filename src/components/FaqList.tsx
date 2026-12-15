import type { Faq, Lang } from "@/content/types";
import { tr } from "@/lib/i18n";

/** Native disclosure widgets: keyboard and screen-reader friendly, and they work without JS. */
export function FaqList({ faqs, lang }: { faqs: Faq[]; lang: Lang }) {
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <details key={i} name="faq">
          <summary>{tr(f.q, lang)}</summary>
          <p>{tr(f.a, lang)}</p>
        </details>
      ))}
    </div>
  );
}
