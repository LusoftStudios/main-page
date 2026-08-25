import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CompanyLogo } from "@/components/logo/CompanyLogo";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-32">
      <div className="mx-auto max-w-lg text-center">
        <CompanyLogo size="md" className="mx-auto" />
        <p className="mt-8 font-display text-6xl font-bold text-accent/40">404</p>
        <h1 className="font-display mt-4 text-2xl font-bold md:text-3xl">
          {t("title")}
        </h1>
        <p className="mt-3 text-muted">{t("description")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white"
          >
            {t("home")}
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-card-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent/50"
          >
            {t("services")}
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-card-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent/50"
          >
            {t("contact")}
          </Link>
        </div>
      </div>
    </section>
  );
}
