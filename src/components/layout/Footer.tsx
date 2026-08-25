import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CompanyLogo } from "@/components/logo/CompanyLogo";
import { siteConfig } from "@/lib/site-config";

const footerLinks = [
  { href: "/", key: "home" },
  { href: "/services", key: "services" },
  { href: "/portfolio", key: "portfolio" },
  { href: "/blog", key: "blog" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
  { href: "/privacy", key: "privacy" },
] as const;

export function Footer() {
  const t = useTranslations("nav");
  const tf = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/10 bg-surface-dark text-[#f0ece6]">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <CompanyLogo size="md" variant="light" />
            <p className="max-w-xs text-sm text-[#a8a29e]">{tf("tagline")}</p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#a8a29e]">
              Navigation
            </h3>
            <ul className="space-y-2">
              {footerLinks.map(({ href, key }) => (
                <li key={key}>
                  <Link
                    href={href}
                    className="text-sm text-[#c9bfb4] transition-colors hover:text-white"
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#a8a29e]">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-[#c9bfb4]">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>{siteConfig.location}</li>
              {siteConfig.social.linkedin && (
                <li>
                  <a
                    href={siteConfig.social.linkedin}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="transition-colors hover:text-white"
                  >
                    LinkedIn
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-muted-light">
          <p>
            © {year} {siteConfig.name}. {tf("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
