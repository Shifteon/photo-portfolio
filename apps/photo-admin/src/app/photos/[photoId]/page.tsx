import { THUMBNAIL_WIDTH } from "@/app/services/photoService";
import { getPhoto } from "@portfolio/api";
import { PhotoSchema } from "@portfolio/types";
import { Button } from "@portfolio/ui";
import Image from "next/image";

export default async function PhotoPage({
  params,
}: {
  params: Promise<{ photoId: string }>;
}) {
  const { photoId } = await params;

  if (!photoId) {
    return <div>No photoId provided</div>;
  }

  const photoRequest = await getPhoto(Number(photoId));
  if (!photoRequest.ok) {
    return <div>Failed to fetch photo</div>;
  }
  const photoJson = await photoRequest.json();
  const photoParseResult = PhotoSchema.safeParse(photoJson);

  if (!photoParseResult.success) {
    return <div>Failed to fetch photo</div>;
  }

  const photo = photoParseResult.data;

  return (
    <div className="flex flex-col p-6 pt-2">
      <div className="flex justify-between gap-5 w-full mb-5">
        <h1 className="text-4xl">{photo.title}</h1>
        <div className="flex gap-2">
          <Button
            href={`${photo.id}/edit`}
            variant="primary"
            className="self-end"
          >
            Edit
          </Button>
          <Button
            href={`${photo.id}/edit`}
            variant="outline"
            className="self-end"
          >
            Delete
          </Button>
        </div>
      </div>
      <div className="w-[75%] self-center flex align-bottom gap-2">
        <div>
          <Image
            src={photo.storagePath}
            alt={photo.title + " full photo"}
            width={photo.width}
            height={photo.height}
            className="invert contrast-110 brightness-90 hover:invert-0 tranistion-filter duration-700 ease-out hover:brightness-100 hover:contrast-100"
          />
        </div>
        <div className="h-fit mt-auto">
          <p className="italic">Thumbnail</p>
          <Image
            src={photo.thumbnailPath}
            alt={photo.title + " thumbnail"}
            width={THUMBNAIL_WIDTH}
            height={THUMBNAIL_WIDTH / photo.aspectRatio}
          />
        </div>
      </div>
      <div className="mt-5 w-fit">
        <h2 className="text-3xl">Metadata:</h2>
        <div>
          <p>
            Storage Path:{" "}
            <a className="link" href={photo.storagePath} target="_blank">
              {photo.storagePath}
            </a>
          </p>
          <p>
            Thumbnail Path:{" "}
            <a className="link" href={photo.thumbnailPath} target="_blank">
              {photo.thumbnailPath}
            </a>
          </p>

          <p>
            Dimensions: {photo.width} x {photo.height}
          </p>
          <p>Ascpect Ratio: {photo.aspectRatio}</p>
        </div>
      </div>
    </div>
  );
}
