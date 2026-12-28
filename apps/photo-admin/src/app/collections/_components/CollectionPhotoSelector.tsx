"use client";

import { Photo } from "@portfolio/types";
import { InteractivePhotoGrid } from "@portfolio/ui";
import { Button, Modal, Paper } from "@mantine/core";
import { useState } from "react";

interface CollectionPhotoSelectorProps {
  photos: Photo[];
  label: string;
  selectedIds: number[];
  onSelectionChange: (ids: number[]) => void;
  limit?: number;
}

export function CollectionPhotoSelector({
  photos,
  label,
  selectedIds,
  onSelectionChange,
  limit = undefined,
}: CollectionPhotoSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-4">
      <Paper
        withBorder
        p="md"
        className="flex items-center justify-between"
      >
        <div>
          <h3 className="text-lg font-medium">{label}</h3>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            {selectedIds.length} photo{selectedIds.length !== 1 ? "s" : ""}{" "}
            selected
          </p>
        </div>

        <Button type="button" variant="outline" onClick={() => setIsOpen(true)}>
          {limit === 1 ? "Select Photo" : "Select Photos"}
        </Button>

        <Modal
          opened={isOpen}
          onClose={() => setIsOpen(false)}
          title="Select Photos"
          size="xl"
          centered
        >
          <div className="max-h-[70vh] overflow-y-auto py-4">
            <InteractivePhotoGrid
              photos={photos}
              selectedIds={selectedIds}
              onSelectionChange={onSelectionChange}
              limit={limit}
              targetColumns={4}
              useThumbnail
            />
          </div>

          <div className="flex justify-end pt-4">
            <Button type="button" onClick={() => setIsOpen(false)}>
              Done
            </Button>
          </div>
        </Modal>
      </Paper>
    </div>
  );
}
