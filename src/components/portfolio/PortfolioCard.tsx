import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GlowCard, Reveal } from "@/components/animations/Reveal";
import type { PortfolioProject } from "@/lib/portfolio";

type PortfolioCardProps = {
  project: PortfolioProject;
  featured?: boolean;
};

export function PortfolioCard({ project, featured }: PortfolioCardProps) {
  const t = useTranslations("portfolio");
  const isExternal = Boolean(project.url);

  const card = (
    <GlowCard className="flex h-full flex-col overflow-hidden p-0">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <div
          role="img"
          aria-label={t(`items.${project.slug}.title`)}
          className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${project.thumbnail})` }}
        />
        {featured && (
          <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
            {t("featured")}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-accent">
          {project.client} · {project.industry}
        </p>
        <h3 className="font-display mt-2 text-lg font-semibold leading-snug">
          {t(`items.${project.slug}.title`)}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {t(`items.${project.slug}.summary`)}
        </p>
        <ul className="mt-4 space-y-1.5">
          {(
            t.raw(`items.${project.slug}.highlights`) as string[]
          ).map((highlight) => (
            <li
              key={highlight}
              className="flex gap-2 text-xs text-muted before:mt-1.5 before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-accent"
            >
              {highlight}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-accent"
            >
              {tech}
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs font-medium text-accent">
          {isExternal ? t("viewLive") : t("viewProject")} →
        </p>
      </div>
    </GlowCard>
  );

  return (
    <Reveal className="group h-full">
      {isExternal ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block h-full"
        >
          {card}
        </a>
      ) : (
        <Link href="/portfolio" className="block h-full">
          {card}
        </Link>
      )}
    </Reveal>
  );
}
