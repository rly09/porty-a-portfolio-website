"use client";

import { useSearchParams } from "next/navigation";
import { TOPICS } from "@/lib/topics";
import { BlogList, type PostSummary } from "./BlogList";

/** Reads the topic and page from the URL, so filtered views can be shared and Back works. */
export function BlogClient({ posts }: { posts: PostSummary[] }) {
  const params = useSearchParams();
  const topic = TOPICS.find(({ id }) => id === params.get("topic"))?.id ?? null;

  return <BlogList posts={posts} topic={topic} page={Number(params.get("page"))} />;
}
