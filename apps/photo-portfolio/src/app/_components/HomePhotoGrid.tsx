"use client";

import { Loader, Modal } from "@mantine/core";
import { Photo } from "@portfolio/types";
import { MasonryGrid } from "@portfolio/ui";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface HomePhotoGridProps {
  photos: Photo[];
}

interface PhotoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  photo: Photo | null;
}

export function PhotoDialog({ open, onOpenChange, photo }: PhotoDialogProps) {
  const [showSpinner, setShowSpinner] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!open || !photo) {
      setShowSpinner(false);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      return;
    }

    timerRef.current = setTimeout(() => {
      setShowSpinner(true);
    }, 400);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [open, photo]);

  return (
    <Modal
      opened={open}
      onClose={() => onOpenChange(false)}
      withCloseButton={false}
      fullScreen
      padding={0}
      styles={{
        inner: {
          overflow: "hidden",
        },
        content: {
          backgroundColor: "transparent",
          boxShadow: "none",
          overflow: "hidden",
          height: "100dvh",
          maxHeight: "100dvh",
        },
        body: {
          width: "100%",
          height: "100%",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 0,
        },
      }}
      overlayProps={{ backgroundOpacity: 0.7 }}
    >
      {photo ? (
        <div
          className="flex h-full w-full cursor-pointer items-center justify-center p-4 md:p-8"
          onClick={() => onOpenChange(false)}
        >
          <div className="relative h-full w-full">
            <Image
              src={photo.storagePath}
              alt={photo.title}
              fill
              className="z-10 object-contain"
              sizes="100vw"
              quality={100}
            />
          </div>
          {showSpinner ? (
            <Loader
              size="lg"
              color="gray"
              className="pointer-events-none absolute"
            />
          ) : null}
        </div>
      ) : null}
    </Modal>
  );
}

export default function HomePhotoGrid({ photos }: HomePhotoGridProps) {
  const [open, setOpen] = useState(false);
  const [openedPhoto, setOpenedPhoto] = useState<Photo | null>(null);

  const onPhotoClick = (photo: Photo) => {
    setOpenedPhoto(photo);
    setOpen(true);
  };

  return (
    <>
      <MasonryGrid
        photos={photos}
        targetColumns={3}
        onPhotoClick={onPhotoClick}
      />
      <PhotoDialog
        open={open}
        onOpenChange={(open: boolean) => {
          setOpen(open);
        }}
        photo={openedPhoto}
      />
    </>
  );
}
