import { getCollection } from "@portfolio/api";
import { Collection, Photo } from "@portfolio/types";
import HomePhotoGrid from "./_components/HomePhotoGrid";

export const revalidate = 60; // Revalidate every minute

export default async function Home() {
  let photos: Photo[] = [];
  let error = null;

  try {
    const response = await getCollection("home");

    // Check if response is okay
    if (!response.ok) {
      // If 404, it might just be empty, or not created yet.
      // We will just show empty state.
      console.warn(
        "Home collection fetch failed:",
        response.status,
        await response.text(),
      );
    } else {
      const collection: Collection = await response.json();
      console.log(collection);

      if (collection && collection.photos) {
        photos = collection.photos;
      }
    }
  } catch (e) {
    console.error("Error fetching home collection:", e);
    error = "Failed to load gallery.";
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header>
        <div className="border-b border-neutral-200 dark:border-neutral-800">
          <h1 className="p-1 pb-0 text-4xl md:text-6xl">
            Benjamin Wyatt
            <span className="ml-1 text-2xl text-neutral-500 dark:text-neutral-400">
              {" "}
              Photography
            </span>
          </h1>
        </div>
      </header>

      <main className="flex w-full flex-1 flex-col items-center">
        <div className="w-full max-w-[1600px] p-2">
          {error ? (
            <div className="py-20 text-center text-red-600 dark:text-red-400">
              <p>Error fetching photos</p>
            </div>
          ) : photos.length > 0 ? (
            <HomePhotoGrid photos={photos} />
          ) : (
            <div className="py-20 text-center text-neutral-500 dark:text-neutral-400">
              <p className="text-lg">No photos found.</p>
            </div>
          )}
        </div>
      </main>

      <footer className="py-8 text-center text-sm text-neutral-500 dark:text-neutral-400">
        <p>
          &copy; {new Date().getFullYear()} Benjamin Wyatt. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
