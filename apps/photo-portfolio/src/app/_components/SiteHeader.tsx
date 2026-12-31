"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const isPhotography =
    pathname.startsWith("/photography") || pathname.startsWith("/film");
  const isPoetry = pathname.startsWith("/poetry");

  return (
    <header className="w-full border-b border-neutral-300 dark:border-neutral-700">
      <div className="mx-auto flex max-w-6xl items-baseline justify-between px-5 py-4 md:px-8 md:py-5">
        <Link
          href="/"
          className="text-xl font-normal tracking-tight text-neutral-900 md:text-2xl dark:text-neutral-100"
        >
          Benjamin Wyatt
        </Link>

        <nav className="flex items-center gap-1.5 text-sm md:gap-2">
          <Link
            href="/photography"
            aria-current={isPhotography ? "page" : undefined}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              isPhotography
                ? "bg-neutral-200 font-medium text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100"
                : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-700/50 dark:hover:text-neutral-100"
            }`}
          >
            Photography
          </Link>
          <Link
            href="/poetry"
            aria-current={isPoetry ? "page" : undefined}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              isPoetry
                ? "bg-neutral-200 font-medium text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100"
                : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-700/50 dark:hover:text-neutral-100"
            }`}
          >
            Poetry
          </Link>
        </nav>
      </div>
    </header>
  );
}
