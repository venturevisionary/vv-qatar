"use client";

import { Plus, Trash2 } from "lucide-react";

import {
  blogLinkPresets,
  parseBlogLinks,
  type BlogLink,
  type BlogLinkKind,
} from "@/lib/blog-links";
import { siteConfig } from "@/data/site";

type AdminLinksFieldProps = {
  label: string;
  value: string;
  onChange: (json: string) => void;
};

const kinds: Array<{ value: BlogLinkKind; label: string }> = [
  { value: "website", label: "Website" },
  { value: "page", label: "Site page" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
];

function emptyLink(): BlogLink {
  return { label: "", url: "", kind: "website" };
}

export function AdminLinksField({ label, value, onChange }: AdminLinksFieldProps) {
  const links = parseBlogLinks(value);

  function update(next: BlogLink[]) {
    onChange(JSON.stringify(next));
  }

  function addPreset(preset: BlogLink) {
    update([...links, preset]);
  }

  return (
    <div className="sm:col-span-2">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
        {label}
      </span>
      <p className="mb-3 text-xs leading-5 text-slate-500">
        Add official pages, WhatsApp, email, or any website. These show on the
        public briefing as tappable buttons.
      </p>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {blogLinkPresets.map((preset) => (
          <button
            key={preset.url}
            type="button"
            onClick={() => addPreset(preset)}
            className="rounded-full border border-[#073646]/12 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#073646] hover:border-[#d4af37]"
          >
            + {preset.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() =>
            addPreset({
              kind: "whatsapp",
              label: "WhatsApp us",
              url: siteConfig.whatsappNumber,
            })
          }
          className="rounded-full border border-[#073646]/12 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#073646] hover:border-[#d4af37]"
        >
          + WhatsApp
        </button>
      </div>

      <div className="space-y-2.5">
        {links.map((link, index) => (
          <div
            key={`${index}-${link.kind}`}
            className="grid gap-2 rounded-xl border border-[#073646]/10 bg-[#f7fbfc] p-3 sm:grid-cols-[8.5rem_1fr_1fr_auto]"
          >
            <select
              value={link.kind || "website"}
              onChange={(event) => {
                const next = [...links];
                next[index] = {
                  ...link,
                  kind: event.target.value as BlogLinkKind,
                };
                update(next);
              }}
              className="rounded-lg border border-[#073646]/12 bg-white px-2 py-2 text-sm outline-none focus:border-[#d4af37]"
            >
              {kinds.map((kind) => (
                <option key={kind.value} value={kind.value}>
                  {kind.label}
                </option>
              ))}
            </select>
            <input
              value={link.label}
              onChange={(event) => {
                const next = [...links];
                next[index] = { ...link, label: event.target.value };
                update(next);
              }}
              placeholder="Button label"
              className="rounded-lg border border-[#073646]/12 bg-white px-3 py-2 text-sm outline-none focus:border-[#d4af37]"
            />
            <input
              value={link.url}
              onChange={(event) => {
                const next = [...links];
                next[index] = { ...link, url: event.target.value };
                update(next);
              }}
              placeholder={
                link.kind === "email"
                  ? "info@vvqatar.com"
                  : link.kind === "phone"
                    ? "+974 3310 1998"
                    : link.kind === "whatsapp"
                      ? siteConfig.whatsappNumber
                      : link.kind === "page"
                        ? "/eligibility"
                        : "https://"
              }
              className="rounded-lg border border-[#073646]/12 bg-white px-3 py-2 text-sm outline-none focus:border-[#d4af37]"
            />
            <button
              type="button"
              aria-label="Remove link"
              onClick={() => update(links.filter((_, i) => i !== index))}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => update([...links, emptyLink()])}
        className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#073646]/15 bg-white px-3 py-2 text-xs font-semibold text-[#073646] hover:border-[#d4af37]"
      >
        <Plus className="h-3.5 w-3.5" />
        Add another link
      </button>
    </div>
  );
}
