import { getAllPhotos } from "@portfolio/api";
import { Photo } from "@portfolio/types";
import { Button } from "@mantine/core";
import Link from "next/link";
import PhotoGrid from "./components/photoGrid";

export default async function PhotosPage() {
  const photoData = await getAllPhotos();
  const photos: Photo[] = await photoData.json();

  return (
    <div className="flex flex-col gap-5 p-4">
      <div className="flex justify-between">
        <h1 className="text-4xl">Photos</h1>
        <Link href="/photos/upload">
          <Button>Upload Photo</Button>
        </Link>
      </div>
      <div className="w-[95%] self-center">
        {!photos || photos.length === 0 ? (
          <p>No photos found</p>
        ) : (
          <PhotoGrid photos={photos} />
        )}
      </div>
    </div>
  );
}
