"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { showConfirm, showError, showSuccess } from "@/lib/sweetalert";

type TogglePublishButtonProps = {
  endpoint: string;
  id: string;
  published: boolean;
  publishField?: string;
  activeLabel?: string;
  inactiveLabel?: string;
};

export function TogglePublishButton({
  endpoint,
  id,
  published,
  publishField = "isPublished",
  activeLabel = "Published",
  inactiveLabel = "Draft",
}: TogglePublishButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function toggle() {
    setLoading(true);
    try {
      const res = await fetch(endpoint, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, [publishField]: !published }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        await showError("Update failed", data.error || "Could not update status.");
        return;
      }
      router.refresh();
      await showSuccess(
        published ? "Moved to draft" : "Published",
        published
          ? "This item is now unpublished."
          : "This item is now live."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={loading}
      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
        published
          ? "bg-[#d4af37]/20 text-[#073646] ring-1 ring-[#d4af37]/40"
          : "bg-[#073646]/8 text-slate-600 ring-1 ring-[#073646]/10"
      }`}
    >
      {loading ? "…" : published ? activeLabel : inactiveLabel}
    </button>
  );
}

type DeleteButtonProps = {
  endpoint: string;
  id: string;
  label?: string;
};

export function DeleteButton({ endpoint, id, label = "Delete" }: DeleteButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onDelete() {
    const ok = await showConfirm(
      "Delete permanently?",
      "This action cannot be undone.",
      "Yes, delete"
    );
    if (!ok) return;

    setLoading(true);
    try {
      const url = new URL(endpoint, window.location.origin);
      url.searchParams.set("id", id);
      const res = await fetch(`${url.pathname}${url.search}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        await showError("Delete failed", data.error || "Could not delete item.");
        return;
      }
      router.refresh();
      await showSuccess("Deleted", "The item was removed successfully.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={onDelete}
      disabled={loading}
      className="rounded-full border border-red-200/80 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-60"
    >
      {loading ? "…" : label}
    </button>
  );
}

type LeadStatusSelectProps = {
  id: string;
  status: string;
  kind: "contact" | "eligibility" | "callback";
};

export function LeadStatusSelect({ id, status, kind }: LeadStatusSelectProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onChange(next: string) {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, kind, status: next }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        await showError(
          "Status update failed",
          data.error || "Could not update lead status."
        );
        return;
      }
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <select
      value={status}
      disabled={loading}
      onChange={(e) => void onChange(e.target.value)}
      className="rounded-lg border border-[#073646]/15 bg-white px-2 py-1.5 text-xs"
    >
      <option value="NEW">NEW</option>
      <option value="CONTACTED">CONTACTED</option>
      <option value="CONVERTED">CONVERTED</option>
      <option value="CLOSED">CLOSED</option>
    </select>
  );
}
