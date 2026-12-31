import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { listPoems } from "@portfolio/api";
import { Markdown } from "@portfolio/ui";
import { SiteHeader } from "../../_components/SiteHeader";
import { formatPoemDate } from "../_utils/formatPoemDate";

export const revalidate = 60;

interface PoemPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PoemPage({ params }: PoemPageProps) {
  const { slug } = await params;
  const result = await listPoems();

  if (!result.success) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-20 text-center md:px-6">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Unable to load poem.
          </p>
        </main>
      </div>
    );
  }

  const poems = result.poems;
  const currentIndex = poems.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const poem = poems[currentIndex]!;
  const hasMultiple = poems.length > 1;
  const previousPoem = hasMultiple
    ? poems[(currentIndex - 1 + poems.length) % poems.length]!
    : null;
  const nextPoem = hasMultiple
    ? poems[(currentIndex + 1) % poems.length]!
    : null;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 pt-3 pb-10 md:px-6 md:pt-4 md:pb-16">
        <Link
          href="/poetry"
          className="inline-flex w-fit items-center gap-1.5 text-xs text-neutral-500 transition-colors hover:text-neutral-900 md:-ml-10 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          <FaArrowLeft size={10} aria-hidden="true" />
          <span>All poetry</span>
        </Link>

        <article className="mt-7 flex-1 md:mt-8">
          <header>
            <h1 className="font-garamond text-3xl font-normal tracking-tight text-neutral-900 md:text-4xl dark:text-neutral-100">
              {poem.title}
            </h1>
            <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
              {formatPoemDate(poem.date)}
            </p>
          </header>

          <div className="mt-3">
            <Markdown
              markdown={poem.content}
              className="min-h-0 p-0 text-[1.0625rem] leading-relaxed md:text-[1.125rem]"
            />
          </div>
        </article>

        {previousPoem && nextPoem ? (
          <nav
            aria-label="Poem navigation"
            className="mt-3 flex items-start justify-between gap-6 border-t border-neutral-300 pt-6 dark:border-neutral-700"
          >
            <Link
              href={`/poetry/${previousPoem.slug}`}
              className="group flex flex-col gap-1 transition-opacity hover:opacity-70"
            >
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                Previous
              </span>
              <span className="inline-flex items-center gap-1.5 font-garamond text-sm text-neutral-900 md:text-base dark:text-neutral-100">
                <FaArrowLeft size={10} aria-hidden="true" />
                <span>{previousPoem.title}</span>
              </span>
            </Link>

            <Link
              href={`/poetry/${nextPoem.slug}`}
              className="group flex flex-col items-end gap-1 text-right transition-opacity hover:opacity-70"
            >
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                Next
              </span>
              <span className="inline-flex items-center gap-1.5 font-garamond text-sm text-neutral-900 md:text-base dark:text-neutral-100">
                <span>{nextPoem.title}</span>
                <FaArrowRight size={10} aria-hidden="true" />
              </span>
            </Link>
          </nav>
        ) : null}
      </main>
    </div>
  );
}
