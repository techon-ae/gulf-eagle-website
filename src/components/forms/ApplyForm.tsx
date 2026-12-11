"use client";

import { useRef, useState } from "react";
import { submitApplication } from "@/lib/actions/apply";
import { CV_ACCEPT, CV_MAX_BYTES } from "@/lib/validation/application";
import { PillButton } from "@/components/ui/Button";
import { Check } from "@/components/ui/icons";

const input =
  "mt-2 block w-full rounded-lg border border-transparent bg-white px-5 py-3.5 text-[0.9375rem] placeholder:text-muted focus:border-brand focus:outline-none";

/** Job application form with CV upload (PDF/DOC/DOCX, max 5 MB). Validated again on the server. */
export function ApplyForm({ jobSlug, jobTitle }: { jobSlug: string; jobTitle: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const cv = fd.get("cv");
    if (cv instanceof File && cv.size > CV_MAX_BYTES) {
      setError("Your CV must be 5 MB or smaller.");
      return;
    }
    setState("sending");
    const res = await submitApplication(fd);
    if (res.ok) {
      formRef.current?.reset();
      setState("sent");
    } else {
      setError(res.error);
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-card bg-surface p-8">
        <span className="flex size-12 items-center justify-center rounded-btn bg-brand text-white">
          <Check className="size-6" />
        </span>
        <p className="font-display text-2xl font-bold">Application received</p>
        <p className="text-muted">Thank you for applying for {jobTitle}. Our HR team will contact shortlisted candidates.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-5 rounded-card bg-surface p-6 sm:p-8" encType="multipart/form-data">
      <h2 className="font-sans text-2xl font-semibold tracking-normal">Apply for this position</h2>
      <input type="hidden" name="jobSlug" value={jobSlug} />
      <div>
        <label htmlFor="a-name" className="text-[0.9375rem] text-muted">
          Full name
        </label>
        <input id="a-name" name="name" required minLength={2} autoComplete="name" className={input} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="a-email" className="text-[0.9375rem] text-muted">
            Email
          </label>
          <input id="a-email" name="email" type="email" required autoComplete="email" className={input} />
        </div>
        <div>
          <label htmlFor="a-phone" className="text-[0.9375rem] text-muted">
            Phone
          </label>
          <input id="a-phone" name="phone" type="tel" required autoComplete="tel" className={input} />
        </div>
      </div>
      <div>
        <label htmlFor="a-exp" className="text-[0.9375rem] text-muted">
          Years of experience <span className="text-muted">(optional)</span>
        </label>
        <input id="a-exp" name="experience" className={input} placeholder="e.g. 8 years" />
      </div>
      <div>
        <label htmlFor="a-cv" className="text-[0.9375rem] text-muted">
          CV (PDF or Word, max 5 MB)
        </label>
        <input
          id="a-cv"
          name="cv"
          type="file"
          required
          accept={CV_ACCEPT}
          className={`${input} file:mr-4 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-2 file:text-sm file:text-white`}
        />
      </div>
      <div>
        <label htmlFor="a-note" className="text-[0.9375rem] text-muted">
          Cover note <span className="text-muted">(optional)</span>
        </label>
        <textarea id="a-note" name="coverNote" rows={4} maxLength={3000} className={`${input} resize-y`} />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="a-company">Company</label>
        <input id="a-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex items-start gap-3 text-sm text-muted">
        <input name="consent" type="checkbox" required className="mt-0.5 size-5 accent-brand" />
        <span>
          I agree that Gulf Eagle Contracting may store and process my data to assess this application, as described in
          the <a href="/privacy-policy" className="underline">privacy policy</a>.
        </span>
      </label>
      {error && (
        <p role="alert" className="rounded-lg bg-white px-4 py-3 text-sm text-brand-dark">
          {error}
        </p>
      )}
      <PillButton type="submit" disabled={state === "sending"} className="mt-2 w-full min-h-[52px]">
        {state === "sending" ? "Sending..." : "Submit application"}
      </PillButton>
    </form>
  );
}
