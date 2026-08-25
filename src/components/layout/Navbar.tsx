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
    <header className="sticky top-0 z-50 border-b border-card-border bg-card/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 md:px-6">
        <Link href="/" className="group" onClick={() => setOpen(false)}>
          <CompanyLogo size="sm" />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map(({ href, key }) => (
            <Link
              key={key}
              href={href}
              className={cn(
                "relative text-sm font-medium transition-colors hover:text-accent",
                isActive(href) ? "text-accent" : "text-muted",
              )}
            >
              {t(key)}
              {isActive(href) && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <LangToggle />
          <Link href="/contact" className="btn-primary px-4 py-2 text-sm">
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
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-card-border bg-card md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navItems.map(({ href, key }) => (
                <Link
                  key={key}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-medium",
                    isActive(href)
                      ? "bg-accent-subtle text-accent"
                      : "text-muted",
                  )}
                >
                  {t(key)}
                </Link>
              ))}
              <div className="mt-3 flex items-center justify-between border-t border-card-border pt-4">
                <LangToggle />
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="btn-primary px-4 py-2 text-sm"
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
