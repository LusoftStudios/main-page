import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GlowCard, Reveal } from "@/components/animations/Reveal";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import type { Service } from "@/lib/site-config";

export function ServiceDetail({ service }: { service: Service }) {
  const t = useTranslations("services.items");
  const id = service.id;

  return (
    <Reveal>
      <article className="glow-border rounded-2xl bg-card p-8">
        <ServiceIcon icon={service.icon} />
        <h2 className="font-display mt-4 text-2xl font-bold">
          {t(`${id}.title`)}
        </h2>
        <p className="mt-3 text-muted leading-relaxed">{t(`${id}.description`)}</p>
        <p className="mt-4 text-sm leading-relaxed text-muted/90">
          {t(`${id}.details`)}
        </p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-accent">
              {t("labels.stack")}
            </dt>
            <dd className="mt-1 text-sm text-muted">{t(`${id}.stack`)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-accent">
              {t("labels.forWhom")}
            </dt>
            <dd className="mt-1 text-sm text-muted">{t(`${id}.forWhom`)}</dd>
          </div>
        </dl>
      </article>
    </Reveal>
  );
}

const processSteps = [
  "discovery",
  "design",
  "development",
  "qa",
  "production",
] as const;

export function ProcessSection() {
  const t = useTranslations("services");

  return (
    <section className="border-t border-card-border bg-surface py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <h2 className="font-display text-2xl font-bold md:text-3xl">
            {t("processTitle")}
          </h2>
          <p className="mt-3 max-w-3xl text-muted">{t("processSubtitle")}</p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
          {processSteps.map((step, index) => (
            <Reveal key={step} delay={index * 0.08}>
              <GlowCard className="flex h-full flex-col">
                <span className="font-display text-3xl font-bold text-accent/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-2 text-lg font-semibold leading-snug">
                  {t(`processSteps.${step}.title`)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {t(`processSteps.${step}.description`)}
                </p>
                <dl className="mt-4 space-y-2 border-t border-card-border pt-4 text-xs">
                  <div>
                    <dt className="font-medium uppercase tracking-wider text-accent">
                      {t("processDurationLabel")}
                    </dt>
                    <dd className="mt-0.5 text-muted">
                      {t(`processSteps.${step}.duration`)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium uppercase tracking-wider text-accent">
                      {t("processInvolvementLabel")}
                    </dt>
                    <dd className="mt-0.5 text-muted">
                      {t(`processSteps.${step}.involvement`)}
                    </dd>
                  </div>
                </dl>
              </GlowCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-foreground"
          >
            {t("contactLink")}
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/blog/client-project-process"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            {t("processBlogLink")}
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            {t("portfolioLink")}
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
