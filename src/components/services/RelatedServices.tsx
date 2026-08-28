import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GlowCard } from "@/components/animations/Reveal";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { services, type ServiceId } from "@/lib/site-config";

export function RelatedServices({ currentId }: { currentId: ServiceId }) {
  const t = useTranslations("services");
  const ti = useTranslations("services.items");
  const related = services.filter((service) => service.id !== currentId);

  return (
    <section className="border-t border-card-border bg-surface py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="font-display text-2xl font-bold">{t("relatedTitle")}</h2>
        <p className="mt-2 max-w-2xl text-muted">{t("relatedSubtitle")}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((service) => (
            <Link
              key={service.id}
              href={{ pathname: "/services/[slug]", params: { slug: service.id } }}
              className="group block h-full"
            >
              <GlowCard className="h-full">
                <ServiceIcon icon={service.icon} />
                <h3 className="font-display mt-4 text-base font-semibold transition-colors group-hover:text-accent">
                  {ti(`${service.id}.title`)}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                  {ti(`${service.id}.description`)}
                </p>
              </GlowCard>
            </Link>
          ))}
        </div>
        <div className="mt-8">
            <Link href="/services" className="text-sm font-medium text-accent transition-colors hover:text-accent-dark">
            {t("learnMore")} →
          </Link>
        </div>
      </div>
    </section>
  );
}
