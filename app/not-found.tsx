import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-10 md:px-12 md:py-16">
      <main>
        <h1 className="mb-4 font-display text-5xl tracking-tight text-mono-950 md:text-7xl dark:text-mono-50">
          Page not found
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-mono-600 md:text-xl dark:text-mono-400">
          This page doesn&apos;t exist, or it has moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-mono-300 px-5 text-sm font-medium text-mono-950 transition-colors hover:bg-mono-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue dark:border-mono-700 dark:text-mono-50 dark:hover:bg-mono-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
