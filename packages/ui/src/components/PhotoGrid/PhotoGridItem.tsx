import Image from "next/image";
import { Photo } from "@portfolio/types";

interface PhotoGridItemProps {
  photo: Photo;
  selected?: boolean;
  onClick?: (photo: Photo) => void;
  className?: string;
  sizes?: string;
  useThumbnail?: boolean;
}

export function PhotoGridItem({
  photo,
  selected,
  onClick,
  className = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1600px) 33vw, 520px",
  useThumbnail = false,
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
          src={useThumbnail ? photo.thumbnailPath : photo.storagePath}
          alt={photo.title}
          width={photo.width || 800} // fallback width if null
          height={photo.height || 600} // fallback height if null
          className="block h-auto w-full bg-gray-100 object-contain"
          sizes={sizes}
          quality={80}
        />
      </div>
    </div>
  );
}
