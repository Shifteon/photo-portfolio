"use client";

import { Photo } from "@portfolio/types";
import { GripVertical, X } from "lucide-react";
import Image from "next/image";

interface PhotoSortableItemProps {
  photo: Photo;
  onRemove: (id: number) => void;
  dragHandleProps?: any;
  isDragging?: boolean;
}

export function PhotoSortableItem({
  photo,
  onRemove,
  dragHandleProps,
  isDragging,
}: PhotoSortableItemProps) {
  return (
    <div
      className={`group flex items-center gap-4 rounded-lg border border-outline-variant bg-surface p-2 ${
        isDragging ? "border-primary opacity-50" : ""
      }`}
    >
      <div className="relative h-[60px] w-[60px] overflow-hidden rounded-md bg-surface-variant">
        <Image
          src={photo.thumbnailPath}
          alt={photo.title}
          width={80}
          height={80}
          className="h-[60px] w-[60px] overflow-hidden rounded-md object-cover"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-on-surface">
          {photo.title}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onRemove(photo.id)}
        className="cursor-pointer rounded-full p-2 text-on-surface-variant transition-colors hover:bg-error/10 hover:text-error"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        {...dragHandleProps}
        className="cursor-grab touch-none rounded-lg p-2 text-on-surface-variant transition-colors hover:bg-surface-variant/50 hover:text-on-surface active:cursor-grabbing"
      >
        <GripVertical className="h-5 w-5" />
      </div>
    </div>
  );
}
