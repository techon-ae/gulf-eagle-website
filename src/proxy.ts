export { auth as proxy } from "@/auth";

/* Optimistic gate for /admin (see the `authorized` callback in src/auth.ts). */
export const config = {
  matcher: ["/admin/:path*"],
};
