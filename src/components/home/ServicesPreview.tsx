import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/animations/Section";
import {
  ScrollReveal,
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/animations/ScrollMotion";
import { ServiceCard } from "@/components/services/ServiceCard";
import { services } from "@/lib/site-config";

export function ServicesPreview() {
  const t = useTranslations("homePreview");
  const ts = useTranslations("services");

  return (
    <Section variant="alt">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal>
          <p className="eyebrow">{ts("label")}</p>
          <h2 className="font-display mt-4 text-3xl font-bold md:text-4xl">
            {t("servicesTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">{t("servicesSubtitle")}</p>
        </ScrollReveal>

        <ScrollStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {services.map((service) => (
            <ScrollStaggerItem key={service.id}>
              <ServiceCard service={service} />
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>

        <ScrollReveal className="mt-10 text-center" delay={0.1}>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-dark"
          >
            {ts("learnMore")}
            <span aria-hidden="true">→</span>
          </Link>
        </ScrollReveal>
      </div>
    </Section>
  );
}
