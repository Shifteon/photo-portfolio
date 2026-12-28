"use client";

import { Photo } from "@portfolio/types";
import { InteractivePhotoGrid } from "@portfolio/ui";
import { Button, Group, Paper } from "@mantine/core";
import Link from "next/link";
import { useState } from "react";

export interface PhotoGridProps {
  photos: Photo[];
}

export default function PhotoGrid({ photos }: PhotoGridProps) {
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<number[]>([]);

  return (
    <div>
      {selectedPhotoIds.length ? (
        <Paper
          withBorder
          p="sm"
          className="sticky top-0 z-100 mt-4 mb-4 flex w-full justify-end"
        >
          <Group gap="xs">
            {selectedPhotoIds.length === 1 ? (
              <>
                <Button
                  component={Link}
                  href={`photos/${selectedPhotoIds[0]}/edit`}
                >
                  Update
                </Button>
                <Button
                  component={Link}
                  href={`photos/${selectedPhotoIds[0]}`}
                >
                  Details
                </Button>
              </>
            ) : null}
            <Button variant="outline">Delete</Button>
          </Group>
        </Paper>
      ) : null}
      <InteractivePhotoGrid
        photos={photos}
        useThumbnail
        onSelectionChange={(selectedPhotoIds) =>
          setSelectedPhotoIds(selectedPhotoIds)
        }
      />
    </div>
  );
}
