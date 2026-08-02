"use client";

import { Dialog } from "@base-ui/react";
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

function Loader() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <radialGradient
        id="a18"
        cx=".66"
        fx=".66"
        cy=".3125"
        fy=".3125"
        gradientTransform="scale(1.5)"
      >
        <stop offset="0" stopColor="#535353"></stop>
        <stop offset=".3" stopColor="#535353" stopOpacity=".9"></stop>
        <stop offset=".6" stopColor="#535353" stopOpacity=".6"></stop>
        <stop offset=".8" stopColor="#535353" stopOpacity=".3"></stop>
        <stop offset="1" stopColor="#535353" stopOpacity="0"></stop>
      </radialGradient>
      <circle
        transform-origin="center"
        fill="none"
        stroke="url(#a18)"
        stroke-width="15"
        stroke-linecap="round"
        stroke-dasharray="200 1000"
        stroke-dashoffset="0"
        cx="100"
        cy="100"
        r="70"
      >
        <animateTransform
          type="rotate"
          attributeName="transform"
          calcMode="spline"
          dur="2"
          values="360;0"
          keyTimes="0;1"
          keySplines="0 0 1 1"
          repeatCount="indefinite"
        ></animateTransform>
      </circle>
      <circle
        transform-origin="center"
        fill="none"
        opacity=".2"
        stroke="#535353"
        stroke-width="15"
        stroke-linecap="round"
        cx="100"
        cy="100"
        r="70"
      ></circle>
    </svg>
  );
}

function PhotoDialog({ open, onOpenChange, photo }: PhotoDialogProps) {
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
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal className="fixed inset-0 flex h-full w-full items-center justify-center">
        <Dialog.Backdrop className="fixed inset-0 min-h-dvh bg-black opacity-70 transition-opacity duration-500 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup
          className="data-befor fixed z-100 flex h-full max-h-[95vh] w-full max-w-[95vw] scale-100 flex-col justify-center border-none bg-transparent transition-[scale] duration-200 ease-out outline-none"
          onClick={() => onOpenChange(false)}
        >
          {photo ? (
            <>
              <Image
                src={photo.storagePath}
                alt={photo.title}
                fill
                className="z-101 h-full w-full self-center object-contain"
                quality={100}
              />
              {showSpinner ? (
                <div className="h-[100px] w-[100px] self-center">
                  <Loader />
                </div>
              ) : null}
            </>
          ) : null}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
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
