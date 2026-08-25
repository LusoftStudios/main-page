import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { buildPageMarkdown } from "@/lib/llms/page-markdown";
import { markdownResponse } from "@/lib/llms/markdown-response";
import { pageHtmlUrl } from "@/lib/llms/paths";

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "es")) {
    notFound();
  }

  const body = await buildPageMarkdown(locale, "home");
  if (!body) notFound();

  return markdownResponse(body, pageHtmlUrl(locale, ""));
}
