import { listPoems } from "@portfolio/api";
import { SiteHeader } from "../_components/SiteHeader";
import { PoetryView } from "./_components/PoetryView";

export const revalidate = 60;

export default async function PoetryPage() {
  const result = await listPoems();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-10 md:px-6 md:py-16">
        {!result.success ? (
          <p className="py-20 text-center text-sm text-neutral-500 dark:text-neutral-400">
            Unable to load poems.
          </p>
        ) : result.poems.length === 0 ? (
          <p className="py-20 text-center text-sm text-neutral-500 dark:text-neutral-400">
            No poems yet.
          </p>
        ) : (
          <PoetryView poems={result.poems} />
        )}
      </main>
    </div>
  );
}
