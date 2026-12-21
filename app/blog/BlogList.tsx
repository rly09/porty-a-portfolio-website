import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TOPICS, type TopicId } from "@/lib/topics";
import { cn } from "@/lib/utils";

export interface PostSummary {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  topics: TopicId[];
}

const POSTS_PER_PAGE = 10;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-emerald";
const pageLink = cn(
  "inline-flex h-11 items-center gap-2 rounded-full border border-mono-300 px-5 text-sm font-medium text-mono-950 transition-colors hover:bg-mono-100 dark:border-mono-700 dark:text-mono-50 dark:hover:bg-mono-800",
  focusRing
);

function blogHref(topic: TopicId | null, page = 1) {
  const params = new URLSearchParams();
  if (topic) params.set("topic", topic);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/blog?${query}` : "/blog";
}

interface BlogListProps {
  posts: PostSummary[];
  topic: TopicId | null;
  /** Clamped to the available pages, so any number is safe. */
  page: number;
}

export function BlogList({ posts, topic, page }: BlogListProps) {
  const filters = [
    { id: null, label: "All", count: posts.length },
    ...TOPICS.map(({ id, label }) => ({
      id,
      label,
      count: posts.filter((post) => post.topics.includes(id)).length,
    })),
  ];
  const matching = topic ? posts.filter((post) => post.topics.includes(topic)) : posts;
  const pageCount = Math.max(1, Math.ceil(matching.length / POSTS_PER_PAGE));
  const current = Math.min(Math.max(1, Math.floor(page) || 1), pageCount);
  const visible = matching.slice((current - 1) * POSTS_PER_PAGE, current * POSTS_PER_PAGE);

  return (
    <>
      <nav aria-label="Filter by topic" className="mb-6">
        <ul className="-ml-3.5 flex flex-wrap gap-1">
          {filters.map(({ id, label, count }) => (
            <li key={label}>
              <Link
                href={blogHref(id)}
                scroll={false}
                aria-current={id === topic ? "true" : undefined}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-sm transition-colors",
                  focusRing,
                  id === topic
                    ? "border-mono-950 bg-mono-950 text-mono-50 dark:border-mono-50 dark:bg-mono-50 dark:text-mono-950"
                    : "border-transparent text-mono-600 hover:border-mono-300 hover:text-mono-950 dark:text-mono-400 dark:hover:border-mono-700 dark:hover:text-mono-50"
                )}
              >
                {label}
                <span className="text-xs tabular-nums opacity-60">{count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="border-b border-mono-200 dark:border-mono-800">
        {visible.map((post) => (
          <li key={post.slug} className="border-t border-mono-200 dark:border-mono-800">
            <Link href={`/blog/${post.slug}`} className={cn("group block py-6", focusRing)}>
              <p className="font-mono text-xs text-mono-500">
                {post.date} · {post.readTime}
              </p>
              <h2 className="mt-2 font-display text-xl leading-snug text-mono-950 transition-colors group-hover:text-emerald-700 md:text-2xl dark:text-mono-50 dark:group-hover:text-accent-emerald">
                {post.title}
              </h2>
              <p className="mt-2 line-clamp-1 text-mono-600 dark:text-mono-400">{post.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>

      {pageCount > 1 && (
        <nav aria-label="Blog pages" className="mt-8 grid grid-cols-3 items-center">
          {current > 1 && (
            <Link href={blogHref(topic, current - 1)} className={cn(pageLink, "col-start-1 justify-self-start")}>
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Newer
            </Link>
          )}
          <p className="col-start-2 text-center text-sm tabular-nums text-mono-600 dark:text-mono-400">
            Page {current} of {pageCount}
          </p>
          {current < pageCount && (
            <Link href={blogHref(topic, current + 1)} className={cn(pageLink, "col-start-3 justify-self-end")}>
              Older
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
