import { getTranslations, setRequestLocale } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { BlogCard } from "@/components/blog/BlogCard";
import { Reveal } from "@/components/animations/Reveal";
import { getBlogPosts } from "@/lib/blog";
import { blogSchema, organizationSchema } from "@/lib/seo/schema";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return generatePageMetadata(locale, "metadata.blog", "/blog");
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const tn = await getTranslations("nav");
  const posts = await getBlogPosts(locale);

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(locale),
          blogSchema(
            locale,
            posts.map((p) => ({ title: p.title, slug: p.slug })),
          ),
        ]}
      />
      <PageHeader label={t("label")} title={t("title")} subtitle={t("subtitle")} />
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: tn("home"), href: "/", path: "" },
              { label: tn("blog"), path: "/blog" },
            ]}
          />
          {posts.length === 0 ? (
            <Reveal>
              <p className="text-muted">{t("empty")}</p>
            </Reveal>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard
                  key={post.slug}
                  post={post}
                  readLabel={t("readMore")}
                  minLabel={t("minRead")}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
