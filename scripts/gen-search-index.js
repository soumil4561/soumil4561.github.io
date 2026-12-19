import fs from "fs";
import path from "path";

import { getPublishedPosts } from "./blog-assets.js";

// Paths
const OUTPUT_FILE = "public/blog-index.json";
const OUT_PATH = path.join(process.cwd(), OUTPUT_FILE);

export async function buildIndexes() {
  console.log("Starting blog index generation...");
  const startTime = performance.now();

  const { published, total } = await getPublishedPosts();

  const tagCounts = {};
  const yearCounts = {};

  const posts = published
    .map(({ frontmatter: fm }) => {
      // Tag counts
      (fm.tags || []).forEach((tag) => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });

      // Year counts
      const year = new Date(fm.date).getFullYear().toString();
      yearCounts[year] = (yearCounts[year] || 0) + 1;

      return {
        slug: fm.slug,
        title: fm.title,
        date: fm.date,
        tags: fm.tags || [],
        description: fm.description || "",
        cover: fm.cover || fm.banner || ""
      };
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date)); // newest first

  const fullOutput = {
    meta: {
      totalPosts: posts.length,
      generatedAt: new Date().toISOString(),
      tags: tagCounts,
      years: yearCounts
    },
    posts
  };

  // Write file
  fs.writeFileSync(OUT_PATH, JSON.stringify(fullOutput, null, 2));

  const endTime = performance.now();
  const durationMs = (endTime - startTime).toFixed(2);

  const fileSizeKB = (fs.statSync(OUT_PATH).size / 1024).toFixed(2);

  console.log(`
Blog Index Generation Output:
-----------------------------------------
Files scanned:          ${total}
Published posts:        ${published.length}
Skipped (drafts):       ${total - published.length}

Output file:            ${OUTPUT_FILE}
File size:              ${fileSizeKB} KB
Time taken:             ${durationMs} ms
-----------------------------------------
`);
}

await buildIndexes();
