import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";
import { services } from "@/lib/site-config";

export function ServicesPreview() {
  const t = useTranslations("homePreview");
  const ts = useTranslations("services");

  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-wider text-accent">
            {ts("label")}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">
            {t("servicesTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">{t("servicesSubtitle")}</p>
        </Reveal>

        <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-foreground"
          >
            {ts("learnMore")}
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
