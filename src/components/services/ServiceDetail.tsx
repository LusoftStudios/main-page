import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animations/Reveal";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import type { Service } from "@/lib/site-config";

type ServiceDetailProps = {
  service: Service;
  variant?: "hub" | "page";
};

export function ServiceDetail({ service, variant = "hub" }: ServiceDetailProps) {
  const locale = useLocale();
  const t = useTranslations("services");
  const ti = useTranslations("services.items");
  const id = service.id;
  const isPage = variant === "page";
  const TitleTag = isPage ? "h1" : "h2";

  return (
    <Reveal>
      <article
        id={isPage ? undefined : id}
        className="glow-border scroll-mt-24 rounded-2xl bg-card p-8"
      >
        <ServiceIcon icon={service.icon} />
        <TitleTag className="font-display mt-4 text-2xl font-bold md:text-3xl">
          {ti(`${id}.title`)}
        </TitleTag>
        <p className="mt-3 text-muted leading-relaxed">{ti(`${id}.description`)}</p>
        <p className="mt-4 text-sm leading-relaxed text-muted/90">
          {ti(`${id}.details`)}
        </p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-accent">
              {ti("labels.stack")}
            </dt>
            <dd className="mt-1 text-sm text-muted">{ti(`${id}.stack`)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-accent">
              {ti("labels.forWhom")}
            </dt>
            <dd className="mt-1 text-sm text-muted">{ti(`${id}.forWhom`)}</dd>
          </div>
        </dl>
        {isPage && (
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary px-6 py-3 text-sm">
              {t("contactLink")}
            </Link>
            <a
              href={`/${locale}/services#process`}
              className="btn-secondary px-6 py-3 text-sm"
            >
              {t("processLink")}
            </a>
          </div>
        )}
      </article>
    </Reveal>
  );
}
