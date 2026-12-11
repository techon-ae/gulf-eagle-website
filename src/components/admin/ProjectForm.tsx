"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm, useWatch, type FieldPath } from "react-hook-form";
import { saveProjectAction } from "@/lib/actions/admin";
import { PROJECT_CATEGORIES, PROJECT_STATUSES, categoryLabel, statusLabel } from "@/lib/projects-shared";
import { projectFormSchema, slugify, type ProjectFormInput } from "@/lib/validation/admin";
import { CoverPicker, GalleryManager } from "./ImageManager";
import { RichTextEditor } from "./RichTextEditor";
import { Button, Card, Field, inputCls } from "./ui";

const empty: ProjectFormInput = {
  title: "",
  slug: "",
  status: "completed",
  category: "civil",
  client: "",
  consultant: "",
  location: "",
  startYear: "",
  endYear: "",
  valueAed: "",
  projectNo: "",
  shortDescription: "",
  details: "",
  cover: null,
  gallery: [],
  featured: false,
  published: true,
  seoTitle: "",
  seoDescription: "",
};

export function ProjectForm({ id, initial }: { id: string | null; initial?: ProjectFormInput }) {
  const router = useRouter();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isDirty },
    reset,
  } = useForm<ProjectFormInput>({ resolver: zodResolver(projectFormSchema), defaultValues: initial ?? empty });

  const onSubmit = handleSubmit(async (values) => {
    setMsg(null);
    const r = await saveProjectAction(id, values);
    if (!r.ok) {
      for (const [k, v] of Object.entries(r.fieldErrors ?? {})) setError(k as FieldPath<ProjectFormInput>, { message: v });
      setMsg({ ok: false, text: r.error });
      return;
    }
    setMsg({ ok: true, text: "Saved. The website is updated." });
    if (!id && r.data) router.replace(`/admin/projects/${r.data.id}`);
    else {
      reset(values);
      router.refresh();
    }
  });

  const err = (k: keyof ProjectFormInput) => errors[k]?.message as string | undefined;
  const aria = (k: keyof ProjectFormInput) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined });
  const [title, seoTitle = "", seoDesc = ""] = useWatch({ control, name: ["title", "seoTitle", "seoDescription"] });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 xl:grid-cols-[1fr_320px]">
      <div className="grid min-w-0 gap-6">
        <Card title="Basics">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title" htmlFor="title" error={err("title")} className="sm:col-span-2">
              <input id="title" className={inputCls} {...register("title")} {...aria("title")} />
            </Field>
            <Field label="URL slug" htmlFor="slug" error={err("slug")} hint={`Leave empty to use: ${slugify(title || "") || "auto"}`} className="sm:col-span-2">
              <input id="slug" className={inputCls} {...register("slug")} {...aria("slug")} />
            </Field>
            <Field label="Status" htmlFor="status">
              <select id="status" className={inputCls} {...register("status")}>
                {PROJECT_STATUSES.map((s) => (
                  <option key={s} value={s}>{statusLabel[s]}</option>
                ))}
              </select>
            </Field>
            <Field label="Category" htmlFor="category">
              <select id="category" className={inputCls} {...register("category")}>
                {PROJECT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{categoryLabel[c]}</option>
                ))}
              </select>
            </Field>
            <Field label="Short description" htmlFor="shortDescription" error={err("shortDescription")} hint="Shown on project cards (max 300 characters)." className="sm:col-span-2">
              <textarea id="shortDescription" rows={3} className={inputCls} {...register("shortDescription")} {...aria("shortDescription")} />
            </Field>
          </div>
        </Card>

        <Card title="Project facts">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Client" htmlFor="client"><input id="client" className={inputCls} {...register("client")} /></Field>
            <Field label="Consultant" htmlFor="consultant"><input id="consultant" className={inputCls} {...register("consultant")} /></Field>
            <Field label="Location" htmlFor="location"><input id="location" className={inputCls} {...register("location")} /></Field>
            <Field label="Project / contract no." htmlFor="projectNo"><input id="projectNo" className={inputCls} {...register("projectNo")} /></Field>
            <Field label="Start year" htmlFor="startYear" error={err("startYear")}><input id="startYear" inputMode="numeric" className={inputCls} {...register("startYear")} {...aria("startYear")} /></Field>
            <Field label="Completion year" htmlFor="endYear" error={err("endYear")}><input id="endYear" inputMode="numeric" className={inputCls} {...register("endYear")} {...aria("endYear")} /></Field>
            <Field label="Contract value (AED)" htmlFor="valueAed" error={err("valueAed")} hint="Numbers only. Leave empty to hide.">
              <input id="valueAed" inputMode="decimal" className={inputCls} {...register("valueAed")} {...aria("valueAed")} />
            </Field>
          </div>
        </Card>

        <Card title="Details">
          <Field label="Full description" htmlFor="details" error={err("details")}>
            <Controller control={control} name="details" render={({ field }) => <RichTextEditor id="details" value={field.value ?? ""} onChange={field.onChange} />} />
          </Field>
        </Card>

        <Card title="Photos">
          <p className="mb-2 text-sm font-medium">Cover image</p>
          <Controller control={control} name="cover" render={({ field }) => <CoverPicker value={field.value} onChange={field.onChange} error={err("cover")} />} />
          <p className="mt-6 mb-2 text-sm font-medium">Gallery</p>
          <Controller control={control} name="gallery" render={({ field }) => <GalleryManager value={field.value} onChange={field.onChange} error={err("gallery")} />} />
        </Card>
      </div>

      <div className="grid content-start gap-6">
        <Card title="Visibility">
          <label className="flex items-center gap-3 text-sm">
            <input type="checkbox" className="size-4 accent-brand" {...register("published")} /> Published on the website
          </label>
          <label className="mt-3 flex items-center gap-3 text-sm">
            <input type="checkbox" className="size-4 accent-brand" {...register("featured")} /> Featured on the home page
          </label>
        </Card>
        <Card title="SEO">
          <Field label="SEO title" htmlFor="seoTitle" error={err("seoTitle")} hint={`${seoTitle.length}/70. Empty uses the project title.`}>
            <input id="seoTitle" className={inputCls} {...register("seoTitle")} {...aria("seoTitle")} />
          </Field>
          <Field label="Meta description" htmlFor="seoDescription" error={err("seoDescription")} hint={`${seoDesc.length}/170. Empty uses the short description.`} className="mt-4">
            <textarea id="seoDescription" rows={4} className={inputCls} {...register("seoDescription")} {...aria("seoDescription")} />
          </Field>
        </Card>
        <div className="sticky bottom-4 rounded-tile border border-line bg-white p-4 shadow-sm">
          <Button type="submit" variant="brand" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Saving..." : id ? "Save changes" : "Create project"}
          </Button>
          {isDirty && !msg && <p className="mt-2 text-center text-xs text-muted">Unsaved changes</p>}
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
