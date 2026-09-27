"use client";

import { useMemo, useState } from "react";
import { BriefcaseBusiness, PenLine, Plane } from "lucide-react";

import {
  businessServiceCategories,
  businessServices,
} from "@/data/business-services";
import { visaCategories } from "@/data/visa-types";
import {
  BLOG_PILLARS,
  getBlogPillar,
  type BlogPillarId,
} from "@/lib/blog-categories";

type AdminBlogCategoryFieldProps = {
  label?: string;
  required?: boolean;
  value: string;
  onChange: (categoryName: string) => void;
};

type Kind = BlogPillarId | "custom";

const VISA_TITLES = new Set(
  visaCategories.map((item) => item.title.toLowerCase())
);
const BUSINESS_TITLES = new Set([
  ...businessServiceCategories.map((item) => item.label.toLowerCase()),
  ...businessServices.map((item) => item.title.toLowerCase()),
]);

function initialKind(value: string): Kind {
  const key = value.trim().toLowerCase();
  if (!key) return "visa";
  if (VISA_TITLES.has(key)) return "visa";
  if (BUSINESS_TITLES.has(key)) return "business";
  const pillar = getBlogPillar(value);
  if (pillar && (key === "visa blog" || key === "business blog" || key === "visa" || key === "business")) {
    return pillar;
  }
  if (pillar === "visa" && VISA_TITLES.has(key)) return "visa";
  if (pillar === "business" && BUSINESS_TITLES.has(key)) return "business";
  // Known pillar labels without a topic → that desk
  if (pillar === "visa" && (key.includes("visa blog") || key === "visa consultancy")) {
    return "visa";
  }
  if (
    pillar === "business" &&
    (key.includes("business blog") || key === "business consultancy")
  ) {
    return "business";
  }
  if (pillar) {
    // Mapped topic already covered above; remaining pillar hits are bare labels
    return pillar;
  }
  return "custom";
}

export function AdminBlogCategoryField({
  label = "Category",
  required,
  value,
  onChange,
}: AdminBlogCategoryFieldProps) {
  const [kind, setKind] = useState<Kind>(() => initialKind(value));
  const [customName, setCustomName] = useState(() =>
    initialKind(value) === "custom" ? value : ""
  );

  const businessGroups = useMemo(
    () =>
      businessServiceCategories.map((category) => ({
        id: category.id,
        label: category.label,
        services: businessServices.filter(
          (service) => service.category === category.id
        ),
      })),
    []
  );

  const visaValue = VISA_TITLES.has(value.trim().toLowerCase())
    ? value
    : visaCategories[0]?.title || "Student Visa";

  const businessValue = BUSINESS_TITLES.has(value.trim().toLowerCase())
    ? value
    : businessGroups[0]?.services[0]?.title ||
      businessServiceCategories[0]?.label ||
      "";

  function selectKind(next: Kind) {
    setKind(next);
    if (next === "visa") {
      onChange(
        VISA_TITLES.has(value.trim().toLowerCase())
          ? value
          : visaCategories[0]?.title || "Student Visa"
      );
      return;
    }
    if (next === "business") {
      onChange(
        BUSINESS_TITLES.has(value.trim().toLowerCase())
          ? value
          : businessGroups[0]?.services[0]?.title ||
              businessServiceCategories[0]?.label ||
              "Business Setup Consultancy"
      );
      return;
    }
    onChange(customName.trim() ? customName : "");
  }

  return (
    <div className="sm:col-span-2">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
        {label}
        {required ? " *" : ""}
      </span>
      <p className="mb-3 text-xs leading-5 text-slate-500">
        Choose <strong className="font-semibold text-[#073646]">Visa Blog</strong>{" "}
        or <strong className="font-semibold text-[#073646]">Business Blog</strong>
        , then pick the pathway / service from the dropdown. Custom stays separate.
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
                {pillar.id === "visa"
                  ? "Visa pathways dropdown"
                  : "Services by category"}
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
            Type any name
          </span>
        </button>
      </div>

      {kind === "visa" ? (
        <div className="mt-3 rounded-2xl border border-[#087d8c]/25 bg-[#f3fafb] p-3.5">
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087d8c]">
              Visa category
              {required ? " *" : ""}
            </span>
            <select
              required={required}
              value={visaValue}
              onChange={(e) => onChange(e.target.value)}
              className="w-full rounded-xl border border-[#073646]/12 bg-white px-3 py-2.5 text-sm text-[#073646] outline-none transition focus:border-[#d4af37]"
            >
              {visaCategories.map((item) => (
                <option key={item.slug} value={item.title}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>
          <p className="mt-2 text-[11px] leading-4 text-slate-500">
            Selected pathway becomes this post&apos;s category under Visa Blog.
          </p>
        </div>
      ) : null}

      {kind === "business" ? (
        <div className="mt-3 rounded-2xl border border-[#d4af37]/35 bg-[#fffdf6] p-3.5">
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087d8c]">
              Business service
              {required ? " *" : ""}
            </span>
            <select
              required={required}
              value={businessValue}
              onChange={(e) => onChange(e.target.value)}
              className="w-full rounded-xl border border-[#073646]/12 bg-white px-3 py-2.5 text-sm text-[#073646] outline-none transition focus:border-[#d4af37]"
            >
              {businessGroups.map((group) => (
                <optgroup key={group.id} label={group.label}>
                  <option value={group.label}>{group.label} (category)</option>
                  {group.services.map((service) => (
                    <option key={service.slug} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <p className="mt-2 text-[11px] leading-4 text-slate-500">
            Grouped by category — pick the group or a specific service.
          </p>
        </div>
      ) : null}

      {kind === "custom" ? (
        <div className="mt-3 rounded-2xl border border-[#073646]/12 bg-[#f7fbfc] p-3.5">
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087d8c]">
              Custom category name
              {required ? " *" : ""}
            </span>
            <input
              type="text"
              required={required}
              autoFocus
              value={customName}
              onChange={(e) => {
                setCustomName(e.target.value);
                onChange(e.target.value);
              }}
              placeholder="e.g. Embassy Updates, Student Tips, Market News"
              className="w-full rounded-xl border border-[#073646]/12 bg-white px-3 py-2.5 text-sm text-[#073646] outline-none transition focus:border-[#d4af37]"
            />
          </label>
          <p className="mt-2 text-[11px] leading-4 text-slate-500">
            Shows as its own Insights chip — separate from Visa / Business.
          </p>
        </div>
      ) : null}
    </div>
  );
}
