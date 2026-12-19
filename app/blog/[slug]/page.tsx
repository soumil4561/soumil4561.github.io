export const dynamicParams = false;

import { serialize } from "next-mdx-remote-client/serialize";
import { notFound } from "next/navigation";

import MDXRenderer from "@/components/mdx/MDXRenderer";
import { getAllPosts, getPostBySlug, isPublished } from "@/lib/blog/posts";

import { ShowBlogInfo } from "./blog-info";

export async function generateStaticParams() {
  const posts = await getAllPosts();

  const params = posts.filter(isPublished).map(({ slug }) => ({ slug }));

  // Next.js static export requires at least one parameter even with no posts.
  return params.length ? params : [{ slug: ".empty" }];
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === ".empty") notFound();

  const post = await getPostBySlug(slug);

  if (!post || !isPublished(post)) {
    notFound();
  }

  const mdxSource = await serialize({ source: post.content });

  return (
    <section className="section" id={post.slug}>
      <ShowBlogInfo
        banner={post.frontmatter.banner}
        date={post.frontmatter.date}
        description={post.frontmatter.description}
        published={post.frontmatter.published}
        readingTime={post.frontmatter.readingTime}
        slug={post.frontmatter.slug}
        tags={post.frontmatter.tags}
        title={post.frontmatter.title}
      />
      <MDXRenderer mdxSource={mdxSource} />
    </section>
  );
}
