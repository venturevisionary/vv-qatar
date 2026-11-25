"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { AdminBlogCategoryField } from "@/components/admin/admin-blog-category-field";
import {
  AdminCountryPickerField,
  type AdminCountryOption,
} from "@/components/admin/admin-country-picker-field";
import { AdminImageField } from "@/components/admin/admin-image-field";
import { AdminLinksField } from "@/components/admin/admin-links-field";
import { AdminRichTextEditor } from "@/components/admin/admin-rich-text-editor";
import { AdminPanel } from "@/components/admin/admin-ui";
import { showError, showSuccess } from "@/lib/sweetalert";

export type AdminField = {
  name: string;
  label: string;
  type?:
    | "text"
    | "textarea"
    | "richtext"
    | "number"
    | "url"
    | "email"
    | "checkbox"
    | "select"
    | "image"
    | "links"
    | "blog-category"
    | "country";
  placeholder?: string;
  /** Short helper under the label (SEO format notes, etc.) */
  hint?: string;
  required?: boolean;
  defaultValue?: string;
  /** Only render (and validate) this field when another field has the given value. */
  showWhen?: { field: string; equals: string };
  options?: Array<{ value: string; label: string; group?: string }>;
  countryOptions?: AdminCountryOption[];
};

function isFieldVisible(
  field: AdminField,
  values: Record<string, string | boolean>
) {
  if (!field.showWhen) return true;
  return String(values[field.showWhen.field] ?? "") === field.showWhen.equals;
}

function groupOptions(options: NonNullable<AdminField["options"]>) {
  const groups: Array<{ label?: string; items: typeof options }> = [];
  for (const opt of options) {
    const last = groups[groups.length - 1];
    if (last && last.label === opt.group) {
      last.items.push(opt);
    } else {
      groups.push({ label: opt.group, items: [opt] });
    }
  }
  return groups;
}

type AdminResourceFormProps = {
  title?: string;
  description?: string;
  endpoint: string;
  fields: AdminField[];
  submitLabel?: string;
  method?: "POST" | "PATCH";
  initialValues?: Record<string, string | boolean | number | null | undefined>;
  recordId?: string;
  onDone?: () => void;
  embed?: boolean;
  transformBody?: (
    values: Record<string, string | boolean>
  ) => Record<string, unknown>;
};

function toFormValues(
  fields: AdminField[],
  initial?: Record<string, string | boolean | number | null | undefined>
) {
  const values: Record<string, string | boolean> = {};
  for (const field of fields) {
    const raw = initial?.[field.name];
    if (field.type === "checkbox") {
      values[field.name] = Boolean(raw);
    } else if (field.type === "links") {
      values[field.name] = raw ? String(raw) : "[]";
    } else if (field.type === "blog-category") {
      values[field.name] =
        raw === null || raw === undefined || raw === ""
          ? "Student Visa"
          : String(raw);
    } else if (raw === null || raw === undefined || raw === "") {
      values[field.name] = field.defaultValue ?? "";
    } else {
      values[field.name] = String(raw);
    }
  }
  return values;
}

export function AdminResourceForm(props: AdminResourceFormProps) {
  return (
    <AdminResourceFormInner
      key={`${props.method}-${props.recordId ?? "new"}`}
      {...props}
    />
  );
}

