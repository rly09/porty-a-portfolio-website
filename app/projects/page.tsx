import type { Metadata } from "next";
import { ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { cn, slugify } from "@/lib/utils";
import { PageHeader } from "@/components/PageHeader";

const featuredProjects = [
  {
    title: "Bolo AI",
    subtitle: "Voice assistant for Android",
    summary: "Speak naturally and Gemini turns it into an action on your phone, from calls and alarms to WhatsApp messages and music.",
    highlights: [
      "65% less time on routine phone tasks",
      "75% more accurate than keyword-based voice triggers",
      "40% faster from voice to action",
    ],
    tags: ["Flutter", "Gemini API", "Supabase", "Riverpod", "Hive"],
    image: "/assets/boloai.png",
    repo: "https://github.com/rly09/hey_bolo",
  },
  {
    title: "CaseLens",
    subtitle: "Legal intelligence platform",
    summary: "Describe a case in plain language and find similar court judgments from 1950 to 2024, with insights on how they were decided.",
    highlights: [
      "60% less time on manual legal research",
      "70% more relevant results than keyword search",
      "50% faster case assessment",
    ],
    tags: ["Flutter", "FastAPI", "NLP", "Vector Search"],
    image: "/assets/caselens-cover.jpg",
    repo: "https://github.com/rly09/caselens",
  },
  {
    title: "CodeLoom Explorer",
    subtitle: "VS Code extension",
    summary: "Turns a codebase into an interactive dependency graph, parsed locally so your code never leaves your machine.",
    highlights: [
      "Shows every file a change could affect",
      "Finds circular dependencies and dead code",
      "Dashboard for repository health",
    ],
    tags: ["VS Code API", "Tree-sitter", "React Flow"],
    image: "/assets/codeloom-cover.jpg",
    repo: "https://github.com/rly09/codeloom",
    download: "https://marketplace.visualstudio.com/items?itemName=rly09.codeloom-rly09",
  },
  {
    title: "SyncMind",
    subtitle: "Chrome extension",
    summary: "Moves your conversation from one AI assistant to the next, so you never have to explain your project twice.",
    highlights: [
      "Works with Claude, ChatGPT, Gemini and Perplexity",
      "Keeps goals, decisions, code and pending tasks",
      "Can run without an API key",
    ],
    tags: ["Chrome MV3", "Plasmo", "React", "TypeScript"],
    image: "/assets/syncmind.png",
    repo: "https://github.com/rly09/syncmind",
  },
];

const moreProjects = [
  {
    title: "Chanakya",
    description: "Legal intelligence platform that analyzes past cases and statutes to predict outcomes.",
    tags: ["Flutter", "FastAPI", "FAISS"],
    image: "/assets/Chanakya.png",
    repo: "https://github.com/rly09/chanakya-baburaodevs",
  },
  {
    title: "Career Verse",
    description: "Suggests personalized career paths from quiz answers and strengths.",
    tags: ["Flutter", "Supabase"],
    image: "/assets/careerverse.png",
    repo: "https://github.com/rly09/careerverse",
  },
  {
    title: "ROT",
    description: "Tracks your daily screen time and roasts you for it.",
    tags: ["Flutter", "Riverpod"],
    image: "/assets/rot.png",
    repo: "https://github.com/rly09/phoneshame",
  },
  {
    title: "Chennai House Prices",
    description: "Machine learning model that predicts house prices in Chennai.",
    tags: ["Flutter", "Python", "Scikit-learn"],
    image: "/assets/chennaihouseprice.png",
    repo: "https://github.com/rly09/Chennai-house-price-prediction",
  },
  {
    title: "Car Rental Luxury",
    description: "Book and manage luxury car rentals from one app.",
    tags: ["Flutter", "Riverpod"],
    image: "/assets/carrentalluxary.png",
    repo: "https://github.com/rly09/car-rental-luxury",
  },
  {
    title: "Chalchitra",
    description: "Movie browsing and discovery app for mobile, web and desktop.",
    tags: ["Flutter", "Cosine Similarity"],
    image: "/assets/chalchitra.jpg",
    repo: "https://github.com/rly09/Chalchitra",
  },
  {
    title: "Mil",
    description: "Minimal social media app with sign-in, posts and a live database.",
    tags: ["Flutter", "BLoC", "Firebase"],
    image: "/assets/mil.png",
    repo: "https://github.com/rly09/Mil",
  },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-amber";
// Makes the whole card clickable while keeping a single link for screen readers.
const stretchedLink = "after:absolute after:inset-0 focus-visible:outline-none";
const cardFocus =
  "has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-4 has-[h3_a:focus-visible]:outline-accent-amber";

const arrowStyle =
  "h-5 w-5 shrink-0 text-mono-500 transition duration-300 ease-settle group-hover:text-accent-amber motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5";

/** Brings out the figure a highlight opens with, such as "65%". */
function Highlight({ text }: { text: string }) {
  const figure = text.match(/^\d+%/)?.[0];
  if (!figure) return text;
  return (
    <>
      <strong className="font-semibold tabular-nums text-amber-700 dark:text-accent-amber">{figure}</strong>
      {text.slice(figure.length)}
    </>
  );
}

function FeaturedProject({ project, priority }: { project: (typeof featuredProjects)[number]; priority: boolean }) {
  return (
    <article
      id={slugify(project.title)}
      className={`group target-flash relative flex scroll-mt-6 flex-col rounded-3xl [--flash-color:var(--accent-amber)] md:scroll-mt-24 ${cardFocus}`}
    >
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-mono-100 ring-1 ring-mono-200 transition duration-500 ease-settle group-hover:ring-accent-amber/50 dark:bg-mono-900 dark:ring-mono-800 dark:group-hover:ring-accent-amber/40">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          preload={priority}
          sizes="(min-width: 1152px) 520px, (min-width: 768px) 50vw, 100vw"
          className={cn("object-cover transition-transform duration-700 ease-settle motion-safe:group-hover:scale-[1.03]")}
        />
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl text-mono-950 dark:text-mono-50">
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className={stretchedLink}>
            {project.title}
          </a>
        </h3>
        <span className="shrink-0 text-sm text-mono-500">{project.subtitle}</span>
      </div>
      <p className="mt-2 leading-relaxed text-mono-600 dark:text-mono-400">{project.summary}</p>
      <p className="mt-3 text-sm text-mono-700 dark:text-mono-300">
        <Highlight text={project.highlights[0]} />
      </p>
      {project.download && (
        <a
          href={project.download}
          target="_blank"
          rel="noopener noreferrer"
          className={`relative z-10 mt-2 inline-flex h-11 w-fit items-center gap-2 text-sm font-medium text-mono-950 underline decoration-mono-400 underline-offset-4 transition-colors hover:decoration-accent-amber dark:text-mono-50 dark:decoration-mono-600 dark:hover:decoration-accent-amber ${focusRing}`}
        >
          <Download className="h-4 w-4" aria-hidden />
          Get the extension
        </a>
      )}
    </article>
  );
}

function ProjectRow({ project }: { project: (typeof moreProjects)[number] }) {
  return (
    <li
      id={slugify(project.title)}
      className={`group target-flash relative flex scroll-mt-6 items-baseline gap-4 border-t border-mono-200 py-5 [--flash-color:var(--accent-amber)] md:scroll-mt-24 dark:border-mono-800 ${cardFocus}`}
    >
      <div className="min-w-0 flex-1 sm:flex sm:items-baseline sm:gap-6">
        <h3 className="shrink-0 font-display text-lg text-mono-950 transition-colors group-hover:text-amber-700 sm:w-48 dark:text-mono-50 dark:group-hover:text-accent-amber">
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className={stretchedLink}>
            {project.title}
          </a>
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-mono-600 sm:mt-0 sm:text-base dark:text-mono-400">
          {project.description}
        </p>
      </div>
      <ArrowUpRight className={cn(arrowStyle, "self-center")} aria-hidden />
    </li>
  );
}

export const metadata: Metadata = {
  title: "Projects",
  description: "Bolo AI, CaseLens, CodeLoom Explorer, SyncMind and more apps and extensions by Roshan Lal Yogi.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 md:px-12 md:py-16">
      <main>
        <PageHeader title="Projects" accent="amber">
          Four projects I&apos;d show you first, then everything else.
        </PageHeader>

        <section aria-labelledby="featured-heading">
          <h2 id="featured-heading" className="sr-only">Featured projects</h2>
          <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <FeaturedProject key={project.title} project={project} priority={index < 2} />
            ))}
          </div>
        </section>

        <section className="mt-24 md:mt-32">
          <h2 className="mb-4 font-display text-2xl text-mono-950 dark:text-mono-50">More projects</h2>
          <ul className="border-b border-mono-200 dark:border-mono-800">
            {moreProjects.map((project) => (
              <ProjectRow key={project.title} project={project} />
            ))}
          </ul>
          <a
            href="https://github.com/rly09"
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-mono-300 px-5 text-sm font-medium text-mono-950 transition-colors hover:bg-mono-100 dark:border-mono-700 dark:text-mono-50 dark:hover:bg-mono-800 ${focusRing}`}
          >
            See all my code on GitHub
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
