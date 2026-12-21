import fs from "fs";
import path from "path";
import { slugify } from "./utils";

export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "blockquote"; text: string; author?: string };

export interface Post {
  id: number;
  /** URL segment under /blog, derived from the title. */
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  content: ContentBlock[];
}

const postsDirectory = path.join(process.cwd(), "data", "posts");

export function getReadTime(content: ContentBlock[]): string {
  const words = content.reduce((total, block) => total + block.text.split(/\s+/).length, 0);
  return `${Math.ceil(words / 200)} min read`;
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const posts: Post[] = fileNames
    .filter((fileName) => fileName.endsWith(".json"))
    .map((fileName) => {
      const filePath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(filePath, "utf8");
      const post = JSON.parse(fileContents) as Omit<Post, "slug">;
      return { ...post, slug: slugify(post.title) };
    });

  return posts.sort((a, b) => {
    const timeA = new Date(a.date).getTime();
    const timeB = new Date(b.date).getTime();
    if (isNaN(timeA) || isNaN(timeB) || timeA === timeB) {
      return b.id - a.id;
    }
    return timeB - timeA;
  });
}
