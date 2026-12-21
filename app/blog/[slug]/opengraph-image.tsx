import { ogSize, renderOgImage } from "@/lib/og-image";
import { getAllPosts, getPostBySlug, getReadTime } from "@/lib/posts";

export const alt = "Blog post by Roshan Lal Yogi";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPostBySlug((await params).slug);
  if (!post) return new Response("Not found", { status: 404 });

  return renderOgImage({
    title: post.title,
    detail: `${post.date}, ${getReadTime(post.content)}`,
  });
}
