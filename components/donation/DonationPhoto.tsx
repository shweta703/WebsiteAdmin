import Image from "next/image";
import type { DonationImage } from "@/content/donation";

export function DonationPhoto({
  image,
  sizes,
  className = "",
}: {
  image: DonationImage;
  sizes: string;
  className?: string;
}) {
  const fit = image.fit ?? "cover";
  const small = image.width < 500;

  return (
    <div
      className={`overflow-hidden rounded-3xl shadow-soft ${fit === "contain" ? "bg-peach/60" : ""} ${className}`}
      style={{ maxWidth: image.width, width: small ? image.width : undefined }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        quality={90}
        placeholder="blur"
        blurDataURL={image.blurDataURL}
        className={`h-auto ${small ? "w-auto max-w-full" : "w-full"} ${fit === "contain" ? "object-contain" : "object-cover"}`}
        style={{ objectPosition: image.objectPosition, maxWidth: image.width }}
      />
    </div>
  );
}
