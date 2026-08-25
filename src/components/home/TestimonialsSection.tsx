import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GlowCard, Reveal } from "@/components/animations/Reveal";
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
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-display text-lg font-bold text-accent"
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
    <section className="border-t border-card-border bg-surface/40 py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-accent">
            {t("spotlight")}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">
            {th("testimonialsTitle")}
          </h2>
          <p className="mt-3 text-muted">{th("testimonialsSubtitle")}</p>
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-4xl" delay={0.1}>
          <GlowCard className="relative overflow-hidden px-6 py-10 md:px-12 md:py-14">
            <span
              className="pointer-events-none absolute -left-1 top-2 font-display text-[8rem] leading-none text-accent/10 select-none md:left-4 md:text-[10rem]"
              aria-hidden="true"
            >
              &ldquo;
            </span>

            <blockquote className="relative text-center md:text-left">
              <p className="text-lg leading-relaxed text-foreground md:text-xl md:leading-relaxed">
                {t(`items.${id}.quote`)}
              </p>
            </blockquote>

            <footer className="relative mt-10 flex flex-col items-center gap-5 border-t border-card-border pt-8 sm:flex-row sm:justify-between">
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
                className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-foreground"
              >
                {t("viewProject")}
                <span aria-hidden="true">→</span>
              </Link>
            </footer>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
