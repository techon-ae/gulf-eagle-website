"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { ActionResult } from "@/lib/actions/admin";
import { Button } from "./ui";

/** Delete with confirm. Calls a bound server action, then refreshes or navigates. */
export function DeleteButton({
  action,
  label = "Delete",
  confirmText,
  redirectTo,
}: {
  action: () => Promise<ActionResult>;
  label?: string;
  confirmText: string;
  redirectTo?: string;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [err, setErr] = useState<string | null>(null);
  return (
    <span className="inline-flex items-center gap-2">
      <Button
        type="button"
        variant="danger"
        disabled={pending}
        onClick={() => {
          if (!window.confirm(confirmText)) return;
          start(async () => {
            const r = await action();
            if (!r.ok) return setErr(r.error);
            if (redirectTo) router.push(redirectTo);
            else router.refresh();
          });
        }}
      >
        {pending ? "Deleting..." : label}
      </Button>
      {err && <span className="text-xs text-brand-dark">{err}</span>}
    </span>
  );
}

/** Status dropdown that saves on change. */
export function StatusSelect({
  value,
  options,
  action,
  label,
}: {
  value: string;
  options: readonly string[];
  action: (status: string) => Promise<ActionResult>;
  label: string;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [v, setV] = useState(value);
  return (
    <select
      aria-label={label}
      value={v}
      disabled={pending}
      onChange={(e) => {
        const next = e.target.value;
        setV(next);
        start(async () => {
          const r = await action(next);
          if (!r.ok) {
            setV(value);
            window.alert(r.error);
          }
          router.refresh();
        });
      }}
      className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-sm capitalize"
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}
