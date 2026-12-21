import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Briefcase } from "lucide-react";
import { cn, slugify } from "@/lib/utils";
import { PageHeader } from "@/components/PageHeader";

interface Skill {
  name: string;
  /** Project titles, matching the headings on the Projects page. */
  projects?: string[];
  /** Projects beyond the ones listed. */
  moreProjects?: number;
  /** Companies on the Journey page. */
  internships?: string[];
}

const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Mobile apps",
    skills: [
      { name: "Flutter", projects: ["Bolo AI", "CaseLens", "Career Verse"], moreProjects: 6, internships: ["Trucxo", "Spazorlabs"] },
      { name: "Kotlin and Jetpack Compose", internships: ["Samsung R&D"] },
      { name: "Riverpod", projects: ["Bolo AI", "ROT", "Car Rental Luxury"] },
      { name: "BLoC", projects: ["Mil"] },
    ],
  },
  {
    title: "AI and machine learning",
    skills: [
      { name: "Gemini API", projects: ["Bolo AI"] },
      { name: "LLM integration", projects: ["Bolo AI", "SyncMind"] },
      { name: "Prompt engineering", projects: ["Bolo AI", "SyncMind"] },
      { name: "NLP and semantic search", projects: ["CaseLens"] },
      { name: "Vector search", projects: ["CaseLens", "Chanakya"] },
      { name: "Computer vision", internships: ["Samsung R&D"] },
      { name: "Python and scikit-learn", projects: ["Chennai House Prices"] },
    ],
  },
  {
    title: "Extensions and web",
    skills: [
      { name: "Chrome extensions", projects: ["SyncMind"] },
      { name: "VS Code extensions", projects: ["CodeLoom Explorer"] },
      { name: "React", projects: ["CodeLoom Explorer", "SyncMind"] },
      { name: "TypeScript", projects: ["SyncMind"] },
    ],
  },
  {
    title: "Backend and data",
    skills: [
      { name: "Supabase", projects: ["Bolo AI", "Career Verse"], internships: ["Spazorlabs"] },
      { name: "Firebase", projects: ["Mil"], internships: ["Trucxo"] },
      { name: "FastAPI", projects: ["CaseLens", "Chanakya"] },
      { name: "REST APIs, BLE and IoT", internships: ["Samsung R&D"] },
    ],
  },
];

const otherSkills = [
  "C++", "Dart", "JavaScript", "HTML", "CSS", "Next.js", "Node.js", "Flask", "MySQL", "MongoDB",
  "Git and GitHub", "Android Studio", "VS Code", "Data structures and algorithms", "System design",
];

const linkStyle =
  "inline-flex h-8 items-center rounded-full border border-mono-200 px-3 text-sm text-mono-700 transition-colors hover:border-accent-blue/60 hover:text-mono-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue dark:border-mono-800 dark:text-mono-300 dark:hover:border-accent-blue/60 dark:hover:text-mono-50";

function SkillRow({ skill }: { skill: Skill }) {
  return (
    <div className="grid gap-x-8 gap-y-3 border-t border-mono-200 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-center dark:border-mono-800">
      <dt className="text-lg font-medium text-mono-950 dark:text-mono-50">{skill.name}</dt>
      <dd>
        <ul className="flex flex-wrap gap-2">
          {skill.projects?.map((title) => (
            <li key={title}>
              <Link href={`/projects#${slugify(title)}`} className={linkStyle}>
                {title}
              </Link>
            </li>
          ))}
          {skill.moreProjects && (
            <li>
              <Link href="/projects" className={linkStyle}>
                {skill.moreProjects} more projects
              </Link>
            </li>
          )}
          {skill.internships?.map((company) => (
            <li key={company}>
              <Link href={`/journey#${slugify(company)}`} className={cn(linkStyle, "gap-1.5")}>
                <Briefcase className="h-3.5 w-3.5 text-accent-blue" aria-hidden />
                {company}
                <span className="sr-only"> internship</span>
              </Link>
            </li>
          ))}
        </ul>
      </dd>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Skills",
  description: "The tools Roshan Lal Yogi works with, and the projects that use them.",
};

export default function SkillsPage() {
  return (
    <div className="px-6 py-10 md:px-12 md:py-16 max-w-4xl mx-auto">
      <main>
        <PageHeader title="Skills" accent="blue">
          What I work with, and where I&apos;ve used it.
        </PageHeader>

        <div className="grid gap-14">
          {skillGroups.map((group) => (
            <section key={group.title}>
              <h2 className="mb-4 font-display text-2xl text-blue-700 dark:text-accent-blue">
                {group.title}
              </h2>
              <dl>
                {group.skills.map((skill) => (
                  <SkillRow key={skill.name} skill={skill} />
                ))}
              </dl>
            </section>
          ))}

          <section>
            <h2 className="mb-4 font-display text-2xl text-blue-700 dark:text-accent-blue">
              Also familiar with
            </h2>
            <p className="border-t border-mono-200 pt-4 text-lg leading-relaxed text-mono-600 dark:border-mono-800 dark:text-mono-400">
              {otherSkills.join(", ")}
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