function AdminResourceFormInner({
  title,
  description,
  endpoint,
  fields,
  submitLabel = "Save",
  method = "POST",
  initialValues,
  recordId,
  onDone,
  embed = false,
  transformBody,
}: AdminResourceFormProps) {
  const router = useRouter();
  const [values, setValues] = useState(() => toFormValues(fields, initialValues));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setOk(null);
    try {
      for (const field of fields) {
        if (!field.required || !isFieldVisible(field, values)) continue;
        const val = values[field.name];
        if (field.type === "checkbox" || field.type === "links") continue;
        const text =
          field.type === "richtext"
            ? String(val || "")
                .replace(/<[^>]+>/g, "")
                .replace(/&nbsp;/g, " ")
                .trim()
            : String(val || "").trim();
        if (!text) {
          setError(`${field.label} is required`);
          setLoading(false);
          await showError("Missing field", `${field.label} is required.`);
          return;
        }
      }

      const base = transformBody ? transformBody(values) : values;
      const payload =
        method === "PATCH" ? { ...base, id: recordId } : base;

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Save failed");
        await showError("Save failed", data.error || "Could not save changes.");
        return;
      }
      setOk(method === "PATCH" ? "Updated successfully" : "Created successfully");
      if (method === "POST") {
        setValues(toFormValues(fields));
      }
      router.refresh();
      onDone?.();
      await showSuccess(
        method === "PATCH" ? "Updated" : "Created",
        method === "PATCH"
          ? "Your changes were saved successfully."
          : "New item created successfully."
      );
    } catch {
      setError("Save failed");
      await showError("Save failed", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const form = (
    <form onSubmit={onSubmit}>
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.filter((field) => isFieldVisible(field, values)).map((field) =>
          field.type === "blog-category" ? (
            <AdminBlogCategoryField
              key={field.name}
              label={field.label}
              required={field.required}
              value={String(values[field.name] ?? "Student Visa")}
              onChange={(categoryName) =>
                setValues((prev) => ({ ...prev, [field.name]: categoryName }))
              }
            />
          ) : field.type === "country" ? (
            <AdminCountryPickerField
              key={field.name}
              label={field.label}
              required={field.required}
              placeholder={field.placeholder}
              value={String(values[field.name] ?? "")}
              options={field.countryOptions ?? []}
              onChange={(countryId) =>
                setValues((prev) => ({ ...prev, [field.name]: countryId }))
              }
            />
          ) : field.type === "image" ? (
            <AdminImageField
              key={field.name}
              label={field.label}
              required={field.required}
              placeholder={field.placeholder}
              value={String(values[field.name] ?? "")}
              onChange={(url) =>
                setValues((prev) => ({ ...prev, [field.name]: url }))
              }
            />
          ) : field.type === "links" ? (
            <AdminLinksField
              key={field.name}
              label={field.label}
              value={String(values[field.name] ?? "[]")}
              onChange={(json) =>
                setValues((prev) => ({ ...prev, [field.name]: json }))
              }
            />
          ) : field.type === "richtext" ? (
            <div key={field.name} className="sm:col-span-2">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                {field.label}
              </span>
              {field.hint ? (
                <p className="mb-2 text-xs leading-5 text-slate-500">{field.hint}</p>
              ) : null}
              <AdminRichTextEditor
                value={String(values[field.name] ?? "")}
                placeholder={field.placeholder}
                onChange={(html) =>
                  setValues((prev) => ({ ...prev, [field.name]: html }))
                }
              />
            </div>
          ) : (
            <label
              key={field.name}
              className={`block ${
                field.type === "textarea" ||
                field.name === "metaTitle" ||
                field.name === "metaDesc" ||
                field.name === "h1"
                  ? "sm:col-span-2"
                  : ""
              }`}
            >
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                {field.label}
              </span>
              {field.hint ? (
                <p className="mb-2 text-xs leading-5 text-slate-500">{field.hint}</p>
              ) : null}
              {field.type === "textarea" ? (
                <textarea
                  required={field.required}
                  rows={4}
                  value={String(values[field.name] ?? "")}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                  }
                  placeholder={field.placeholder}
                  className="w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-3 py-2.5 text-sm outline-none transition focus:border-[#d4af37] focus:bg-white"
                />
              ) : field.type === "checkbox" ? (
                <input
                  type="checkbox"
                  checked={Boolean(values[field.name])}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      [field.name]: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-[#d4af37]"
                />
              ) : field.type === "select" ? (
                <select
                  required={field.required}
                  value={String(values[field.name] ?? "")}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-3 py-2.5 text-sm outline-none transition focus:border-[#d4af37] focus:bg-white"
                >
                  <option value="">{field.placeholder || "Select…"}</option>
                  {groupOptions(field.options || []).map((group, index) =>
                    group.label ? (
                      <optgroup key={`${group.label}-${index}`} label={group.label}>
                        {group.items.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </optgroup>
                    ) : (
                      group.items.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))
                    )
                  )}
                </select>
              ) : (
                <input
                  type={field.type || "text"}
                  required={field.required}
                  value={String(values[field.name] ?? "")}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                  }
                  placeholder={field.placeholder}
                  className="w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-3 py-2.5 text-sm outline-none transition focus:border-[#d4af37] focus:bg-white"
                />
              )}
            </label>
          )
        )}
      </div>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      {ok && <p className="mt-3 text-sm text-emerald-700">{ok}</p>}
      <button
        type="submit"
        disabled={loading}
        className="mt-5 rounded-full bg-[#073646] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#087d8c] disabled:opacity-60"
      >
        {loading ? "Saving…" : submitLabel}
      </button>
    </form>
  );

  if (embed) return form;

  return (
    <AdminPanel title={title} description={description}>
      {form}
    </AdminPanel>
  );
}

