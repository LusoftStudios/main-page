import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animations/Reveal";

export function AboutTeaser() {
  const t = useTranslations("homePreview");
  const ta = useTranslations("about");

  return (
    <section className="border-y border-card-border bg-surface py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal direction="left">
            <p className="text-sm font-medium uppercase tracking-wider text-accent">
              {ta("label")}
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">
              {t("aboutTitle")}
            </h2>
            <p className="mt-4 text-muted leading-relaxed">{t("aboutText")}</p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-foreground"
            >
              {t("aboutLink")}
              <span aria-hidden="true">→</span>
            </Link>
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <div className="glow-border relative overflow-hidden rounded-2xl bg-card p-8">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
              <blockquote className="relative text-lg italic leading-relaxed text-muted">
                &ldquo;{ta("story")}&rdquo;
              </blockquote>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
