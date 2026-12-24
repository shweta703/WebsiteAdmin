import Image from "next/image";
import type { ProgramImage } from "@/content/program";

export function ProgramPhoto({
  image,
  sizes,
  aspect = "aspect-[4/3]",
  framed = true,
}: {
  image: ProgramImage;
  sizes: string;
  aspect?: string;
  framed?: boolean;
}) {
  const photo = (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      quality={90}
      placeholder="blur"
      blurDataURL={image.blurDataURL}
      className="h-auto w-full object-cover"
      style={{ objectPosition: image.objectPosition }}
    />
  );

  if (!framed) {
    return (
      <div className="mx-auto w-full" style={{ maxWidth: image.width }}>
        <div className={aspect}>{photo}</div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full" style={{ maxWidth: image.width }}>
      <div className={`overflow-hidden rounded-3xl shadow-soft ${aspect}`}>{photo}</div>
    </div>
  );
}
