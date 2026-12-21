"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/Avatar";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/journey", label: "Journey" },
  { href: "/blog", label: "Blog" },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    // layoutRoot keeps the sliding underline from reacting to the page's scroll position.
    <motion.header
      data-site-chrome
      layoutRoot
      className={cn(
        "z-50 bg-background in-data-embed:hidden md:sticky md:top-0 md:bg-background/85 md:backdrop-blur-md",
        // The home page flows straight from the bar into the headline.
        pathname !== "/" && "border-b border-mono-200 dark:border-mono-800"
      )}
    >
      {/* Small screens: name and toggle on the first row, links on the second. */}
      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 px-6 md:h-16 md:flex-nowrap lg:px-12">
        <Link
          href="/"
          aria-label="Roshan Lal Yogi, home"
          title="Roshan Lal Yogi"
          className={cn("group mr-auto rounded-full py-3", focusRing)}
        >
          <Avatar />
        </Link>
        {/* On the home page the headline sits in the bar, centred between photo and toggle. */}
        {pathname === "/" && (
          <h1 className="absolute left-1/2 max-w-[calc(100%-136px)] -translate-x-1/2 text-center font-display text-[13px] leading-tight min-[360px]:whitespace-nowrap tracking-tight text-balance text-mono-950 sm:text-lg md:text-xl dark:text-mono-50">
            Hey, I&apos;m Roshan. <span className="text-mono-500">My code works. Mostly.</span>
          </h1>
        )}
        {/* The home page links to every section from inside the device frame. */}
        {pathname !== "/" && (
          <nav aria-label="Main" className="order-last w-full md:order-none md:w-auto">
            <ul className="flex justify-between md:gap-8">
              {links.map(({ href, label }) => {
                const isActive = pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "relative flex h-11 items-center text-base transition-colors md:h-16",
                        focusRing,
                        isActive
                          ? "text-mono-950 dark:text-mono-50"
                          : "text-mono-600 hover:text-mono-950 dark:text-mono-400 dark:hover:text-mono-50"
                      )}
                    >
                      {label}
                      {isActive && (
                        <motion.span
                          layoutId="site-nav-active"
                          className="absolute inset-x-0 -bottom-px h-0.5 bg-mono-950 dark:bg-mono-50"
                          transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
        <ThemeToggle />
      </div>
    </motion.header>
  );
}
