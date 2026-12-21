import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { getAllPosts, getReadTime } from "@/lib/posts";
import { getTopics } from "@/lib/topics";
import { BlogClient } from "./BlogClient";
import { BlogList } from "./BlogList";
import { PageHeader } from "@/components/PageHeader";

// ISR fallback: re-render at most once per hour so new posts appear
// even if the Vercel Deploy Hook isn't triggered.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on Flutter, AI, developer tools and the craft of building software.",
};

export default function BlogPage() {
  // Only send what the list shows, not every post's full text.
  const posts = getAllPosts().map(({ slug, title, excerpt, date, content }) => ({
    slug,
    title,
    excerpt,
    date,
    readTime: getReadTime(content),
    topics: getTopics(`${title} ${excerpt}`),
  }));

  return (
    <div className="px-6 py-10 md:px-12 md:py-16 max-w-4xl mx-auto">
      <PageHeader title="Blog" accent="emerald">
          Notes on Flutter, AI, developer tools and the craft of building software.
        </PageHeader>

      {/* The fallback puts the first page of posts in the static HTML. */}
      <Suspense fallback={<BlogList posts={posts} topic={null} page={1} />}>
        <BlogClient posts={posts} />
      </Suspense>
      <Footer />
    </div>
  );
}
