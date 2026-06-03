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
        <Toolbar.Root className="flex justify-end gap-2 sticky top-0 self-start justify-self-center z-100 pb-4 rounded-lg p-3 mb-4 mt-4 w-[95%] bg-surface-container">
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
