"use client";

import { useState } from "react";
import { t } from "@/lib/i18n";
import { Icon } from "./Icon";
import { useLang } from "./LangProvider";

export function CopyButton({ value }: { value: string }) {
  const lang = useLang();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-secondary btn-small"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {}
      }}
    >
      <Icon name="copy" size={16} />
      <span aria-live="polite">{done ? t("copied", lang) : t("copy", lang)}</span>
    </button>
  );
}
