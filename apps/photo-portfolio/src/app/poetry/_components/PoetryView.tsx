"use client";

import { useState } from "react";
import Link from "next/link";
import { Poem } from "@portfolio/types";
import { Markdown } from "@portfolio/ui";
import { formatPoemDate } from "../_utils/formatPoemDate";

type ViewMode = "index" | "continuous";

interface PoetryViewProps {
  poems: Poem[];
}

export function PoetryView({ poems }: PoetryViewProps) {
  const [mode, setMode] = useState<ViewMode>("index");

  return (
    <div>
      {/* Mode bar */}
      <div className="flex items-center gap-5 border-b border-neutral-300 dark:border-neutral-700">
        <button
          type="button"
          onClick={() => setMode("index")}
          aria-pressed={mode === "index"}
          className={`-mb-px cursor-pointer border-b pb-2.5 text-xs transition-colors ${
            mode === "index"
              ? "border-neutral-900 text-neutral-900 dark:border-neutral-100 dark:text-neutral-100"
              : "border-transparent text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          }`}
        >
          Index
        </button>
        <button
          type="button"
          onClick={() => setMode("continuous")}
          aria-pressed={mode === "continuous"}
          className={`-mb-px cursor-pointer border-b pb-2.5 text-xs transition-colors ${
            mode === "continuous"
              ? "border-neutral-900 text-neutral-900 dark:border-neutral-100 dark:text-neutral-100"
              : "border-transparent text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          }`}
        >
          Continuous
        </button>
      </div>

      {mode === "index" ? (
        <ul>
          {poems.map((poem) => (
            <li
              key={poem.id}
              className="border-b border-neutral-300 dark:border-neutral-700"
            >
              <Link
                href={`/poetry/${poem.slug}`}
                className="group flex items-baseline justify-between gap-4 py-5 transition-opacity hover:opacity-70"
              >
                <span className="font-garamond text-xl text-neutral-900 dark:text-neutral-100">
                  {poem.title}
                </span>
                <span className="shrink-0 text-xs text-neutral-500 dark:text-neutral-400">
                  {formatPoemDate(poem.date)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div>
          {poems.map((poem, idx) => (
            <article
              key={poem.id}
              className={`py-12 md:py-16 ${
                idx < poems.length - 1
                  ? "border-b border-neutral-300 dark:border-neutral-700"
                  : ""
              }`}
            >
              <header className="mb-8">
                <h2 className="font-garamond text-3xl font-normal tracking-tight text-neutral-900 dark:text-neutral-100">
                  <Link
                    href={`/poetry/${poem.slug}`}
                    className="transition-opacity hover:opacity-70"
                  >
                    {poem.title}
                  </Link>
                </h2>
                <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                  {formatPoemDate(poem.date)}
                </p>
              </header>

              <Markdown
                markdown={poem.content}
                className="min-h-0 p-0 text-[1.0625rem] leading-relaxed"
              />
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
