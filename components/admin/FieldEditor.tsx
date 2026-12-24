"use client";

import { createContext, useContext, useId, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  ArrowDown,
  ArrowUp,
  Copy,
  FileText,
  Loader2,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import type { UploadResult } from "@/lib/adminApi";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type JsonObject = { [key: string]: Json };

export type EnumOption = { value: string | number; label: string };

export type EditorContextValue = {
  upload: (file: File) => Promise<UploadResult>;
  enumOptions: (key: string) => EnumOption[] | null;
  onError: (message: string) => void;
};

export const EditorContext = createContext<EditorContextValue | null>(null);

function useEditor() {
  const value = useContext(EditorContext);
  if (!value) throw new Error("EditorContext is missing");
  return value;
}

/** Managed by the site itself; editing these would break anchors, keys or layout. */
const HIDDEN_KEYS = new Set([
  "blurDataURL",
  "id",
  "slug",
  "key",
  "storageKey",
  "headingId",
  "openDelayMs",
  "priorityCount",
  "kind",
  "width",
  "height",
  "cardWidth",
  "cardHeight",
  "hdWidth",
  "hdHeight",
  "logoWidth",
  "logoHeight",
]);

export const ENUM_KEYS = new Set(["icon", "tint", "accent", "tone", "columns", "fit", "album", "wash", "ink"]);

const FILE_KEYS = new Set(["src", "hdSrc", "card", "hdPath", "logoSrc", "pdfPath"]);
const FILE_PATTERN = /\.(png|jpe?g|webp|gif|avif|svg|pdf)$/i;

const LABELS: Record<string, string> = {
  src: "Image",
  hdSrc: "Large image (shown when clicked)",
  card: "Photo",
  hdPath: "Large photo",
  image: "Image",
  alt: "Image description (read aloud by screen readers)",
  href: "Link",
  external: "Opens another website",
  body: "Text",
  parts: "Text",
  objectPosition: "Image focus point (e.g. center, center 30%)",
  zoom: "Photo zoom (1 = no zoom)",
  x: "Move photo left / right (%)",
  y: "Move photo up / down (%)",
  phoneTel: "Phone number for the call button (no spaces)",
  phoneDisplay: "Phone number as shown",
  mapsUrl: "Google Maps link",
  mapUrl: "Google Maps link",
  whatsappUrl: "WhatsApp link",
  donationUrl: "Donate button link",
  poweredByUrl: "Powered-by link",
  url: "Payment page link (leave empty to use email instead)",
  donate: "Donate button text",
  pdfPath: "Impact report PDF",
  logoSrc: "Logo",
  value: "Number",
  suffix: "Shown after the number (e.g. +)",
  tint: "Icon background colour",
  accent: "Accent colour",
  tone: "Background colour",
  icon: "Icon",
  album: "Album",
  wash: "Card background",
  ink: "Icon colour",
  fit: "Image fit",
  mailSubject: "Email subject used by this button",
  code: "Centre code",
  strong: "Bold",
  ariaLabel: "Screen reader label",
  centred: "Centre the heading",
  columns: "Cards per row",
  row1: "Row 1",
  row2: "Row 2",
  row3: "Row 3",
};

const TEXTAREA_KEYS = new Set(["body", "intro", "story", "quote", "approach", "transition", "why", "daily", "beyond", "impact", "bio", "paragraph2", "support", "closing"]);

export function humanize(key: string) {
  if (LABELS[key]) return LABELS[key];
  if (/^\d+$/.test(key)) return `Item ${Number(key) + 1}`;
  const words = key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function isHidden(key: string) {
  return HIDDEN_KEYS.has(key) || key.endsWith("Target") || key.endsWith("Id");
}

function isObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFileField(key: string, value: unknown) {
  if (typeof value !== "string") return false;
  if (FILE_KEYS.has(key)) return true;
  return FILE_PATTERN.test(value) && (key === "image" || value.startsWith("/"));
}

function isPreviewable(path: string) {
  return (path.startsWith("/") || path.startsWith("http")) && !/\.pdf$/i.test(path);
}

const TEXT_PART_KEYS = new Set(["text", "strong"]);

function isRichText(value: unknown): value is { text: string; strong?: boolean }[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (item) =>
        isObject(item) &&
        typeof item.text === "string" &&
        Object.keys(item).every((k) => TEXT_PART_KEYS.has(k)),
    )
  );
}

function richToText(parts: { text: string; strong?: boolean }[]) {
  return parts.map((part) => (part.strong ? `**${part.text}**` : part.text)).join("");
}

