import { Link } from "@/i18n/navigation";
import { GlowCard, Reveal } from "@/components/animations/Reveal";
import type { BlogPostMeta } from "@/lib/blog";

type BlogCardProps = {
  post: BlogPostMeta;
  readLabel: string;
  minLabel: string;
};

export function BlogCard({ post, readLabel, minLabel }: BlogCardProps) {
  const formattedDate = new Date(post.date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Reveal>
      <Link
        href={{ pathname: "/blog/[slug]", params: { slug: post.slug } }}
        className="group block h-full"
      >
        <GlowCard className="flex h-full flex-col">
          <time dateTime={post.date} className="text-xs text-muted">
            {formattedDate}
          </time>
          <h2 className="font-display mt-3 text-lg font-semibold leading-snug transition-colors group-hover:text-accent">
            {post.title}
          </h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
            {post.description}
          </p>
          <div className="mt-4 flex items-center justify-between text-xs text-muted">
            <span>
              {post.readingTime} {minLabel}
            </span>
            <span className="text-accent">{readLabel} →</span>
          </div>
          {post.tags.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {post.tags.slice(0, 3).map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-accent"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </GlowCard>
      </Link>
    </Reveal>
  );
}
