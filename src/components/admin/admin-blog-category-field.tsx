"use client";

import { BriefcaseBusiness, PenLine, Plane } from "lucide-react";

import {
  BLOG_PILLARS,
  type BlogPillarId,
} from "@/lib/blog-categories";

type AdminBlogCategoryFieldProps = {
  label?: string;
  required?: boolean;
  value: string;
  onChange: (categoryName: string) => void;
};

type Kind = BlogPillarId | "custom";

function resolveKind(value: string): Kind {
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return "visa";
  if (
    trimmed === "visa consultancy" ||
    trimmed === "visa blog" ||
    trimmed === "visa insights" ||
    trimmed === "visa"
  ) {
    return "visa";
  }
  if (
    trimmed === "business consultancy" ||
    trimmed === "business blog" ||
    trimmed === "business insights" ||
    trimmed === "business"
  ) {
    return "business";
  }
  const pillar = BLOG_PILLARS.find(
    (item) =>
      item.label.toLowerCase() === trimmed ||
      item.chipLabel.toLowerCase() === trimmed ||
      item.id === trimmed
  );
  return pillar?.id ?? "custom";
}

export function AdminBlogCategoryField({
  label = "Category",
  required,
  value,
  onChange,
}: AdminBlogCategoryFieldProps) {
  const kind = resolveKind(value);
  const customName = kind === "custom" ? value : "";

  function selectKind(next: Kind) {
    if (next === "visa") onChange("Visa Blog");
    else if (next === "business") onChange("Business Blog");
    else onChange(customName || "");
  }

  return (
    <div className="sm:col-span-2">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
        {label}
        {required ? " *" : ""}
      </span>
      <p className="mb-3 text-xs leading-5 text-slate-500">
        Use <strong className="font-semibold text-[#073646]">Visa Blog</strong> or{" "}
        <strong className="font-semibold text-[#073646]">Business Blog</strong>{" "}
        for the main desks, or choose Custom and type any category name.
      </p>

      <div className="grid gap-2 sm:grid-cols-3">
        {BLOG_PILLARS.map((pillar) => {
          const active = kind === pillar.id;
          const Icon = pillar.id === "visa" ? Plane : BriefcaseBusiness;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => selectKind(pillar.id)}
              className={`rounded-2xl border px-3.5 py-3 text-left transition ${
                active
                  ? "border-[#d4af37] bg-[#073646] text-white shadow-[0_12px_28px_rgba(7,54,70,0.2)]"
                  : "border-[#073646]/12 bg-[#f7fbfc] text-[#073646] hover:border-[#d4af37]/5"
              }`}
            >
              <span
                className={`mb-2 flex h-8 w-8 items-center justify-center rounded-xl ${
                  active ? "bg-white/15 text-[#f5dfa1]" : "bg-white text-[#087d8c]"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="block text-sm font-semibold">{pillar.label}</span>
              <span
                className={`mt-1 block text-[11px] leading-4 ${
                  active ? "text-slate-300" : "text-slate-500"
                }`}
              >
                {pillar.shortLabel} desk stories
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => selectKind("custom")}
          className={`rounded-2xl border px-3.5 py-3 text-left transition ${
            kind === "custom"
              ? "border-[#d4af37] bg-[#073646] text-white shadow-[0_12px_28px_rgba(7,54,70,0.2)]"
              : "border-[#073646]/12 bg-[#f7fbfc] text-[#073646] hover:border-[#d4af37]/5"
          }`}
        >
          <span
            className={`mb-2 flex h-8 w-8 items-center justify-center rounded-xl ${
              kind === "custom"
                ? "bg-white/15 text-[#f5dfa1]"
                : "bg-white text-[#087d8c]"
            }`}
          >
            <PenLine className="h-4 w-4" />
          </span>
          <span className="block text-sm font-semibold">Custom</span>
          <span
            className={`mt-1 block text-[11px] leading-4 ${
              kind === "custom" ? "text-slate-300" : "text-slate-500"
            }`}
          >
            Any name you want
          </span>
        </button>
      </div>

      {kind === "custom" ? (
        <input
          type="text"
          required={required}
          value={customName}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. Embassy Updates, Student Tips, Market News"
          className="mt-3 w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-3 py-2.5 text-sm outline-none transition focus:border-[#d4af37] focus:bg-white"
        />
      ) : (
        <input type="hidden" value={value} readOnly />
      )}
    </div>
  );
}
