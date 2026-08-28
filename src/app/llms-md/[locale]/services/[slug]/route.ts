import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { buildServiceDetailMarkdown } from "@/lib/llms/page-markdown";
import { markdownResponse } from "@/lib/llms/markdown-response";
import { isServiceId, services, type ServiceId } from "@/lib/site-config";
import { serviceHtmlUrl } from "@/lib/llms/paths";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    services.map((service) => ({ locale, slug: service.id })),
  );
}

export async function GET(_request: Request, { params }: Props) {
  const { locale, slug } = await params;

  if (!routing.locales.includes(locale as "en" | "es")) {
    notFound();
  }

  if (!isServiceId(slug)) {
    notFound();
  }

  const body = await buildServiceDetailMarkdown(locale, slug);
  return markdownResponse(body, serviceHtmlUrl(locale, slug));
}
