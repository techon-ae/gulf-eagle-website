import { Suspense } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/auth-guard";
import { logoutAction } from "@/lib/actions/admin";

async function Gate({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();
  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[248px_1fr]">
      <aside className="border-b border-line bg-ink text-white lg:sticky lg:top-0 lg:h-dvh lg:border-0">
        <div className="flex items-center justify-between gap-4 p-4 lg:block lg:p-6">
          <p className="font-display text-lg font-bold">
            GEC <span className="text-brand">Admin</span>
          </p>
          <form action={logoutAction} className="lg:hidden">
            <button className="text-sm text-white/70 hover:text-white">Sign out</button>
          </form>
        </div>
        <AdminNav />
        <div className="hidden p-6 text-sm text-white/60 lg:absolute lg:bottom-0 lg:block">
          <p className="truncate">{session.user.email}</p>
          <form action={logoutAction}>
            <button className="mt-2 text-white/80 underline-offset-4 hover:text-white hover:underline">Sign out</button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 p-4 sm:p-6 lg:p-10">{children}</main>
    </div>
  );
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="p-10 text-muted">Loading...</p>}>
      <Gate>{children}</Gate>
    </Suspense>
  );
}
