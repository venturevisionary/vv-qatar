"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Save } from "lucide-react";

import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import {
  META_DESC_HINT,
  META_DESC_MAX,
  metaDescStatus,
  SEO_TITLE_HINT,
} from "@/lib/seo-copy";
import type { SiteSeoConfig } from "@/lib/site-seo";
import { showError, showSuccess } from "@/lib/sweetalert";

function fieldClass() {
  return "w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-3 py-2.5 text-sm outline-none transition focus:border-[#d4af37] focus:bg-white";
}

function labelClass() {
  return "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]";
}

export function AdminSiteSeoClient({
  initialSeo,
  canEdit,
}: {
  initialSeo: SiteSeoConfig;
  canEdit: boolean;
}) {
  const router = useRouter();
  const [seo, setSeo] = useState(initialSeo);
  const [saving, setSaving] = useState(false);
  const descStatus = metaDescStatus(seo.metaDescription);

  async function save() {
    if (!canEdit) {
      await showError("Only SUPER_ADMIN can update site SEO");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/cms/site-seo", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(seo),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        await showError(data.error || "Could not save SEO settings");
        return;
      }
      if (data.seo) setSeo(data.seo);
      await showSuccess("Site SEO saved");
      router.refresh();
    } catch {
      await showError("Could not save SEO settings");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Site SEO"
        description="Default title, meta description, keywords, Open Graph image, and LinkedIn / Organization schema for the whole site."
        actions={
          <button
            type="button"
            disabled={!canEdit || saving}
            onClick={() => void save()}
            className="inline-flex items-center gap-2 rounded-full bg-[#073646] px-4 py-2 text-sm font-semibold text-white hover:bg-[#087d8c] disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? "Saving…" : "Save SEO"}
          </button>
        }
      />

      <AdminPanel title="Default metadata" description={SEO_TITLE_HINT}>
        <div className="grid gap-4">
          <div>
            <label className={labelClass()}>Default SEO title</label>
            <input
              className={fieldClass()}
              value={seo.defaultTitle}
              disabled={!canEdit}
              onChange={(e) =>
                setSeo((prev) => ({ ...prev, defaultTitle: e.target.value }))
              }
            />
          </div>
          <div>
            <label className={labelClass()}>Default meta description</label>
            <p className="mb-2 text-xs text-slate-500">{META_DESC_HINT}</p>
            <textarea
              className={`${fieldClass()} min-h-[110px]`}
              value={seo.metaDescription}
              disabled={!canEdit}
              maxLength={META_DESC_MAX + 40}
              onChange={(e) =>
                setSeo((prev) => ({ ...prev, metaDescription: e.target.value }))
              }
            />
            <p
              className={`mt-1.5 text-xs ${
                descStatus.ok ? "text-emerald-700" : "text-amber-700"
              }`}
            >
              {descStatus.label}
            </p>
          </div>
          <div>
            <label className={labelClass()}>Keywords (comma-separated)</label>
            <textarea
              className={`${fieldClass()} min-h-[80px]`}
              value={seo.keywords.join(", ")}
              disabled={!canEdit}
              onChange={(e) =>
                setSeo((prev) => ({
                  ...prev,
                  keywords: e.target.value
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
                }))
              }
            />
          </div>
          <div>
            <label className={labelClass()}>Open Graph image path or URL</label>
            <input
              className={fieldClass()}
              value={seo.ogImage}
              disabled={!canEdit}
              placeholder="/og.png"
              onChange={(e) =>
                setSeo((prev) => ({ ...prev, ogImage: e.target.value }))
              }
            />
          </div>
        </div>
      </AdminPanel>

      <AdminPanel
        title="LinkedIn & Organization schema"
        description="LinkedIn company URL is included in schema.org sameAs and shown with other social links in the footer."
      >
        <div className="grid gap-4">
          <div>
            <label className={labelClass()}>LinkedIn company URL</label>
            <input
              className={fieldClass()}
              value={seo.linkedInUrl}
              disabled={!canEdit}
              placeholder="https://www.linkedin.com/company/…"
              onChange={(e) =>
                setSeo((prev) => ({ ...prev, linkedInUrl: e.target.value }))
              }
            />
          </div>
          <div>
            <label className={labelClass()}>Extra sameAs URLs (one per line)</label>
            <textarea
              className={`${fieldClass()} min-h-[90px]`}
              value={seo.sameAs.join("\n")}
              disabled={!canEdit}
              placeholder="https://…"
              onChange={(e) =>
                setSeo((prev) => ({
                  ...prev,
                  sameAs: e.target.value
                    .split("\n")
                    .map((item) => item.trim())
                    .filter(Boolean),
                }))
              }
            />
          </div>
        </div>
      </AdminPanel>
    </div>
  );
}
