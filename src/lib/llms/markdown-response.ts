import { blogHtmlUrl, llmsTxtUrl } from "@/lib/llms/paths";

export function markdownResponse(
  body: string,
  htmlUrl: string,
): Response {
  const linkHeader = [
    `<${htmlUrl}>; rel="alternate"; type="text/html"`,
    `<${llmsTxtUrl()}>; rel="describedby"`,
  ].join(", ");

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: linkHeader,
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

export function blogMarkdownResponse(
  body: string,
  locale: string,
  slug: string,
): Response {
  return markdownResponse(body, blogHtmlUrl(locale, slug));
}
