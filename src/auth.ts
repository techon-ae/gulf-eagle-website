import bcrypt from "bcryptjs";
import NextAuth, { type DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

declare module "next-auth" {
  interface Session {
    user: { id: string; role: "superadmin" } & DefaultSession["user"];
  }
  interface User {
    role?: "superadmin";
  }
}

let dummyHash: string | undefined;

const loginSchema = z.object({
  email: z.email().max(200),
  password: z.string().min(1).max(200),
});

/*
 * Auth.js (NextAuth v5) with a credentials login for the Super Admin.
 * Sessions are JWT cookies (required for the Credentials provider).
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 }, // 8 hours
  pages: { signIn: "/admin/login" },
  trustHost: true,
  providers: [
    Credentials({
      credentials: { email: { label: "Email" }, password: { label: "Password", type: "password" } },
      async authorize(raw) {
        const parsed = loginSchema.safeParse(raw);
        if (!parsed.success) return null;
        const { connectDb } = await import("@/lib/db/mongoose");
        const { User } = await import("@/lib/db/models");
        await connectDb();
        const user = await User.findOne({ email: parsed.data.email.toLowerCase() });
        // Compare against a dummy hash when the user is missing, so timing does not reveal valid emails.
        const hash = user?.passwordHash ?? (dummyHash ??= await bcrypt.hash("timing-equaliser", 12));
        const ok = await bcrypt.compare(parsed.data.password, hash);
        if (!user || !ok || user.role !== "superadmin") return null;
        user.lastLoginAt = new Date();
        await user.save();
        return { id: String(user._id), email: user.email, name: user.name, role: "superadmin" };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.uid = user.id;
      }
      return token;
    },
    session({ session, token }) {
      session.user.id = String(token.uid ?? "");
      session.user.role = token.role === "superadmin" ? "superadmin" : (undefined as never);
      return session;
    },
    authorized({ auth: session, request }) {
      // Used by proxy.ts: optimistic check only. Pages and actions re-check with requireAdmin().
      const isLogin = request.nextUrl.pathname.startsWith("/admin/login");
      return isLogin || session?.user?.role === "superadmin";
    },
  },
});
