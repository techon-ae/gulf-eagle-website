"use client";

import { useActionState } from "react";
import { loginAction } from "@/lib/actions/admin";
import { Button, inputCls } from "./ui";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, null);
  return (
    <form action={action} className="mt-8 grid gap-4">
      <div>
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input id="email" key={state?.email} defaultValue={state?.email} name="email" type="email" required autoComplete="username" className={inputCls} />
      </div>
      <div>
        <label htmlFor="password" className="text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className={inputCls}
        />
      </div>
      {state?.error && (
        <p role="alert" className="rounded-lg bg-brand/10 px-3 py-2 text-sm text-brand-dark">
          {state.error}
        </p>
      )}
      <Button type="submit" disabled={pending} className="mt-2 min-h-12">
        {pending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
