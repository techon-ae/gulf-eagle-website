"use client";

import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { SortableContext, arrayMove, rectSortingStrategy, sortableKeyboardCoordinates, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Image from "next/image";
import { useId, useState } from "react";
import { uploadImageAction } from "@/lib/actions/admin";
import { images as registry, type ImageKey } from "@/lib/images.generated";
import type { ImageInput } from "@/lib/validation/admin";
import { inputCls } from "./ui";

const srcOf = (img: ImageInput) => (img.key ? registry[img.key as ImageKey]?.src : img.url) ?? "";
const idOf = (img: ImageInput) => img.publicId || img.url || img.key || "";

async function upload(files: FileList | null, onError: (e: string) => void): Promise<ImageInput[]> {
  const out: ImageInput[] = [];
  for (const f of Array.from(files ?? [])) {
    const fd = new FormData();
    fd.append("file", f);
    const res = await uploadImageAction(fd);
    if (res.ok && res.data) out.push(res.data);
    else if (!res.ok) onError(`${f.name}: ${res.error}`);
  }
  return out;
}

function Tile({
  img,
  onAlt,
  onRemove,
  sortable,
}: {
  img: ImageInput;
  onAlt: (v: string) => void;
  onRemove: () => void;
  sortable?: boolean;
}) {
  const { setNodeRef, transform, transition, isDragging, attributes, listeners } = useSortable({ id: idOf(img), disabled: !sortable });
  const altId = useId();
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`rounded-xl border border-line bg-white p-2 ${isDragging ? "z-10 shadow-lg" : ""}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface">
        {srcOf(img) && <Image src={srcOf(img)} alt="" fill sizes="240px" className="object-cover" />}
        {sortable && (
          <button
            type="button"
            {...attributes}
            {...listeners}
            className="absolute top-1.5 left-1.5 cursor-grab rounded-md bg-white/90 px-2 py-1 text-xs font-medium"
            aria-label="Drag to reorder"
          >
            ⠿ Drag
          </button>
        )}
        <button
          type="button"
          onClick={onRemove}
          className="absolute top-1.5 right-1.5 rounded-md bg-white/90 px-2 py-1 text-xs font-medium text-brand-dark"
        >
          Remove
        </button>
      </div>
      <label htmlFor={altId} className="mt-2 block text-xs font-medium">
        Alt text (what the photo shows)
      </label>
      <input
        id={altId}
        value={img.alt}
        onChange={(e) => onAlt(e.target.value)}
        aria-invalid={img.alt.trim().length < 5}
        className={`${inputCls} py-1.5 text-sm`}
        placeholder="e.g. K-Span car sheds in Abu Dhabi"
      />
    </li>
  );
}

/** Cover image picker (single). */
export function CoverPicker({ value, onChange, error }: { value: ImageInput | null; onChange: (v: ImageInput | null) => void; error?: string }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const id = useId();
  return (
    <div>
      {value ? (
        <ul className="grid max-w-xs">
          <Tile img={value} onAlt={(alt) => onChange({ ...value, alt })} onRemove={() => onChange(null)} />
        </ul>
      ) : (
        <label htmlFor={id} className="flex h-40 max-w-xs cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-line bg-white text-sm text-muted hover:border-brand">
          {busy ? "Uploading..." : "Click to upload a cover image"}
        </label>
      )}
      <input
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="sr-only"
        onChange={async (e) => {
          setBusy(true);
          setMsg(null);
          const [img] = await upload(e.target.files, setMsg);
          if (img) onChange(img);
          setBusy(false);
          e.target.value = "";
        }}
      />
      {(error || msg) && <p className="mt-1 text-xs font-medium text-brand-dark">{error || msg}</p>}
    </div>
  );
}

/** Gallery manager: multi-upload, alt text per image, drag (or keyboard) to reorder. */
export function GalleryManager({ value, onChange, error }: { value: ImageInput[]; onChange: (v: ImageInput[]) => void; error?: string }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const id = useId();

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = value.findIndex((i) => idOf(i) === active.id);
    const to = value.findIndex((i) => idOf(i) === over.id);
    onChange(arrayMove(value, from, to));
  };

  return (
    <div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={value.map(idOf)} strategy={rectSortingStrategy}>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {value.map((img, i) => (
              <Tile
                key={idOf(img)}
                img={img}
                sortable
                onAlt={(alt) => onChange(value.map((x, n) => (n === i ? { ...x, alt } : x)))}
                onRemove={() => onChange(value.filter((_, n) => n !== i))}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
      <label
        htmlFor={id}
        className="mt-3 inline-flex min-h-10 cursor-pointer items-center rounded-full bg-surface px-5 text-sm font-medium hover:bg-line"
      >
        {busy ? "Uploading..." : "+ Add images"}
      </label>
      <input
        id={id}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="sr-only"
        onChange={async (e) => {
          setBusy(true);
          setMsg(null);
          const added = await upload(e.target.files, setMsg);
          onChange([...value, ...added]);
          setBusy(false);
          e.target.value = "";
        }}
      />
      <p className="mt-1 text-xs text-muted">JPG, PNG, WebP or AVIF up to 10 MB. Images are resized and converted to WebP.</p>
      {(error || msg) && <p className="mt-1 text-xs font-medium text-brand-dark">{error || msg}</p>}
    </div>
  );
}
