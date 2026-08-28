import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GlowCard } from "@/components/animations/Reveal";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import type { Service } from "@/lib/site-config";

export function ServiceCard({ service }: { service: Service }) {
  const t = useTranslations("services.items");

  return (
    <Link
      href={{ pathname: "/services/[slug]", params: { slug: service.id } }}
      className="group block h-full"
    >
      <GlowCard className="h-full">
        <ServiceIcon icon={service.icon} />
        <h3 className="font-display mt-4 text-lg font-semibold transition-colors group-hover:text-accent">
          {t(`${service.id}.title`)}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {t(`${service.id}.description`)}
        </p>
      </GlowCard>
    </Link>
  );
}
