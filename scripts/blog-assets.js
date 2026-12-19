import fs from "node:fs/promises";
import path from "node:path";

import { getAllPosts, isPublished } from "../lib/blog/posts.ts";

// Next copies public/ in full, including images from earlier builds.
export async function getPublishedPosts() {
  const posts = await getAllPosts();
  const published = posts.filter(isPublished);
  const slugs = new Set(published.map((post) => post.slug));
  const output = "public/blog";

  await fs.mkdir(output, { recursive: true });
  for (const entry of await fs.readdir(output, { withFileTypes: true })) {
    if (entry.isDirectory() && !slugs.has(entry.name)) {
      await fs.rm(path.join(output, entry.name), { recursive: true });
    }
  }

  return { published, total: posts.length };
}

if (import.meta.main) {
  const destination = process.argv[2];
  const { published } = await getPublishedPosts();

  await fs.mkdir(destination, { recursive: true });
  for (const { slug, sourceDir } of published) {
    await fs.cp(sourceDir, path.join(destination, slug), {
      recursive: true,
      filter: (source) => !source.endsWith(".mdx"),
    });
  }
}
