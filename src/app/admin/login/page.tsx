import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";
import { SiteImage } from "@/components/ui/SiteImage";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <div className="w-full max-w-md rounded-card bg-white p-8 shadow-[0_16px_48px_rgba(0,0,0,0.06)] sm:p-10">
        <SiteImage name="brand-gec-logo" sizes="240px" className="h-12 w-auto" />
        <h1 className="mt-8 text-2xl font-bold">Admin sign in</h1>
        <p className="mt-1 text-sm text-muted">Super Admin access only.</p>
        <LoginForm />
      </div>
    </main>
  );
}
