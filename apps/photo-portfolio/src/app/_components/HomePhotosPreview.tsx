"use client";

import { Carousel } from "@mantine/carousel";
import { Photo } from "@portfolio/types";
import Image from "next/image";
import { useState } from "react";
import { PhotoDialog } from "./HomePhotoGrid";

interface HomePhotosPreviewProps {
  photos: Photo[];
}

export function HomePhotosPreview({ photos }: HomePhotosPreviewProps) {
  const [open, setOpen] = useState(false);
  const [openedPhoto, setOpenedPhoto] = useState<Photo | null>(null);

  const handlePhotoClick = (photo: Photo) => {
    setOpenedPhoto(photo);
    setOpen(true);
  };

  return (
    <>
      {/* Desktop 4-up strip */}
      <div className="hidden grid-cols-4 gap-4 md:grid">
        {photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => handlePhotoClick(photo)}
            className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-neutral-200 dark:bg-neutral-700"
          >
            <Image
              src={photo.storagePath}
              alt={photo.title}
              fill
              className="object-cover transition-opacity group-hover:opacity-90"
              sizes="(max-width: 1024px) 25vw, 240px"
              quality={80}
            />
          </button>
        ))}
      </div>

      {/* Mobile swipeable carousel with peeking next slide */}
      <div className="md:hidden">
        <Carousel
          slideSize="82%"
          slideGap="sm"
          withControls={false}
          withIndicators={false}
          emblaOptions={{ align: "start", loop: false, dragFree: false }}
        >
          {photos.map((photo) => (
            <Carousel.Slide key={photo.id}>
              <button
                type="button"
                onClick={() => handlePhotoClick(photo)}
                className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-neutral-200 dark:bg-neutral-700"
              >
                <Image
                  src={photo.storagePath}
                  alt={photo.title}
                  fill
                  className="object-cover"
                  sizes="82vw"
                  quality={80}
                />
              </button>
            </Carousel.Slide>
          ))}
        </Carousel>
      </div>

      <PhotoDialog
        open={open}
        onOpenChange={setOpen}
        photo={openedPhoto}
      />
    </>
  );
}
