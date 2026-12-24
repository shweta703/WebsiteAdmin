import Image from "next/image";
import type { AboutImage } from "@/content/about";

export function AboutPhoto({
  image,
  sizes,
  priority = false,
  className = "",
}: {
  image: AboutImage;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      quality={90}
      priority={priority}
      placeholder="blur"
      blurDataURL={image.blurDataURL}
      className={`h-auto w-full object-cover ${className}`}
      style={{ objectPosition: image.objectPosition, maxWidth: image.width }}
    />
  );
}