function textToRich(text: string): JsonObject[] {
  const parts: JsonObject[] = [];
  const pattern = /\*\*([\s\S]+?)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push({ text: text.slice(last, match.index) });
    parts.push({ text: match[1], strong: true });
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts.length ? parts : [{ text: "" }];
}

const BLANK_BLUR = "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

/** Keep sizes, large versions and blur placeholders in step with a newly uploaded file. */
function withUpload(object: JsonObject, key: string, result: UploadResult): JsonObject {
  const next: JsonObject = { ...object, [key]: result.url };
  const { width, height } = result;
  const isMain = key === "src" || key === "card";
  const isLarge = key === "hdSrc" || key === "hdPath";

  if (isMain) {
    if ("hdSrc" in next) next.hdSrc = result.url;
    if ("hdPath" in next) next.hdPath = result.url;
  }
  if (width && height) {
    if (key === "src" && "width" in next) {
      next.width = width;
      next.height = height;
    }
    if (key === "card" && "cardWidth" in next) {
      next.cardWidth = width;
      next.cardHeight = height;
    }
    if ((isMain || isLarge) && "hdWidth" in next) {
      next.hdWidth = width;
      next.hdHeight = height;
    }
  }
  if ((isMain || isLarge) && "blurDataURL" in next) next.blurDataURL = BLANK_BLUR;
  return next;
}

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[15px] text-deep shadow-sm focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30";

function FieldShell({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-deep">
        {label}
      </label>
      {children}
      {hint ? <p className="text-xs text-slate-500">{hint}</p> : null}
    </div>
  );
}

function TextInput({
  value,
  onChange,
  multiline,
  id,
}: {
  value: string;
  onChange: (value: string) => void;
  multiline: boolean;
  id: string;
}) {
  if (multiline) {
    const rows = Math.min(14, Math.max(3, Math.ceil(value.length / 85) + value.split("\n").length));
    return <textarea id={id} className={inputClass} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />;
  }
  return <input id={id} type="text" className={inputClass} value={value} onChange={(e) => onChange(e.target.value)} />;
}

function FileInput({
  fieldKey,
  value,
  onChange,
  onUpload,
  id,
}: {
  fieldKey: string;
  value: string;
  onChange: (value: string) => void;
  onUpload: (result: UploadResult) => void;
  id: string;
}) {
  const { upload, onError } = useEditor();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const isPdf = fieldKey === "pdfPath" || /\.pdf$/i.test(value);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    try {
      onUpload(await upload(file));
    } catch (error) {
      onError(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <div className="flex h-24 w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
        {isPdf ? (
          <a href={value} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-xs text-teal underline">
            <FileText aria-hidden="true" className="mb-1 h-8 w-8" />
            Open PDF
          </a>
        ) : isPreviewable(value) ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" loading="lazy" className="h-full w-full object-contain" />
        ) : (
          <span className="px-2 text-center text-xs text-slate-400">No preview</span>
        )}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <input id={id} type="text" className={inputClass} value={value} onChange={(e) => onChange(e.target.value)} />
        <input
          ref={inputRef}
          type="file"
          accept={isPdf ? "application/pdf" : "image/jpeg,image/png,image/webp,image/gif,image/avif"}
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-lg border border-teal/40 bg-mint px-3 py-2 text-sm font-semibold text-teal hover:bg-teal hover:text-white disabled:opacity-60"
        >
          {busy ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <Upload aria-hidden="true" className="h-4 w-4" />}
          {busy ? "Uploading…" : isPdf ? "Upload new PDF" : "Upload new image"}
        </button>
      </div>
    </div>
  );
}

