import { cn } from "@/lib/utils";

type SectionVariant = "default" | "alt" | "elevated" | "dark";

type SectionProps = {
  children: React.ReactNode;
  variant?: SectionVariant;
  className?: string;
  id?: string;
  fade?: boolean;
};

const variantClass: Record<SectionVariant, string> = {
  default: "section-default",
  alt: "section-alt",
  elevated: "section-elevated",
  dark: "section-dark",
};

export function Section({
  children,
  variant = "default",
  className,
  id,
  fade = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "section-slice py-24 md:py-28",
        variantClass[variant],
        !fade && "before:hidden",
        className,
      )}
    >
      <div className="section-content">{children}</div>
    </section>
  );
}
