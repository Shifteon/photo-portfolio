import { getCollection } from "@portfolio/api";
import { CollectionSchema } from "@portfolio/types";
import { Button, PhotoGrid } from "@portfolio/ui";
import Image from "next/image";

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const collectionRequest = await getCollection(slug);
  if (!collectionRequest.ok) {
    return <div>Failed to fetch collection: {slug}</div>;
  }
  const collectionJson = await collectionRequest.json();
  const collectioParseResult = await CollectionSchema.safeParse(collectionJson);

  if (!collectioParseResult.success) {
    return <div>Failed to parse collection: {slug}</div>;
  }

  const collection = collectioParseResult.data;

  return (
    <div className="flex flex-col p-6 pt-2 gap-2">
      <div className="flex justify-between">
        <h1 className="text-4xl">{collection.name}</h1>
        <div className="flex gap-2">
          <Button href={`${slug}/edit`}>Edit</Button>
          <Button variant="outline">Delete</Button>
        </div>
      </div>
      <div>
        {collection.coverPhoto ? (
          <div className="">
            <h2 className="text-2xl">CoverPhoto: </h2>
            <div className="flex">
              <p>Title: {collection.coverPhoto.title}</p>
              <Image
                src={collection.coverPhoto?.storagePath}
                alt={collection.coverPhoto.title}
                width={collection.coverPhoto.width}
                height={collection.coverPhoto.height}
                className="w-[30%] ml-3"
              />
            </div>
          </div>
        ) : (
          <></>
        )}
      </div>
      <div>
        {collection.photos ? (
          <PhotoGrid photos={collection.photos} />
        ) : (
          <p>No photos yet</p>
        )}
      </div>
    </div>
  );
}
