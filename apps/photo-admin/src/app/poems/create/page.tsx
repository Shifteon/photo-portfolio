import { getAllPhotos } from "@portfolio/api";
import CreatePoemForm from "./_components/CreatePoemForm";
import { Photo } from "@portfolio/types";

export default async function CreatePoemPage() {
  const photosRequest = await getAllPhotos();
  if (!photosRequest.ok) {
    return (
      <div>
        <h2 className="text-3xl">Failed to fetch photos</h2>
      </div>
    );
  }
  const photos: Photo[] = await photosRequest.json();

  return (
    <div>
      <h1 className="text-4xl">Create Poem</h1>
      <CreatePoemForm photos={photos} />
    </div>
  );
}
