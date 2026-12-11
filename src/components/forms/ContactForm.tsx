"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { submitContact } from "@/lib/actions/contact";
import { contactSchema, type ContactInput } from "@/lib/validation/contact";
import { PillButton } from "@/components/ui/Button";
import { Check } from "@/components/ui/icons";

const input =
  "mt-2 block w-full rounded-lg border border-transparent bg-white px-5 py-3.5 text-[0.9375rem] font-medium placeholder:font-normal placeholder:text-muted focus:border-brand focus:outline-none aria-[invalid=true]:border-brand";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const onSubmit = handleSubmit(async (data) => {
    setServerError(null);
    const res = await submitContact(data);
    if (res.ok) {
      reset();
      setStatus("sent");
    } else setServerError(res.error);
  });

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-card bg-surface p-8 lg:p-10">
        <span className="flex size-12 items-center justify-center rounded-btn bg-brand text-white">
          <Check className="size-6" />
        </span>
        <p className="font-display text-2xl font-bold">Thank you. Your message has been sent.</p>
        <p className="text-muted">Our team will get back to you shortly.</p>
        <button type="button" className="underline underline-offset-4" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  const field = (name: keyof ContactInput) => ({
    ...register(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const err = (name: keyof ContactInput) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1.5 text-sm text-brand-dark">
        {errors[name]?.message}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 rounded-card bg-surface p-6 sm:p-8">
      <div>
        <label htmlFor="name" className="text-[0.9375rem] text-muted">
          Name
        </label>
        <input id="name" autoComplete="name" placeholder="Your full name" className={input} {...field("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="email" className="text-[0.9375rem] text-muted">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          className={input}
          {...field("email")}
        />
        {err("email")}
      </div>
      <div>
        <label htmlFor="phone" className="text-[0.9375rem] text-muted">
          Phone number <span className="text-muted">(optional)</span>
        </label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+971 50 000 0000"
          className={input}
          {...field("phone")}
        />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="message" className="text-[0.9375rem] text-muted">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your project needs..."
          className={`${input} resize-y`}
          {...field("message")}
        />
        {err("message")}
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>
      {serverError && (
        <p role="alert" className="rounded-lg bg-white px-4 py-3 text-sm text-brand-dark">
          {serverError}
        </p>
      )}
      <PillButton type="submit" disabled={isSubmitting} className="mt-4 w-full min-h-[52px]">
        {isSubmitting ? "Sending..." : "Submit"}
      </PillButton>
    </form>
  );
}
