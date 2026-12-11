import Image from "next/image";
import { images, type ImageKey } from "@/lib/images.generated";
import type { ProjectImage } from "@/lib/projects-shared";

/** Renders a project image from the local registry or an uploaded (Cloudinary/S3) URL. Fills its parent. */
export function ProjectImg({
  image,
  sizes,
  className = "object-cover",
  preload,
}: {
  image: ProjectImage;
  sizes: string;
  className?: string;
  preload?: boolean;
}) {
  const local = image.key ? images[image.key as ImageKey] : undefined;
  const src = local?.src ?? image.url;
  if (!src) return null;
  return (
    <Image
      src={src}
      alt={image.alt || local?.alt || ""}
      fill
      sizes={sizes}
      className={className}
      preload={preload}
      {...(local ? { placeholder: "blur" as const, blurDataURL: local.blurDataURL } : {})}
    />
  );
}
