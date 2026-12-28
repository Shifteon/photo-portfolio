import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { getCollection, listPoems } from "@portfolio/api";
import { Collection, Photo } from "@portfolio/types";
import { SiteHeader } from "./_components/SiteHeader";
import { HomePhotosPreview } from "./_components/HomePhotosPreview";
import { formatPoemDate } from "./poetry/_utils/formatPoemDate";

export const revalidate = 86400; // Rotate home preview photos daily

const HOME_PHOTO_COUNT = 4;
const HOME_POEM_COUNT = 3;

function pickRandomPhotos(photos: Photo[], count: number): Photo[] {
  const copy = [...photos];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy.slice(0, count);
}

export default async function Home() {
  const [collectionRes, poemsResult] = await Promise.all([
    getCollection("home").catch((e) => {
      console.error("Error fetching home collection:", e);
      return null;
    }),
    listPoems(),
  ]);

  let previewPhotos: Photo[] = [];
  if (collectionRes && collectionRes.ok) {
    const collection: Collection = await collectionRes.json();
    if (collection?.photos?.length) {
      previewPhotos = pickRandomPhotos(collection.photos, HOME_PHOTO_COUNT);
    }
  }

  const recentPoems = poemsResult.success
    ? poemsResult.poems.slice(0, HOME_POEM_COUNT)
    : [];

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 md:px-8 md:py-12">
        {/* Photography section */}
        <section>
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="text-xs font-normal text-neutral-600 dark:text-neutral-400">
              Photography
            </h2>
            <Link
              href="/photography"
              className="inline-flex items-center gap-1.5 text-xs text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              <span>All photography</span>
              <FaArrowRight size={10} aria-hidden="true" />
            </Link>
          </div>

          {previewPhotos.length > 0 ? (
            <HomePhotosPreview photos={previewPhotos} />
          ) : (
            <p className="py-10 text-sm text-neutral-500 dark:text-neutral-400">
              No photos found.
            </p>
          )}
        </section>

        <div className="my-10 border-t border-neutral-200 md:my-12 dark:border-neutral-800" />

        {/* Poetry section */}
        <section>
          <div className="flex items-baseline justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <h2 className="text-xs font-normal text-neutral-600 dark:text-neutral-400">
              Poetry
            </h2>
            <Link
              href="/poetry"
              className="inline-flex items-center gap-1.5 text-xs text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              <span>All poetry</span>
              <FaArrowRight size={10} aria-hidden="true" />
            </Link>
          </div>

          {recentPoems.length > 0 ? (
            <ul>
              {recentPoems.map((poem) => (
                <li
                  key={poem.id}
                  className="border-b border-neutral-200 dark:border-neutral-800"
                >
                  <Link
                    href={`/poetry/${poem.slug}`}
                    className="flex items-baseline justify-between gap-4 py-5 transition-opacity hover:opacity-70"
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
            <p className="py-10 text-sm text-neutral-500 dark:text-neutral-400">
              No poems yet.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
