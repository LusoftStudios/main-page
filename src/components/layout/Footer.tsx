import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CompanyLogo } from "@/components/logo/CompanyLogo";
import { siteConfig, services } from "@/lib/site-config";
import { LANDING_IDS, LANDING_ROUTE_BY_ID } from "@/lib/landings";

const footerLinks = [
  { href: "/", key: "home" },
  { href: "/portfolio", key: "portfolio" },
  { href: "/blog", key: "blog" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
  { href: "/privacy", key: "privacy" },
] as const;

export function Footer() {
  const t = useTranslations("nav");
  const tf = useTranslations("footer");
  const ts = useTranslations("services.items");
  const tl = useTranslations("landings");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/10 bg-surface-dark text-background">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-24 md:px-6 md:py-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
          <div className="max-w-xs shrink-0 space-y-4">
            <CompanyLogo size="md" variant="light" />
            <p className="text-sm text-muted-light">{tf("tagline")}</p>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:flex-wrap sm:gap-x-10 lg:gap-x-12">
            <div className="shrink-0">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-light">
                {tf("navHeading")}
              </h3>
              <ul className="space-y-2">
                {footerLinks.map(({ href, key }) => (
                  <li key={key}>
                    <Link
                      href={href}
                      className="text-sm text-muted-light transition-colors hover:text-white"
                    >
                      {t(key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-light">
                {tf("servicesHeading")}
              </h3>
              <ul className="space-y-2">
                {services.map((service) => (
                  <li key={service.id}>
                  <Link
                    href={{
                      pathname: "/services/[slug]",
                      params: { slug: service.id },
                    }}
                    className="text-sm text-muted-light transition-colors hover:text-white"
                  >
                      {ts(`${service.id}.title`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-light">
                {tf("guidesHeading")}
              </h3>
              <ul className="space-y-2">
                {LANDING_IDS.map((landingId) => (
                  <li key={landingId}>
                    <Link
                      href={LANDING_ROUTE_BY_ID[landingId]}
                      className="text-sm text-muted-light transition-colors hover:text-white"
                    >
                      {tl(`${landingId}.footerLabel`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-light">
                {tf("contactHeading")}
              </h3>
              <ul className="space-y-2 text-sm text-muted-light">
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
