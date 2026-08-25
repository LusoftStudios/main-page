import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GlowCard, Reveal } from "@/components/animations/Reveal";
import type { PortfolioProject } from "@/lib/portfolio";

type PortfolioCardProps = {
  project: PortfolioProject;
  featured?: boolean;
};

function ProjectPreviewMockup({ slug }: { slug: string }) {
  const t = useTranslations("portfolio");
  const title = t(`items.${slug}.title`);
  const client = slug === "influent" ? "Influent" : "LuSoft Studios";

  return (
    <div className="flex h-full min-h-[240px] flex-col rounded-xl border border-border-strong bg-card p-4 shadow-sm md:min-h-[280px] md:p-5">
      <div className="mb-4 flex items-center gap-2 border-b border-card-border pb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-wood-subtle" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-wood-subtle" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-wood-subtle" aria-hidden="true" />
        <span className="ml-2 truncate text-[10px] text-muted">
          {slug === "influent" ? "influentlat.com" : "lusoftstudios.com"}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center rounded-lg bg-surface px-5 py-6 md:px-6 md:py-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          {client}
        </p>
        <p className="font-display mt-2 text-xl font-bold leading-snug text-foreground md:text-2xl">
          {title.split("—")[0]?.trim() ?? title}
        </p>
        <div className="mt-4 h-1 w-16 rounded-full bg-accent/80" aria-hidden="true" />
        <div className="mt-4 space-y-2">
          <div className="h-2 w-full max-w-[200px] rounded bg-wood-subtle" aria-hidden="true" />
          <div className="h-2 w-full max-w-[160px] rounded bg-wood-subtle" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function FeaturedPortfolioCard({
  project,
}: {
  project: PortfolioProject;
}) {
  const t = useTranslations("portfolio");
  const isExternal = Boolean(project.url);

  const content = (
    <GlowCard className="overflow-hidden p-0">
      <div className="grid lg:grid-cols-2">
        <div className="border-b border-card-border bg-accent-subtle/40 p-6 md:p-8 lg:border-b-0 lg:border-r">
          <span className="eyebrow">{t("featured")}</span>
          <div className="mt-4">
            <ProjectPreviewMockup slug={project.slug} />
          </div>
        </div>

        <div className="flex flex-col p-6 md:p-8">
          <p className="text-xs font-medium uppercase tracking-wider text-accent">
            {project.client} · {project.industry}
          </p>
          <h3 className="font-display mt-2 text-xl font-semibold leading-snug md:text-2xl">
            {t(`items.${project.slug}.title`)}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted md:text-base">
            {t(`items.${project.slug}.summary`)}
          </p>
          <ul className="mt-5 space-y-2">
            {(t.raw(`items.${project.slug}.highlights`) as string[]).map(
              (highlight) => (
                <li
                  key={highlight}
                  className="flex gap-2 text-sm text-muted before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-wood"
                >
                  {highlight}
                </li>
              ),
            )}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-accent-subtle px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-dark"
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="mt-6 text-sm font-medium text-accent">
            {isExternal ? t("viewLive") : t("viewProject")} →
          </p>
        </div>
      </div>
    </GlowCard>
  );

  if (isExternal) {
    return (
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
      >
        {content}
      </a>
    );
  }

  return (
    <Link href="/portfolio" className="group block">
      {content}
    </Link>
  );
}

export function PortfolioCard({ project, featured }: PortfolioCardProps) {
  const t = useTranslations("portfolio");
  const isExternal = Boolean(project.url);

  if (featured) {
    return (
      <Reveal className="group">
        <FeaturedPortfolioCard project={project} />
      </Reveal>
    );
  }

  const card = (
    <GlowCard className="flex h-full flex-col overflow-hidden p-0">
      <div className="border-b border-card-border bg-accent-subtle/30 p-4">
        <ProjectPreviewMockup slug={project.slug} />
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
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-accent-subtle px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-dark"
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
