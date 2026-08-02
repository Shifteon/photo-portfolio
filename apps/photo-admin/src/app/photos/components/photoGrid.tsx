"use client";

import { Photo } from "@portfolio/types";
import { Button, InteractivePhotoGrid } from "@portfolio/ui";
import { useState } from "react";
import { Toolbar } from "@base-ui/react/toolbar";

export interface PhotoGridProps {
  photos: Photo[];
}

export default function PhotoGrid({ photos }: PhotoGridProps) {
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<number[]>([]);

  return (
    <div>
      {selectedPhotoIds.length ? (
        <Toolbar.Root className="sticky top-0 z-100 mt-4 mb-4 flex w-[95%] justify-end gap-2 self-start justify-self-center rounded-lg bg-surface-container p-3 pb-4">
          {selectedPhotoIds.length === 1 ? (
            <>
              <Button href={`photos/${selectedPhotoIds[0]}/edit`}>
                Update
              </Button>
              <Button href={`photos/${selectedPhotoIds[0]}`}>Details</Button>
            </>
          ) : null}
          <Button variant="outline">Delete</Button>
        </Toolbar.Root>
      ) : null}
      <InteractivePhotoGrid
        photos={photos}
        onSelectionChange={(selectedPhotoIds) =>
          setSelectedPhotoIds(selectedPhotoIds)
        }
      />
    </div>
  );
}
