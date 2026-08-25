"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export function StickyContactCta() {
  const t = useTranslations("stickyCta");
  const pathname = usePathname();
  const [scrolledPast, setScrolledPast] = useState(false);

  const isContactPage = pathname === "/contact";
  const visible = !isContactPage && scrolledPast;

  useEffect(() => {
    if (isContactPage) return;

    const onScroll = () => {
      setScrolledPast(window.scrollY > window.innerHeight * 0.6);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isContactPage]);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-card-border bg-surface/95 p-4 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
        <p className="text-sm font-medium">{t("label")}</p>
        <Link
          href="/contact"
          className="shrink-0 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white"
        >
          {t("button")}
        </Link>
      </div>
    </div>
  );
}
