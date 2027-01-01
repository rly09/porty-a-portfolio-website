import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { getAllPosts, getPostBySlug, getReadTime, type ContentBlock, type Post } from "@/lib/posts";
import { cn } from "@/lib/utils";

// Posts ship with each deploy, so any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { type: "article", title: post.title, description: post.excerpt },
  };
}

/** Quotes credited to the blog's own author are shown as pull quotes, without the name. */
const BLOG_AUTHOR = "Roshan Lal Yogi";

/** Post text marks code with backticks. */
function renderText(text: string) {
  return text.split(/`([^`]+)`/).map((part, idx) =>
    idx % 2 === 1 ? (
      <code key={idx} className="rounded-md bg-mono-200/70 px-1.5 py-0.5 font-mono text-[0.85em] break-words text-mono-900 dark:bg-mono-800 dark:text-mono-100">
        {part}
      </code>
    ) : (
      part
    )
  );
}

function PostLink({ post, direction }: { post: Post; direction: "newer" | "older" }) {
  const isOlder = direction === "older";
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "group flex flex-col gap-2 rounded-2xl border border-mono-200 bg-white p-6 transition-colors hover:border-accent-emerald/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-emerald dark:border-mono-800 dark:bg-mono-900 dark:hover:border-accent-emerald/50",
        isOlder && "sm:col-start-2 sm:items-end sm:text-right"
      )}
    >
      <span className="flex items-center gap-2 text-sm text-mono-600 dark:text-mono-400">
        {!isOlder && <ArrowLeft className="h-4 w-4" aria-hidden />}
        {isOlder ? "Older post" : "Newer post"}
        {isOlder && <ArrowRight className="h-4 w-4" aria-hidden />}
      </span>
      <span className="font-display text-lg leading-snug text-balance text-mono-950 transition-colors group-hover:text-emerald-700 dark:text-mono-50 dark:group-hover:text-accent-emerald">
        {post.title}
      </span>
    </Link>
  );
}

function renderBlock(block: ContentBlock, idx: number) {
  switch (block.type) {
    case "p":
      return <p key={idx}>{renderText(block.text)}</p>;
    case "h3":
      return <h2 key={idx} className="text-2xl font-display text-mono-950 dark:text-mono-50 mt-12 mb-4 md:text-3xl">{renderText(block.text)}</h2>;
    case "blockquote": {
      const credit = block.author === BLOG_AUTHOR ? null : block.author;
      return (
        <blockquote key={idx} className="my-10 border-l-2 border-accent-emerald pl-6 text-xl leading-relaxed text-mono-950 dark:text-mono-50">
          {credit ? <>“{renderText(block.text)}”</> : renderText(block.text)}
          {credit && <footer className="mt-2 text-sm text-mono-600 dark:text-mono-400">{credit}</footer>}
        </blockquote>
      );
    }
    default:
      return null;
  }
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPostBySlug((await params).slug);
  if (!post) notFound();

  // Posts are sorted newest first.
  const posts = getAllPosts();
  const index = posts.findIndex(({ slug }) => slug === post.slug);
  const newer = posts[index - 1];
  const older = posts[index + 1];

  return (
    <div className="px-6 py-10 md:px-12 md:py-16 max-w-4xl mx-auto">
      <Link
        href="/blog"
        className="mb-12 inline-flex items-center gap-2 text-mono-600 dark:text-mono-400 hover:text-mono-950 dark:hover:text-mono-50 transition-colors text-sm"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden />
        Back to blog
      </Link>

      <article>
        <header className="mb-12">
          <p className="mb-4 font-mono text-xs text-muted">
            {post.date} · {getReadTime(post.content)}
          </p>
          <h1 className="mb-6 font-display text-4xl leading-[1.12] tracking-tight break-words text-mono-950 md:mb-8 md:text-5xl lg:text-6xl dark:text-mono-50">
            {post.title}
          </h1>
          <p className="text-xl md:text-2xl text-mono-600 dark:text-mono-400 leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        <div className="max-w-[68ch] space-y-6 text-lg leading-[1.75] text-mono-700 dark:text-mono-300">
          {post.content.map(renderBlock)}
        </div>
      </article>

      <div className="mt-20 border-t border-mono-200 pt-10 dark:border-mono-800">
        <nav aria-label="More posts" className="mb-10 grid gap-4 sm:grid-cols-2">
          {newer && <PostLink post={newer} direction="newer" />}
          {older && <PostLink post={older} direction="older" />}
        </nav>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-mono-600 dark:text-mono-400 hover:text-mono-950 dark:hover:text-mono-50 transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden />
          Back to all posts
        </Link>
      </div>
      <Footer />
    </div>
  );
}
