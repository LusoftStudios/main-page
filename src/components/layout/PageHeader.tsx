import { Reveal } from "@/components/animations/Reveal";

type PageHeaderProps = {
  label: string;
  title: string;
  subtitle?: string;
};

export function PageHeader({ label, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-wider text-accent">
            {label}
          </p>
          <h1 className="font-display mt-2 text-4xl font-bold md:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-lg text-muted">{subtitle}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