type AdminEditButtonProps = {
  endpoint: string;
  id: string;
  title?: string;
  fields: AdminField[];
  initialValues: Record<string, string | boolean | number | null | undefined>;
  /** Load the full record (including large HTML) only when the editor opens. */
  fetchOnOpen?: boolean;
  transformBody?: (
    values: Record<string, string | boolean>
  ) => Record<string, unknown>;
};

export function AdminEditButton({
  endpoint,
  id,
  title = "Edit",
  fields,
  initialValues,
  fetchOnOpen = false,
  transformBody,
}: AdminEditButtonProps) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(initialValues);
  const [loading, setLoading] = useState(false);

  async function openEditor() {
    setOpen(true);
    if (!fetchOnOpen) {
      setValues(initialValues);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${endpoint}?id=${encodeURIComponent(id)}`);
      const data = await res.json().catch(() => ({}));
      const post = data.post as
        | {
            title?: string;
            h1?: string | null;
            coverImage?: string | null;
            content?: string;
            links?: unknown;
            metaTitle?: string | null;
            metaDesc?: string | null;
            publishedBy?: string | null;
            isPublished?: boolean;
            category?: { name?: string | null } | null;
          }
        | undefined;
      if (res.ok && post) {
        setValues({
          title: post.title ?? "",
          h1: post.h1 ?? "",
          coverImage: post.coverImage ?? "",
          content: post.content ?? "",
          category: post.category?.name ?? "Student Visa",
          links: JSON.stringify(post.links ?? []),
          metaTitle: post.metaTitle ?? "",
          metaDesc: post.metaDesc ?? "",
          publishedBy: post.publishedBy ?? "",
          isPublished: Boolean(post.isPublished),
        });
      } else {
        setValues(initialValues);
        await showError("Could not load post", data.error || "Try again.");
      }
    } catch {
      setValues(initialValues);
      await showError("Could not load post", "Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => void openEditor()}
        className="rounded-full border border-[#073646]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#073646] hover:border-[#087d8c]"
      >
        Edit
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#041f29]/55 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#073646]/10 bg-white p-5 shadow-2xl sm:p-6">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                  Edit record
                </p>
                <h3 className="font-heading text-2xl text-[#073646]">{title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#073646]/12 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-[#edf4f6]"
              >
                Close
              </button>
            </div>
            {loading ? (
              <p className="py-10 text-center text-sm text-slate-500">Loading editor…</p>
            ) : (
              <AdminResourceForm
                embed
                method="PATCH"
                endpoint={endpoint}
                fields={fields}
                recordId={id}
                initialValues={values}
                transformBody={transformBody}
                submitLabel="Save changes"
                onDone={() => setOpen(false)}
              />
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
