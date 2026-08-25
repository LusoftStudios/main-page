import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getBlogPosts } from "@/lib/blog";
import { BlogCard } from "@/components/blog/BlogCard";
import { Section } from "@/components/animations/Section";
import {
  ScrollReveal,
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/animations/ScrollMotion";

type BlogPreviewProps = {
  locale: string;
};

export async function BlogPreview({ locale }: BlogPreviewProps) {
  const posts = (await getBlogPosts(locale)).slice(0, 3);
  const t = await getTranslations("homePreview");
  const tb = await getTranslations("blog");

  if (posts.length === 0) return null;

  return (
    <Section variant="alt">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal>
          <p className="eyebrow">{tb("label")}</p>
          <h2 className="font-display mt-4 text-3xl font-bold md:text-4xl">
            {t("blogTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">{t("blogSubtitle")}</p>
        </ScrollReveal>

        <ScrollStagger className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <ScrollStaggerItem key={post.slug}>
              <BlogCard
                post={post}
                readLabel={tb("readMore")}
                minLabel={tb("minRead")}
              />
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>

        <ScrollReveal className="mt-10 text-center" delay={0.1}>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-dark"
          >
            {t("viewAll")}
            <span aria-hidden="true">→</span>
          </Link>
        </ScrollReveal>
      </div>
    </Section>
  );
}
