"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Link, usePathname } from "@/i18n/navigation";
import { CompanyLogo } from "@/components/logo/CompanyLogo";
import { LangToggle } from "@/components/layout/LangToggle";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", key: "home" },
  { href: "/services", key: "services" },
  { href: "/portfolio", key: "portfolio" },
  { href: "/blog", key: "blog" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="glass mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 md:px-6">
        <Link href="/" className="group" onClick={() => setOpen(false)}>
          <CompanyLogo size="sm" />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map(({ href, key }) => (
            <Link
              key={key}
              href={href}
              className={cn(
                "relative text-sm transition-colors hover:text-foreground",
                isActive(href) ? "text-foreground" : "text-muted",
              )}
            >
              {t(key)}
              {isActive(href) && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute -bottom-1.5 left-0 right-0 h-px bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <LangToggle />
          <Link
            href="/contact"
            className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-shadow hover:shadow-[0_0_24px_var(--accent-glow)]"
          >
            {t("cta")}
          </Link>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-card-border md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <span className="relative block h-3.5 w-4">
            <span
              className={cn(
                "absolute left-0 h-0.5 w-4 bg-foreground transition-all duration-200",
                open ? "top-[6px] rotate-45" : "top-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-[6px] h-0.5 w-4 bg-foreground transition-all duration-200",
                open ? "opacity-0" : "opacity-100",
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-0.5 w-4 bg-foreground transition-all duration-200",
                open ? "top-[6px] -rotate-45" : "top-[12px]",
              )}
            />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass mx-4 mt-2 rounded-2xl p-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map(({ href, key }) => (
                <Link
                  key={key}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm",
                    isActive(href)
                      ? "bg-accent/10 text-foreground"
                      : "text-muted",
                  )}
                >
                  {t(key)}
                </Link>
              ))}
              <div className="mt-2 flex items-center justify-between border-t border-card-border pt-4">
                <LangToggle />
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white"
                >
                  {t("cta")}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
