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
      centered
      size="95vw"
      padding={0}
      styles={{
        content: {
          backgroundColor: "transparent",
          boxShadow: "none",
        },
        body: {
          position: "relative",
          width: "95vw",
          height: "95vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        },
      }}
      overlayProps={{ backgroundOpacity: 0.7 }}
    >
      {photo ? (
        <div
          className="relative flex h-full w-full cursor-pointer items-center justify-center"
          onClick={() => onOpenChange(false)}
        >
          <Image
            src={photo.storagePath}
            alt={photo.title}
            fill
            className="z-10 object-contain"
            quality={100}
          />
          {showSpinner ? <Loader size="lg" color="gray" /> : null}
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
