import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";

type LinkHref = ComponentProps<typeof Link>["href"];

type BreadcrumbItem = {
  label: string;
  href?: string;
  path: string;
};

type BreadcrumbsProps = {
  locale: string;
  items: BreadcrumbItem[];
};

export function Breadcrumbs({ locale, items }: BreadcrumbsProps) {
  const schemaItems = items.map((item) => ({
    name: item.label,
    path: item.path,
  }));

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, schemaItems)} />
      <nav aria-label="Breadcrumb" className="mb-6 pt-8 md:pt-10">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li key={item.path} className="flex items-center gap-2">
                {index > 0 && (
                  <span aria-hidden="true" className="text-card-border">
                    /
                  </span>
                )}
                {isLast || !item.href ? (
                  <span className="text-foreground" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href as LinkHref}
                    className="transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
