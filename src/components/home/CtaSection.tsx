import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animations/Reveal";

export function CtaSection() {
  const t = useTranslations("homePreview");

  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <div className="glow-border relative overflow-hidden rounded-3xl bg-gradient-to-br from-card to-surface p-10 text-center md:p-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--accent-glow),transparent_60%)] opacity-40" />
            <div className="relative">
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                {t("ctaTitle")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted">{t("ctaText")}</p>
              <Link
                href="/contact"
                className="mt-8 inline-flex rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white transition-shadow hover:shadow-[0_0_32px_var(--accent-glow)]"
              >
                {t("ctaButton")}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
