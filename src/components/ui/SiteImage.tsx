import Image from "next/image";
import { images, type ImageKey } from "@/lib/images.generated";

type Props = {
  name: ImageKey;
  sizes: string;
  className?: string;
  /** Only for the single LCP image on a page. */
  preload?: boolean;
  /** Fill the parent (parent must be positioned). */
  fill?: boolean;
  alt?: string;
  style?: React.CSSProperties;
};

/** next/image wrapper for images produced by scripts/process-images.ts. */
export function SiteImage({ name, sizes, className, preload, fill, alt, style }: Props) {
  const img = images[name];
  return (
    <Image
      src={img.src}
      alt={alt ?? img.alt}
      sizes={sizes}
      placeholder="blur"
      blurDataURL={img.blurDataURL}
      preload={preload}
      loading={preload ? "eager" : undefined}
      className={className}
      style={style}
      {...(fill ? { fill: true } : { width: img.width, height: img.height })}
    />
  );
}
