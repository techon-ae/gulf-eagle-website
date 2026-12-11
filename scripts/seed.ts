/**
 * Seeds MongoDB:
 *   1. Creates or updates the superadmin from SUPERADMIN_EMAIL / SUPERADMIN_PASSWORD.
 *   2. Imports src/content/projects.seed.json (brochure projects + processed images).
 *      Existing projects (same slug) are left untouched unless --force-projects is passed.
 *
 * Run with: npm run seed   (reads .env.local / .env through Node's --env-file-if-exists)
 */
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import seed from "../src/content/projects.seed.json";
import { ProjectModel, User } from "../src/lib/db/models";
import { images } from "../src/lib/images.generated";

type SeedProject = (typeof seed)[number] & { cover?: string; gallery?: string[] };

const imageOf = (key: string | undefined) => {
  if (!key) return undefined;
  const img = images[key as keyof typeof images];
  if (!img) throw new Error(`Seed refers to unknown image key "${key}". Run npm run images first.`);
  return { key, alt: img.alt, width: img.width, height: img.height };
};

async function main() {
  const uri = process.env.MONGODB_URI;
  const email = process.env.SUPERADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SUPERADMIN_PASSWORD;
  if (!uri) throw new Error("MONGODB_URI is not set.");
  if (!email || !password) throw new Error("SUPERADMIN_EMAIL and SUPERADMIN_PASSWORD must be set.");
  if (password.length < 12) throw new Error("SUPERADMIN_PASSWORD must be at least 12 characters.");

  await mongoose.connect(uri);
  await Promise.all([User.syncIndexes(), ProjectModel.syncIndexes()]);

  const passwordHash = await bcrypt.hash(password, 12);
  await User.updateOne(
    { email },
    { $set: { passwordHash, role: "superadmin" }, $setOnInsert: { email, name: process.env.SUPERADMIN_NAME || "Administrator" } },
    { upsert: true },
  );
  console.log(`Superadmin ready: ${email}`);

  const force = process.argv.includes("--force-projects");
  let created = 0;
  let updated = 0;
  let skipped = 0;
  for (const p of seed as SeedProject[]) {
    const doc = {
      ...p,
      cover: imageOf(p.cover),
      gallery: (p.gallery ?? []).map(imageOf).filter(Boolean),
    };
    const exists = await ProjectModel.exists({ slug: p.slug });
    if (exists && !force) {
      skipped++;
      continue;
    }
    await ProjectModel.updateOne({ slug: p.slug }, { $set: doc }, { upsert: true });
    if (exists) updated++;
    else created++;
  }
  console.log(`Projects: ${created} created, ${updated} updated, ${skipped} left unchanged (of ${seed.length}).`);
  await mongoose.disconnect();
}

main().catch(async (e) => {
  console.error(e instanceof Error ? e.message : e);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
