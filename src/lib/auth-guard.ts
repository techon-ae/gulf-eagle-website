import "server-only";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

/** Server-side authorization for admin pages and actions. Never rely on the proxy alone. */
export async function requireAdmin() {
  const session = await auth();
  if (session?.user?.role !== "superadmin") redirect("/admin/login");
  return session;
}

/** For server actions that return data instead of redirecting. */
export async function assertAdmin(): Promise<void> {
  const session = await auth();
  if (session?.user?.role !== "superadmin") throw new Error("Unauthorized");
}
