import Image from "next/image";
import { Photo } from "@portfolio/types";

interface PhotoGridItemProps {
  photo: Photo;
  selected?: boolean;
  onClick?: (photo: Photo) => void;
  className?: string;
  sizes?: string;
}

export function PhotoGridItem({
  photo,
  selected,
  onClick,
  className = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: PhotoGridItemProps) {
  return (
    <div
      className={`relative mb-4 break-inside-avoid ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
      {...(onClick ? { onClick: () => onClick(photo) } : {})}
    >
      <div
        className={`relative overflow-hidden ${
          selected ? "ring-3 ring-neutral-900 dark:ring-neutral-100" : ""
        }`}
      >
        <Image
          src={photo.storagePath}
          alt={photo.title}
          width={photo.width || 800} // fallback width if null
          height={photo.height || 600} // fallback height if null
          className="block h-auto w-full bg-gray-100 object-contain"
          sizes={sizes}
        />
      </div>
    </div>
  );
}
