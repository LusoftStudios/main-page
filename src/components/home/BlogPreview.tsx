import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getBlogPosts } from "@/lib/blog";
import { BlogCard } from "@/components/blog/BlogCard";
import { Reveal } from "@/components/animations/Reveal";

type BlogPreviewProps = {
  locale: string;
};

export async function BlogPreview({ locale }: BlogPreviewProps) {
  const posts = (await getBlogPosts(locale)).slice(0, 3);
  const t = await getTranslations("homePreview");
  const tb = await getTranslations("blog");

  if (posts.length === 0) return null;

  return (
    <section className="border-t border-card-border py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-wider text-accent">
            {tb("label")}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">
            {t("blogTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">{t("blogSubtitle")}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <BlogCard
              key={post.slug}
              post={post}
              readLabel={tb("readMore")}
              minLabel={tb("minRead")}
            />
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-foreground"
          >
            {t("viewAll")}
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