function PrimitiveField({
  fieldKey,
  value,
  onChange,
  onUpload,
}: {
  fieldKey: string;
  value: Json;
  onChange: (value: Json) => void;
  onUpload?: (result: UploadResult) => void;
}) {
  const id = useId();
  const { enumOptions } = useEditor();
  const label = humanize(fieldKey);

  const options = ENUM_KEYS.has(fieldKey) ? enumOptions(fieldKey) : null;
  if (options && (typeof value === "string" || typeof value === "number")) {
    const known = options.some((option) => option.value === value);
    return (
      <FieldShell label={label} htmlFor={id}>
        <select
          id={id}
          className={inputClass}
          value={String(value)}
          onChange={(e) => {
            const picked = options.find((option) => String(option.value) === e.target.value);
            onChange(picked ? picked.value : e.target.value);
          }}
        >
          {known ? null : <option value={String(value)}>{String(value)}</option>}
          {options.map((option) => (
            <option key={String(option.value)} value={String(option.value)}>
              {option.label}
            </option>
          ))}
        </select>
      </FieldShell>
    );
  }

  if (typeof value === "boolean") {
    return (
      <label className="flex items-center gap-3 text-sm font-semibold text-deep">
        <input type="checkbox" className="h-5 w-5 accent-teal" checked={value} onChange={(e) => onChange(e.target.checked)} />
        {label}
      </label>
    );
  }

  if (typeof value === "number") {
    return (
      <FieldShell label={label} htmlFor={id}>
        <input
          id={id}
          type="number"
          step={Number.isInteger(value) ? 1 : 0.01}
          className={`${inputClass} max-w-xs`}
          value={Number.isNaN(value) ? "" : value}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
        />
      </FieldShell>
    );
  }

  const text = value === null ? "" : String(value);
  const setText = (next: string) => onChange(value === null && next === "" ? null : next);

  if (onUpload && isFileField(fieldKey, value)) {
    return (
      <FieldShell label={label} htmlFor={id}>
        <FileInput id={id} fieldKey={fieldKey} value={text} onChange={setText} onUpload={onUpload} />
      </FieldShell>
    );
  }

  const multiline = TEXTAREA_KEYS.has(fieldKey) || text.length > 70 || text.includes("\n");
  const hint =
    fieldKey === "href" || fieldKey.endsWith("Href") || fieldKey.endsWith("Url")
      ? "A page on this site (like /about) or a full web address (https://…)."
      : undefined;
  return (
    <FieldShell label={label} htmlFor={id} hint={hint}>
      <TextInput id={id} value={text} onChange={setText} multiline={multiline} />
    </FieldShell>
  );
}

function RichTextField({
  fieldKey,
  value,
  onChange,
}: {
  fieldKey: string;
  value: { text: string; strong?: boolean }[];
  onChange: (value: Json) => void;
}) {
  const id = useId();
  return (
    <FieldShell label={humanize(fieldKey)} htmlFor={id} hint="Put **double stars** around words to make them bold.">
      <TextInput id={id} value={richToText(value)} onChange={(text) => onChange(textToRich(text))} multiline />
    </FieldShell>
  );
}

function summaryOf(item: Json, index: number): { title: string; thumb: string | null } {
  if (typeof item === "string") return { title: item || `Item ${index + 1}`, thumb: null };
  if (!isObject(item)) return { title: `Item ${index + 1}`, thumb: null };
  const nested = isObject(item.image) ? item.image : null;
  const thumbSource = [item.src, item.card, nested?.src, item.image].find(
    (candidate): candidate is string => typeof candidate === "string" && isPreviewable(candidate),
  );
  for (const key of ["title", "name", "label", "heading", "amount", "year", "number", "text", "alt", "href", "src"]) {
    const candidate = item[key];
    if (typeof candidate === "string" && candidate.trim()) {
      return { title: candidate.length > 90 ? `${candidate.slice(0, 90)}…` : candidate, thumb: thumbSource ?? null };
    }
  }
  if (isRichText(item.parts)) return { title: richToText(item.parts).slice(0, 90), thumb: thumbSource ?? null };
  return { title: `Item ${index + 1}`, thumb: thumbSource ?? null };
}

function uniqueSuffix() {
  return Math.random().toString(36).slice(2, 7);
}

/** A copy of an item with fresh ids so React keys and page anchors stay unique. */
function duplicate(item: Json): Json {
  const copy = JSON.parse(JSON.stringify(item)) as Json;
  if (isObject(copy)) {
    for (const key of ["id", "slug"]) {
      if (typeof copy[key] === "string") copy[key] = `${copy[key]}-${uniqueSuffix()}`;
    }
  }
  return copy;
}

const iconButton =
  "inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-deep disabled:opacity-30 disabled:hover:bg-transparent";

