import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { generatePostMetadata } from "@/lib/seo/post-metadata";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/animations/Reveal";
import {
  getAllBlogSlugs,
  getBlogPost,
  getBlogPosts,
  getBlogAlternates,
} from "@/lib/blog";
import { articleSchema, organizationSchema } from "@/lib/seo/schema";
import { routing } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return routing.locales.flatMap((locale) =>
    slugs
      .filter((slug) => getBlogAlternates(slug).includes(locale))
      .map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const post = await getBlogPost(slug, locale);
  if (!post) return {};

  return generatePostMetadata({
    locale,
    slug,
    title: post.title,
    description: post.description,
    date: post.date,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = await getBlogPost(slug, locale);
  if (!post) notFound();

  const tn = await getTranslations("nav");
  const tb = await getTranslations("blog");
  const allPosts = await getBlogPosts(locale);
  const related = allPosts.filter((p) => p.slug !== slug).slice(0, 2);

  const formattedDate = new Date(post.date).toLocaleDateString(
    locale === "es" ? "es-ES" : "en-US",
    { year: "numeric", month: "long", day: "numeric" },
  );

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(locale),
          articleSchema({
            locale,
            slug,
            title: post.title,
            description: post.description,
            date: post.date,
            author: post.author,
          }),
        ]}
      />
      <article className="pt-32 pb-24">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: tn("home"), href: "/", path: "" },
              { label: tn("blog"), href: "/blog", path: "/blog" },
              { label: post.title, path: `/blog/${slug}` },
            ]}
          />

          <Reveal>
            <header>
              <time dateTime={post.date} className="text-sm text-muted">
                {formattedDate}
              </time>
              <h1 className="font-display mt-3 text-3xl font-bold leading-tight md:text-4xl">
                {post.title}
              </h1>
              <p className="mt-4 text-lg text-muted">{post.description}</p>
              <p className="mt-4 text-sm text-muted">
                {tb("by")} {post.author} · {post.readingTime} {tb("minRead")}
              </p>
            </header>
          </Reveal>

          <Reveal className="mt-10">
            <div
              className="blog-content prose-invert"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </Reveal>

          {related.length > 0 && (
            <Reveal className="mt-16 border-t border-card-border pt-10">
              <h2 className="font-display text-xl font-semibold">
                {tb("related")}
              </h2>
              <ul className="mt-4 space-y-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/blog/${r.slug}`}
                      className="text-accent transition-colors hover:text-foreground"
                    >
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal className="mt-10">
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-shadow hover:shadow-[0_0_24px_var(--accent-glow)]"
            >
              {tb("cta")}
            </Link>
          </Reveal>
        </div>
      </article>
    </>
  );
}
