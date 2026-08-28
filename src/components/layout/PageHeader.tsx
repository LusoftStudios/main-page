import { ScrollReveal } from "@/components/animations/ScrollMotion";

type PageHeaderProps = {
  label: string;
  title: string;
  subtitle?: string;
};

export function PageHeader({ label, title, subtitle }: PageHeaderProps) {
  return (
    <section className="border-b border-card-border bg-card pt-8 pb-14 md:pt-10 md:pb-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal>
          <p className="eyebrow">{label}</p>
          <h1 className="font-display mt-4 text-4xl font-bold md:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-lg text-muted">{subtitle}</p>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
