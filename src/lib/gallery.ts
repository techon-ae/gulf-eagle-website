import type { GalleryItem } from "@/components/gallery/Gallery";
import { images, type ImageKey } from "@/lib/images.generated";
import type { ProjectImage } from "@/lib/projects-shared";

/** Converts registry keys or uploaded project images into lightbox items. */
export function toGalleryItems(list: (ImageKey | ProjectImage)[]): GalleryItem[] {
  return list.flatMap((x): GalleryItem[] => {
    if (typeof x === "string") {
      const i = images[x];
      return [{ src: i.src, alt: i.alt, width: i.width, height: i.height, blurDataURL: i.blurDataURL }];
    }
    const local = x.key ? images[x.key as ImageKey] : undefined;
    if (local) return [{ ...local, alt: x.alt || local.alt }];
    if (x.url) return [{ src: x.url, alt: x.alt, width: x.width ?? 1600, height: x.height ?? 1200 }];
    return [];
  });
}
