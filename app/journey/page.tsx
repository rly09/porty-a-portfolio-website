"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Footer } from "@/components/Footer";
import { slugify } from "@/lib/utils";
import { PageHeader } from "@/components/PageHeader";

interface TimelineItem {
  year: string;
  title: string;
  company: string;
  /** Short name that links from the Skills page use. */
  shortName?: string;
  summary: string;
}

const timeline: TimelineItem[] = [
  {
    year: "Apr 2026 - Present",
    title: "Research Intern",
    company: "Samsung R&D Institute India",
    shortName: "Samsung R&D",
    summary: "Android apps with Kotlin and Jetpack Compose, plus computer vision, BLE and IoT integration.",
  },
  {
    year: "Dec 2025 - Apr 2026",
    title: "Project Intern",
    company: "Trucxo Logistics",
    shortName: "Trucxo",
    summary: "Built a cross-platform Flutter and Firebase app with live data and localization, 30% more stable.",
  },
  {
    year: "Oct 2025 - Jan 2026",
    title: "Flutter Developer Intern",
    company: "Spazorlabs",
    summary: "Shipped Flutter and Supabase apps, with real-time auth and 35% faster backend integration.",
  },
  {
    year: "2024 - 2028",
    title: "B.Tech Computer Science",
    company: "SRM Institute of Science and Technology, Chennai",
    summary: "Algorithms, full-stack development, mobile apps and AI.",
  },
];

export default function JourneyPage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 60%", "end 60%"] });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <div className="px-6 py-10 md:px-12 md:py-16 max-w-4xl mx-auto">
      <PageHeader title="Journey" accent="rose">
          Where I&apos;ve worked and studied.
        </PageHeader>

      <div ref={timelineRef} className="relative ml-2 border-l border-black/10 dark:border-white/10">
        {/* Fills the timeline as you read down it. */}
        <motion.div
          aria-hidden
          style={{ scaleY: lineProgress }}
          className="absolute top-2 bottom-0 -left-px w-px origin-top bg-accent-rose"
        />
        {timeline.map((item) => (
          <motion.div
            key={item.year}
            id={slugify(item.shortName ?? item.company)}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="target-flash relative mb-12 scroll-mt-6 rounded-r-2xl pl-8 [--flash-color:var(--accent-rose)] last:mb-0 md:scroll-mt-28 md:pl-10"
          >
            <div className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-accent-rose ring-4 ring-background" />
            <p className="font-mono text-xs tracking-wider text-rose-700 uppercase dark:text-accent-rose">{item.year}</p>
            <h2 className="mt-2 font-display text-2xl text-mono-950 dark:text-mono-50">{item.title}</h2>
            <p className="mt-0.5 text-mono-500">{item.company}</p>
            <p className="mt-3 max-w-xl leading-relaxed text-mono-600 dark:text-mono-400">{item.summary}</p>
          </motion.div>
        ))}
      </div>
      <Footer />
    </div>
  );
}
