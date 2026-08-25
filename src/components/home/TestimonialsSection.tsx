import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/animations/Section";
import { ScrollReveal } from "@/components/animations/ScrollMotion";
import { testimonials } from "@/lib/testimonials";

function AuthorAvatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-accent/20 bg-accent-subtle font-display text-lg font-bold text-accent-dark"
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

export function TestimonialsSection() {
  const t = useTranslations("testimonials");
  const th = useTranslations("homePreview");
  const testimonial = testimonials[0];

  if (!testimonial) return null;

  const { id } = testimonial;
  const author = t(`items.${id}.author`);
  const role = t(`items.${id}.role`);
  const company = t(`items.${id}.company`);

  return (
    <Section variant="default">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t("spotlight")}</p>
          <h2 className="font-display mt-4 text-3xl font-bold md:text-4xl">
            {th("testimonialsTitle")}
          </h2>
          <p className="mt-3 text-muted">{th("testimonialsSubtitle")}</p>
        </ScrollReveal>

        <ScrollReveal className="mx-auto mt-12 max-w-3xl" delay={0.1}>
          <div className="enterprise-card border-l-4 border-l-wood p-8 md:p-10">
            <blockquote className="text-center md:text-left">
              <p className="text-lg leading-relaxed text-foreground md:text-xl">
                &ldquo;{t(`items.${id}.quote`)}&rdquo;
              </p>
            </blockquote>

            <footer className="mt-8 flex flex-col items-center gap-5 border-t border-card-border pt-8 sm:flex-row sm:justify-between">
              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <AuthorAvatar name={author} />
                <div className="text-center sm:text-left">
                  <p className="font-display text-base font-semibold">{author}</p>
                  <p className="mt-1 text-sm text-muted">
                    {role} · {company}
                  </p>
                </div>
              </div>

              <Link
                href="/portfolio"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-dark"
              >
                {t("viewProject")}
                <span aria-hidden="true">→</span>
              </Link>
            </footer>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
