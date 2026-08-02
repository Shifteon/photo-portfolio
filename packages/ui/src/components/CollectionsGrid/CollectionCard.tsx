import Image from "next/image";
import { Collection } from "@portfolio/types";
import { Button } from "../Button/Button";

interface CollectionCardProps {
  collection: Collection;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-surface-container-low shadow-lg">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-surface-variant">
        {collection.coverPhoto ? (
          <Image
            src={collection.coverPhoto.storagePath}
            alt={collection.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-on-surface-variant">
            No Cover Photo
          </div>
        )}
      </div>

      <div className="m-0 flex flex-col gap-2 pl-2">
        <h3 className="text-xl text-on-surface">{collection.name}</h3>
        <p className="text-body-small text-on-surface-variant">
          {/* We could add photo count or description here later */}
        </p>
      </div>

      <div className="mt-auto flex w-[80%] gap-2 self-end p-2">
        <Button
          href={`/collections/${collection.slug}`}
          variant="outline"
          className="w-full"
        >
          Preview
        </Button>
        <Button
          href={`/collections/${collection.slug}/edit`}
          variant="primary"
          className="w-full"
        >
          Edit
        </Button>
      </div>
    </div>
  );
}
