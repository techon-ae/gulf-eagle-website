import "server-only";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/*
 * Upload storage, chosen by environment:
 *   - CLOUDINARY_URL set  -> Cloudinary (production)
 *   - otherwise           -> public/uploads on local disk (development only;
 *                            serverless hosts have a read-only filesystem)
 * Every image goes through the same optimisation as the build pipeline:
 * auto-orient, resize to max 2400 px, WebP.
 */
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export type StoredImage = { url: string; publicId?: string; width: number; height: number };

export const storageMode = () => (process.env.CLOUDINARY_URL ? "cloudinary" : "local");

async function cloudinaryUpload(buffer: Buffer, folder: string, resourceType: "image" | "raw", fileName?: string) {
  const { v2: cloudinary } = await import("cloudinary");
  return new Promise<{ secure_url: string; public_id: string; width?: number; height?: number }>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `gec/${folder}`,
        resource_type: resourceType,
        ...(fileName ? { public_id: fileName, overwrite: true } : {}),
      },
      (err, res) => (err || !res ? reject(err ?? new Error("Upload failed")) : resolve(res)),
    );
    stream.end(buffer);
  });
}

async function localWrite(buffer: Buffer, folder: string, name: string) {
  const dir = path.join(process.cwd(), "public/uploads", folder);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), buffer);
  return `/uploads/${folder}/${name}`;
}

export async function storeImage(file: File, folder: "projects" | "misc"): Promise<StoredImage> {
  if (!IMAGE_TYPES.includes(file.type)) throw new Error("Images must be JPG, PNG, WebP or AVIF.");
  if (file.size > MAX_IMAGE_BYTES) throw new Error("Images must be 10 MB or smaller.");
  const input = Buffer.from(await file.arrayBuffer());
  const { data, info } = await sharp(input)
    .rotate()
    .resize({ width: 2400, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer({ resolveWithObject: true });

  if (storageMode() === "cloudinary") {
    const res = await cloudinaryUpload(data, folder, "image");
    return { url: res.secure_url, publicId: res.public_id, width: info.width, height: info.height };
  }
  const url = await localWrite(data, folder, `${randomUUID()}.webp`);
  return { url, width: info.width, height: info.height };
}

export async function storePdf(file: File, baseName: string): Promise<{ url: string; size: number }> {
  if (file.type !== "application/pdf") throw new Error("The brochure must be a PDF.");
  if (file.size > 25 * 1024 * 1024) throw new Error("The brochure must be 25 MB or smaller.");
  const buf = Buffer.from(await file.arrayBuffer());
  if (buf.subarray(0, 4).toString() !== "%PDF") throw new Error("This file is not a valid PDF.");
  if (storageMode() === "cloudinary") {
    const res = await cloudinaryUpload(buf, "brochure", "raw", `${baseName}.pdf`);
    return { url: res.secure_url, size: buf.length };
  }
  return { url: await localWrite(buf, "brochure", `${baseName}-${Date.now()}.pdf`), size: buf.length };
}

export async function deleteStoredImage(publicId?: string) {
  if (!publicId || storageMode() !== "cloudinary") return;
  const { v2: cloudinary } = await import("cloudinary");
  await cloudinary.uploader.destroy(publicId).catch(() => undefined);
}
