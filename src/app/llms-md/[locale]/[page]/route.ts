import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { buildPageMarkdown } from "@/lib/llms/page-markdown";
import { markdownResponse } from "@/lib/llms/markdown-response";
import { pageHtmlUrl, STATIC_PAGE_SEGMENTS } from "@/lib/llms/paths";

type Props = {
  params: Promise<{ locale: string; page: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    STATIC_PAGE_SEGMENTS.map((page) => ({ locale, page })),
  );
}

export async function GET(_request: Request, { params }: Props) {
  const { locale, page } = await params;

  if (!routing.locales.includes(locale as "en" | "es")) {
    notFound();
  }

  if (!STATIC_PAGE_SEGMENTS.includes(page as (typeof STATIC_PAGE_SEGMENTS)[number])) {
    notFound();
  }

  const body = await buildPageMarkdown(
    locale,
    page as (typeof STATIC_PAGE_SEGMENTS)[number],
  );
  if (!body) notFound();

  return markdownResponse(body, pageHtmlUrl(locale, page));
}
