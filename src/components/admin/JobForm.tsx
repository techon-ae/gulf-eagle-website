"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm, useWatch, type FieldPath } from "react-hook-form";
import { saveJobAction } from "@/lib/actions/admin";
import { JOB_TYPES, jobTypeLabel } from "@/lib/careers-shared";
import { jobFormSchema, slugify, type JobFormInput } from "@/lib/validation/admin";
import { RichTextEditor } from "./RichTextEditor";
import { Button, Card, Field, inputCls } from "./ui";

const empty: JobFormInput = {
  title: "",
  slug: "",
  department: "",
  location: "Abu Dhabi, UAE",
  jobType: "full-time",
  experience: "",
  description: "",
  requirements: "",
  benefits: "",
  lastDate: "",
  status: "open",
  seoTitle: "",
  seoDescription: "",
};

export function JobForm({ id, initial }: { id: string | null; initial?: JobFormInput }) {
  const router = useRouter();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<JobFormInput>({ resolver: zodResolver(jobFormSchema), defaultValues: initial ?? empty });

  const onSubmit = handleSubmit(async (values) => {
    setMsg(null);
    const r = await saveJobAction(id, values);
    if (!r.ok) {
      for (const [k, v] of Object.entries(r.fieldErrors ?? {})) setError(k as FieldPath<JobFormInput>, { message: v });
      setMsg({ ok: false, text: r.error });
      return;
    }
    setMsg({ ok: true, text: "Saved. The careers page is updated." });
    if (!id && r.data) router.replace(`/admin/careers/${r.data.id}`);
    else {
      reset(values);
      router.refresh();
    }
  });

  const title = useWatch({ control, name: "title" });
  const err = (k: keyof JobFormInput) => errors[k]?.message as string | undefined;
  const aria = (k: keyof JobFormInput) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 xl:grid-cols-[1fr_320px]">
      <div className="grid min-w-0 gap-6">
        <Card title="Position">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Job title" htmlFor="title" error={err("title")} className="sm:col-span-2">
              <input id="title" className={inputCls} {...register("title")} {...aria("title")} />
            </Field>
            <Field label="URL slug" htmlFor="slug" error={err("slug")} hint={`Leave empty to use: ${slugify(title || "") || "auto"}`} className="sm:col-span-2">
              <input id="slug" className={inputCls} {...register("slug")} {...aria("slug")} />
            </Field>
            <Field label="Department" htmlFor="department" error={err("department")}>
              <input id="department" className={inputCls} {...register("department")} {...aria("department")} />
            </Field>
            <Field label="Location" htmlFor="location" error={err("location")}>
              <input id="location" className={inputCls} {...register("location")} {...aria("location")} />
            </Field>
            <Field label="Job type" htmlFor="jobType">
              <select id="jobType" className={inputCls} {...register("jobType")}>
                {JOB_TYPES.map((t) => (
                  <option key={t} value={t}>{jobTypeLabel[t]}</option>
                ))}
              </select>
            </Field>
            <Field label="Experience" htmlFor="experience" error={err("experience")} hint="e.g. 5+ years">
              <input id="experience" className={inputCls} {...register("experience")} {...aria("experience")} />
            </Field>
          </div>
        </Card>
        <Card title="Description">
          <Field label="Job description" htmlFor="description" error={err("description")}>
            <Controller
              control={control}
              name="description"
              render={({ field }) => <RichTextEditor id="description" value={field.value} onChange={field.onChange} invalid={!!errors.description} />}
            />
          </Field>
          <Field label="Requirements" htmlFor="requirements" hint="One per line." className="mt-4">
            <textarea id="requirements" rows={6} className={inputCls} {...register("requirements")} />
          </Field>
          <Field label="Benefits" htmlFor="benefits" hint="One per line. Optional." className="mt-4">
            <textarea id="benefits" rows={4} className={inputCls} {...register("benefits")} />
          </Field>
        </Card>
      </div>
      <div className="grid content-start gap-6">
        <Card title="Publishing">
          <Field label="Status" htmlFor="status">
            <select id="status" className={inputCls} {...register("status")}>
              <option value="open">Open (shown on the site)</option>
              <option value="closed">Closed (hidden)</option>
            </select>
          </Field>
          <Field label="Last date to apply" htmlFor="lastDate" hint="Optional. Used in Google job listings." className="mt-4">
            <input id="lastDate" type="date" className={inputCls} {...register("lastDate")} />
          </Field>
        </Card>
        <Card title="SEO">
          <Field label="SEO title" htmlFor="seoTitle" error={err("seoTitle")} hint="Max 70. Empty uses the job title.">
            <input id="seoTitle" className={inputCls} {...register("seoTitle")} {...aria("seoTitle")} />
          </Field>
          <Field label="Meta description" htmlFor="seoDescription" error={err("seoDescription")} hint="Max 170." className="mt-4">
            <textarea id="seoDescription" rows={3} className={inputCls} {...register("seoDescription")} {...aria("seoDescription")} />
          </Field>
        </Card>
        <div className="sticky bottom-4 rounded-tile border border-line bg-white p-4 shadow-sm">
          <Button type="submit" variant="brand" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Saving..." : id ? "Save changes" : "Create job"}
          </Button>
          {msg && (
            <p role="status" className={`mt-2 text-center text-sm ${msg.ok ? "text-emerald-700" : "text-brand-dark"}`}>
              {msg.text}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
