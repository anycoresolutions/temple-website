"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { t } from "@/lib/i18n";
import { Icon } from "./Icon";
import { useLang } from "./LangProvider";
import { NavLinks, type NavItem } from "./NavLinks";

/** Under 68rem the nav moves into a modal drawer (native <dialog>: focus trap and Esc for free). */
export function MobileNav({ items, donateLabel }: { items: NavItem[]; donateLabel: string }) {
  const lang = useLang();
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  useEffect(() => ref.current?.close(), [pathname]);
  return (
    <>
      <button type="button" className="icon-btn menu-btn" aria-label={t("menu", lang)} onClick={() => ref.current?.showModal()}>
        <Icon name="menu" />
      </button>
      <dialog ref={ref} className="drawer" aria-label={t("menu", lang)} onClick={(e) => e.target === ref.current && ref.current?.close()}>
        <div className="drawer-inner">
          <button type="button" className="icon-btn drawer-close" aria-label={t("closeMenu", lang)} onClick={() => ref.current?.close()}>
            <Icon name="close" />
          </button>
          <nav aria-label={t("menu", lang)}>
            <NavLinks items={items} className="drawer-links" />
          </nav>
          <Link href="/donate" className="btn btn-primary">
            {donateLabel}
          </Link>
        </div>
      </dialog>
    </>
  );
}
