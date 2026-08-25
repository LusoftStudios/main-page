import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  readingTime: number;
};

export type BlogPost = BlogPostMeta & {
  content: string;
};

function getSlugDirs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
}

function parseMarkdownFile(filePath: string, slug: string): BlogPost | null {
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title as string,
    description: data.description as string,
    date: data.date as string,
    author: data.author as string,
    tags: (data.tags as string[]) ?? [],
    readingTime: (data.readingTime as number) ?? 5,
    content,
  };
}

async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark()
    .use(remarkGfm)
    .use(remarkHtml)
    .process(markdown);
  return result.toString();
}

export function getAllBlogSlugs(): string[] {
  return getSlugDirs();
}

export async function getBlogPosts(locale: string): Promise<BlogPostMeta[]> {
  const slugs = getSlugDirs();
  const posts: BlogPostMeta[] = [];

  for (const slug of slugs) {
    const filePath = path.join(BLOG_DIR, slug, `${locale}.md`);
    const post = parseMarkdownFile(filePath, slug);
    if (post) {
      posts.push({
        slug: post.slug,
        title: post.title,
        description: post.description,
        date: post.date,
        author: post.author,
        tags: post.tags,
        readingTime: post.readingTime,
      });
    }
  }

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export async function getBlogPost(
  slug: string,
  locale: string,
): Promise<BlogPost | null> {
  const filePath = path.join(BLOG_DIR, slug, `${locale}.md`);
  const post = parseMarkdownFile(filePath, slug);
  if (!post) return null;

  const html = await markdownToHtml(post.content);
  return { ...post, content: html };
}

export function getBlogPostMarkdownRaw(
  slug: string,
  locale: string,
): string | null {
  const filePath = path.join(BLOG_DIR, slug, `${locale}.md`);
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf-8");
}

export function getBlogAlternates(slug: string): string[] {
  const dir = path.join(BLOG_DIR, slug);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(".md", ""));
}