function ArrayField({ fieldKey, value, onChange }: { fieldKey: string; value: Json[]; onChange: (value: Json) => void }) {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const simple = value.every((item) => typeof item !== "object" || item === null);

  function update(index: number, next: Json) {
    onChange(value.map((item, i) => (i === index ? next : item)));
  }
  function move(index: number, delta: number) {
    const target = index + delta;
    if (target < 0 || target >= value.length) return;
    const next = [...value];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
    setOpen({});
  }
  function remove(index: number) {
    if (!window.confirm("Remove this item? You can undo by not saving, or with History after saving.")) return;
    onChange(value.filter((_, i) => i !== index));
    setOpen({});
  }
  function copyAt(index: number) {
    const next = [...value];
    next.splice(index + 1, 0, duplicate(value[index]));
    onChange(next);
    setOpen({ [index + 1]: true });
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-deep">
        {humanize(fieldKey)} <span className="font-normal text-slate-500">({value.length})</span>
      </p>
      <ul className="space-y-2">
        {value.map((item, index) => {
          const controls = (
            <div className="flex shrink-0 items-center">
              <button type="button" className={iconButton} title="Move up" aria-label="Move up" disabled={index === 0} onClick={() => move(index, -1)}>
                <ArrowUp aria-hidden="true" className="h-4 w-4" />
              </button>
              <button
                type="button"
                className={iconButton}
                title="Move down"
                aria-label="Move down"
                disabled={index === value.length - 1}
                onClick={() => move(index, 1)}
              >
                <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </button>
              <button type="button" className={iconButton} title="Duplicate" aria-label="Duplicate" onClick={() => copyAt(index)}>
                <Copy aria-hidden="true" className="h-4 w-4" />
              </button>
              <button
                type="button"
                className={`${iconButton} hover:!bg-red-50 hover:!text-red-600`}
                title="Remove"
                aria-label="Remove"
                onClick={() => remove(index)}
              >
                <Trash2 aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          );

          if (simple) {
            return (
              <li key={index} className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <FieldEditor fieldKey={`${index}`} value={item} onChange={(next) => update(index, next)} bare />
                </div>
                {controls}
              </li>
            );
          }

          const summary = summaryOf(item, index);
          const isOpen = Boolean(open[index]);
          return (
            <li key={index} className="rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center gap-2 px-2 py-1.5">
                <button
                  type="button"
                  className="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-1 py-1 text-left hover:bg-slate-50"
                  aria-expanded={isOpen}
                  onClick={() => setOpen((state) => ({ ...state, [index]: !isOpen }))}
                >
                  {isOpen ? (
                    <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-500" />
                  ) : (
                    <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-500" />
                  )}
                  {summary.thumb ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={summary.thumb} alt="" loading="lazy" className="h-10 w-10 shrink-0 rounded-md bg-slate-100 object-cover" />
                  ) : null}
                  <span className="truncate text-[15px] text-deep">{summary.title}</span>
                </button>
                {controls}
              </div>
              {isOpen ? (
                <div className="border-t border-slate-100 p-4">
                  <FieldEditor fieldKey={`${index}`} value={item} onChange={(next) => update(index, next)} bare />
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      {value.length > 0 ? (
        <button
          type="button"
          onClick={() => copyAt(value.length - 1)}
          className="inline-flex items-center gap-2 rounded-lg border border-dashed border-teal/50 px-3 py-2 text-sm font-semibold text-teal hover:bg-mint"
        >
          <Plus aria-hidden="true" className="h-4 w-4" />
          Add another (copy of the last one)
        </button>
      ) : null}
    </div>
  );
}

function ObjectField({
  value,
  onChange,
}: {
  value: JsonObject;
  onChange: (value: Json) => void;
}) {
  const entries = Object.entries(value).filter(
    ([key, item]) => !isHidden(key) && !(Array.isArray(item) && item.length === 0),
  );

  return (
    <div className="space-y-5">
      {entries.map(([key, item]) => (
        <FieldEditor
          key={key}
          fieldKey={key}
          value={item}
          onChange={(next) => onChange({ ...value, [key]: next })}
          onUpload={(result) => onChange(withUpload(value, key, result))}
        />
      ))}
    </div>
  );
}

export function FieldEditor({
  fieldKey,
  value,
  onChange,
  onUpload,
  bare = false,
}: {
  fieldKey: string;
  value: Json;
  onChange: (value: Json) => void;
  onUpload?: (result: UploadResult) => void;
  /** Skip the heading; used for list items, which already show a summary row. */
  bare?: boolean;
}) {
  if (isRichText(value)) {
    return <RichTextField fieldKey={bare ? "text" : fieldKey} value={value} onChange={onChange} />;
  }
  if (Array.isArray(value)) {
    return <ArrayField fieldKey={fieldKey} value={value} onChange={onChange} />;
  }
  if (isObject(value)) {
    if (bare) return <ObjectField value={value} onChange={onChange} />;
    return (
      <fieldset className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
        <legend className="px-1 text-sm font-bold uppercase tracking-wide text-teal">{humanize(fieldKey)}</legend>
        <ObjectField value={value} onChange={onChange} />
      </fieldset>
    );
  }
  if (bare && typeof value === "string") {
    return <BareText value={value} onChange={onChange} />;
  }
  return <PrimitiveField fieldKey={fieldKey} value={value} onChange={onChange} onUpload={onUpload} />;
}

function BareText({ value, onChange }: { value: string; onChange: (value: Json) => void }) {
  const id = useId();
  return <TextInput id={id} value={value} onChange={onChange} multiline={value.length > 70} />;
}

export type { Json, JsonObject };
