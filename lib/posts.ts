import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { type Locale } from "./site";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type PostFrontmatter = {
  title: string;
  description: string;
  date: string;
  author?: string;
  slug: string;
  locale?: Locale;
  tags?: string[];
};

export type Post = PostFrontmatter & {
  content: string;
};

function readPostFile(filePath: string): Post | null {
  try {
    const source = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(source);
    const fm = data as Partial<PostFrontmatter>;
    if (!fm.title || !fm.description || !fm.slug || !fm.date) return null;
    return {
      title: fm.title,
      description: fm.description,
      date: fm.date,
      author: fm.author,
      slug: fm.slug,
      locale: (fm.locale as Locale) || "en",
      tags: fm.tags || [],
      content,
    };
  } catch {
    return null;
  }
}

export function getAllPosts(locale?: Locale): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".mdx"));
  const posts = files
    .map((file) => readPostFile(path.join(POSTS_DIR, file)))
    .filter((p): p is Post => !!p)
    .filter((p) => (locale ? p.locale === locale : true))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return posts;
}

export function getPostBySlug(slug: string, locale?: Locale): Post | null {
  const posts = getAllPosts(locale);
  return posts.find((p) => p.slug === slug) || null;
}

export function getAllSlugs(locale?: Locale): { slug: string }[] {
  return getAllPosts(locale).map((p) => ({ slug: p.slug }));
}
