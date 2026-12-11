import { isValidObjectId } from "mongoose";
import { auth } from "@/auth";
import { connectDb } from "@/lib/db/mongoose";
import { ApplicationModel } from "@/lib/db/models";

/** Streams a stored CV to a signed-in admin. CVs are never public. */
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (session?.user?.role !== "superadmin") return new Response("Unauthorized", { status: 401 });
  const { id } = await ctx.params;
  if (!isValidObjectId(id)) return new Response("Not found", { status: 404 });

  await connectDb();
  const app = await ApplicationModel.findById(id).select("+cv.data name cv.fileName cv.mimeType").lean();
  const data = app?.cv?.data as unknown;
  if (!app?.cv || !data) return new Response("Not found", { status: 404 });

  const buf = Buffer.isBuffer(data) ? data : Buffer.from((data as { buffer: ArrayBuffer }).buffer);
  const safeName = (app.cv.fileName || "cv").replace(/[^\w.\- ]+/g, "_");
  return new Response(new Uint8Array(buf), {
    headers: {
      "Content-Type": app.cv.mimeType || "application/octet-stream",
      "Content-Disposition": `attachment; filename="${safeName}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
