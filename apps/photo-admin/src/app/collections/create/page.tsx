import CollectionForm from "../_components/CollectionForm";
import { getAllPhotos } from "@portfolio/api";
import { createCollection } from "../../actions/createCollection";
import { Photo } from "@portfolio/types";

export default async function CreateCollectionPage() {
  const photoData = await getAllPhotos();
  const photos: Photo[] = await photoData.json();

  return (
    <div className="mx-auto h-full w-full p-4">
      <h1 className="text-2xl font-bold">Create Collection</h1>
      <div className="flex h-full w-full flex-col items-center gap-4">
        <CollectionForm photos={photos} action={createCollection} />
      </div>
    </div>
  );
}
