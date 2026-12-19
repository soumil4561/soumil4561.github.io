import fsp from "fs/promises";
import path from "path";

import matter from "gray-matter";

const POSTS_PATH = path.join(process.cwd(), "content/blog");

export type FrontmatterType = {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  published: boolean;
  readingTime: string;
  banner: string;
  cover?: string;
};

export type Post = {
  slug: string;
  frontmatter: FrontmatterType;
  content: string;
  sourceDir: string;
};

export async function getPostFromFile(fullPath: string): Promise<Post> {
  const file = await fsp.readFile(fullPath, "utf-8");
  const { data, content } = matter(file);
  const { slug } = data;

  if (
    typeof slug !== "string" ||
    !/^[\p{L}\p{N}_-][\p{L}\p{N}_.-]*$/u.test(slug)
  ) {
    throw new Error(`Missing or invalid frontmatter slug in ${fullPath}`);
  }

  data.published = data.published === true;

  return {
    slug,
    frontmatter: data as FrontmatterType,
    content,
    sourceDir: path.dirname(fullPath),
  };
}

async function getPostsBySlug() {
  const entries = await fsp.readdir(POSTS_PATH, { withFileTypes: true });
  const posts = await Promise.all(
    entries
      .filter((entry) => entry.isDirectory())
      .map((entry) =>
        getPostFromFile(path.join(POSTS_PATH, entry.name, "index.mdx")),
      ),
  );
  const bySlug = new Map<string, Post>();

  for (const post of posts) {
    const existing = bySlug.get(post.slug);

    if (existing) {
      throw new Error(
        `Duplicate blog slug "${post.slug}" in ${existing.sourceDir} and ${post.sourceDir}`,
      );
    }

    bySlug.set(post.slug, post);
  }

  return bySlug;
}

export async function getAllPosts(): Promise<Post[]> {
  const posts = await getPostsBySlug();

  return Array.from(posts.values());
}

export async function getPostBySlug(slug: string) {
  const posts = await getPostsBySlug();

  return posts.get(slug) ?? posts.get(slug.replace(/\.mdx$/, ""));
}

export function isPublished(post: Post): boolean {
  return post.frontmatter.published === true;
}
