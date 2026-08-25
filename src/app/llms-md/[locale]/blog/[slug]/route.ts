import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import {
  getAllBlogSlugs,
  getBlogAlternates,
  getBlogPostMarkdownRaw,
} from "@/lib/blog";
import { blogMarkdownResponse } from "@/lib/llms/markdown-response";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return routing.locales.flatMap((locale) =>
    slugs
      .filter((slug) => getBlogAlternates(slug).includes(locale))
      .map((slug) => ({ locale, slug })),
  );
}

export async function GET(_request: Request, { params }: Props) {
  const { locale, slug } = await params;

  if (!routing.locales.includes(locale as "en" | "es")) {
    notFound();
  }

  const body = getBlogPostMarkdownRaw(slug, locale);
  if (!body) notFound();

  return blogMarkdownResponse(body, locale, slug);
}
