"use client";

import { useLocale } from "next-intl";
import { useParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LangToggle({ className }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  const switchLocale = (nextLocale: string) => {
    router.replace(
      { pathname, params } as Parameters<typeof router.replace>[0],
      { locale: nextLocale },
    );
  };

  return (
    <div
      className={cn(
        "flex items-center rounded-lg border border-card-border bg-surface p-1 text-xs font-medium",
        className,
      )}
      role="group"
      aria-label="Language"
    >
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => switchLocale(loc)}
          className={cn(
            "rounded-md px-3 py-1.5 uppercase tracking-wider transition-all duration-200",
            locale === loc
              ? "bg-accent text-white"
              : "text-muted hover:text-accent",
          )}
          aria-pressed={locale === loc}
        >
          {loc}
        </button>
      ))}
    </div>
  );
}
