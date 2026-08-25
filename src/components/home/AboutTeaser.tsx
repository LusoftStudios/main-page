import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/animations/Section";
import { ScrollReveal } from "@/components/animations/ScrollMotion";

export function AboutTeaser() {
  const t = useTranslations("homePreview");
  const ta = useTranslations("about");

  return (
    <Section variant="alt">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <p className="eyebrow">{ta("label")}</p>
            <h2 className="font-display mt-4 text-3xl font-bold md:text-4xl">
              {t("aboutTitle")}
            </h2>
            <p className="mt-4 leading-relaxed text-muted">{t("aboutText")}</p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-dark"
            >
              {t("aboutLink")}
              <span aria-hidden="true">→</span>
            </Link>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.12}>
            <div className="enterprise-card relative overflow-hidden p-8">
              <blockquote className="relative text-lg leading-relaxed text-muted">
                &ldquo;{ta("story")}&rdquo;
              </blockquote>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </Section>
  );
}
