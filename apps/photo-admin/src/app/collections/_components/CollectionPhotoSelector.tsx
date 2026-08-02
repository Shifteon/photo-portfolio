"use client";

import { Photo } from "@portfolio/types";
import { InteractivePhotoGrid, Dialog, Form } from "@portfolio/ui";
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
      <div className="flex items-center justify-between rounded-lg border border-outline-variant bg-surface-container p-4">
        <div>
          <h3 className="text-lg font-medium text-on-surface">{label}</h3>
          <p className="text-sm text-on-surface-variant">
            {selectedIds.length} photo{selectedIds.length !== 1 ? "s" : ""}{" "}
            selected
          </p>
        </div>

        <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
          <Dialog.Trigger>
            {limit === 1 ? "Select Photo" : "Select Photos"}
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop />
            <Dialog.Viewport>
              <Dialog.Popup>
                <div className="flex shrink-0 items-center justify-between border-b border-outline-variant p-2">
                  <Dialog.Title>Select Photos</Dialog.Title>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto p-6">
                  <InteractivePhotoGrid
                    photos={photos}
                    selectedIds={selectedIds}
                    onSelectionChange={onSelectionChange}
                    limit={limit}
                    targetColumns={4}
                  />
                </div>

                <div className="flex shrink-0 justify-end p-4">
                  <Dialog.Close>Done</Dialog.Close>
                </div>
              </Dialog.Popup>
            </Dialog.Viewport>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </div>
  );
}
