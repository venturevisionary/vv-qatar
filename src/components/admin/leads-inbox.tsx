"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownUp,
  BellRing,
  Building2,
  CalendarClock,
  ChevronRight,
  CircleCheck,
  ClipboardList,
  Copy,
  Download,
  ExternalLink,
  Gauge,
  Globe2,
  Inbox,
  Mail,
  MessageCircle,
  MessageSquareText,
  Newspaper,
  Phone,
  PhoneCall,
  Search,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
  X,
  type LucideIcon,
} from "lucide-react";

import type { AdminLead, LeadSource, LeadStatusValue } from "@/lib/admin-leads";
import { showConfirm, showError, showSuccess } from "@/lib/sweetalert";

type SourceMeta = {
  label: string;
  short: string;
  description: string;
  icon: LucideIcon;
  /** Solid accent used for icons, dots, and avatars. */
  color: string;
  /** Soft tint used for badges and selected states. */
  tint: string;
};

const SOURCES: Record<LeadSource, SourceMeta> = {
  contact: {
    label: "Contact form",
    short: "Contact",
    description: "Full message from the contact page",
    icon: MessageSquareText,
    color: "#087d8c",
    tint: "#e3f4f6",
  },
  popup: {
    label: "Welcome popup",
    short: "Popup",
    description: "Free consultation popup",
    icon: Sparkles,
    color: "#7c3aed",
    tint: "#f1eafe",
  },
  intake: {
    label: "Quick intake",
    short: "Intake",
    description: "Homepage & country page forms",
    icon: ClipboardList,
    color: "#2563eb",
    tint: "#e7effe",
  },
  business: {
    label: "Business enquiry",
    short: "Business",
    description: "Business consultancy service forms",
    icon: Building2,
    color: "#0f766e",
    tint: "#ccfbf1",
  },
  eligibility: {
    label: "Eligibility check",
    short: "Eligibility",
    description: "Scored visa readiness assessment",
    icon: Gauge,
    color: "#059669",
    tint: "#e2f6ee",
  },
  callback: {
    label: "Callback request",
    short: "Callback",
    description: "Asked us to phone them",
    icon: PhoneCall,
    color: "#ea580c",
    tint: "#fdede3",
  },
  newsletter: {
    label: "Newsletter",
    short: "Newsletter",
    description: "Subscribed to visa updates",
    icon: Newspaper,
    color: "#b8860b",
    tint: "#faf2dc",
  },
};

const SOURCE_ORDER: LeadSource[] = [
  "contact",
  "popup",
  "intake",
  "business",
  "eligibility",
  "callback",
  "newsletter",
];

const STATUSES: Array<{ value: LeadStatusValue; label: string; color: string; tint: string }> = [
  { value: "NEW", label: "New", color: "#b45309", tint: "#fef3c7" },
  { value: "CONTACTED", label: "Contacted", color: "#1d4ed8", tint: "#dbeafe" },
  { value: "CONVERTED", label: "Converted", color: "#047857", tint: "#d1fae5" },
  { value: "CLOSED", label: "Closed", color: "#475569", tint: "#e2e8f0" },
];

const STATUS_BY_VALUE = Object.fromEntries(STATUSES.map((s) => [s.value, s])) as Record<
  LeadStatusValue,
  (typeof STATUSES)[number]
>;

type StatusFilter = "ALL" | LeadStatusValue;

const DAY = 24 * 60 * 60 * 1000;

function timeAgo(iso: string, now: number) {
  const diff = now - new Date(iso).getTime();
  const minutes = Math.round(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.round(days / 30);
  return months < 12 ? `${months}mo ago` : `${Math.round(months / 12)}y ago`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Qatar",
  });
}

function initials(name: string) {
  const parts = name.trim().split(/[\s._-]+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "?";
}

function whatsappHref(phone?: string) {
  const digits = phone?.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : undefined;
}

function csvCell(value: string | undefined | null) {
  const text = (value ?? "").replace(/\r?\n/g, " ");
  return /[",]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function exportCsv(leads: AdminLead[]) {
  const header = ["Received", "Source", "Name", "Email", "Phone", "Status", "Request", "Captured on", "Message"];
  const rows = leads.map((lead) =>
    [
      formatDate(lead.createdAt),
      SOURCES[lead.source].label,
      lead.name,
      lead.email,
      lead.phone,
      lead.status ?? "Subscribed",
      lead.title,
      lead.pageLabel,
      lead.message,
    ]
      .map(csvCell)
      .join(",")
  );
  const blob = new Blob([[header.join(","), ...rows].join("\n")], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export function LeadsInbox({
  leads: initialLeads,
  generatedAt,
}: {
  leads: AdminLead[];
  /** Server render time — keeps relative dates stable between server and client. */
  generatedAt: string;
}) {
  const router = useRouter();
  const now = new Date(generatedAt).getTime();
  const [statusOverrides, setStatusOverrides] = useState<Record<string, LeadStatusValue>>({});
  const [deleted, setDeleted] = useState<Set<string>>(() => new Set());
  const [source, setSource] = useState<LeadSource | "all">("all");
  const [status, setStatus] = useState<StatusFilter>("ALL");
  const [query, setQuery] = useState("");
  const [sortNewest, setSortNewest] = useState(true);
  const [openId, setOpenId] = useState<string | null>(null);

  const leads = useMemo(
    () =>
      initialLeads
        .filter((lead) => !deleted.has(lead.id))
        .map((lead) =>
          statusOverrides[lead.id] ? { ...lead, status: statusOverrides[lead.id] } : lead
        ),
    [initialLeads, deleted, statusOverrides]
  );

  const stats = useMemo(() => {
    const pipeline = leads.filter((lead) => lead.status !== null);
    const converted = pipeline.filter((lead) => lead.status === "CONVERTED").length;
    const bySource = Object.fromEntries(SOURCE_ORDER.map((s) => [s, 0])) as Record<LeadSource, number>;
    const newBySource = { ...bySource };
    for (const lead of leads) {
      bySource[lead.source] += 1;
      if (lead.status === "NEW") newBySource[lead.source] += 1;
    }
    return {
      total: leads.length,
      newCount: pipeline.filter((lead) => lead.status === "NEW").length,
      thisWeek: leads.filter((lead) => now - new Date(lead.createdAt).getTime() < 7 * DAY).length,
      today: leads.filter((lead) => now - new Date(lead.createdAt).getTime() < DAY).length,
      conversion: pipeline.length ? Math.round((converted / pipeline.length) * 100) : 0,
      converted,
      pipelineCount: pipeline.length,
      bySource,
      newBySource,
    };
  }, [leads, now]);

  const statusCounts = useMemo(() => {
    const scoped = source === "all" ? leads : leads.filter((lead) => lead.source === source);
    const counts: Record<StatusFilter, number> = {
      ALL: scoped.length,
      NEW: 0,
      CONTACTED: 0,
      CONVERTED: 0,
      CLOSED: 0,
    };
    for (const lead of scoped) if (lead.status) counts[lead.status] += 1;
    return counts;
  }, [leads, source]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = leads.filter((lead) => {
      if (source !== "all" && lead.source !== source) return false;
      if (status !== "ALL" && lead.status !== status) return false;
      if (!q) return true;
      return [lead.name, lead.email, lead.phone, lead.title, lead.preview, lead.pageLabel, lead.message]
        .filter(Boolean)
        .some((field) => field!.toLowerCase().includes(q));
    });
    return sortNewest ? list : [...list].reverse();
  }, [leads, source, status, query, sortNewest]);

  const openLead = openId ? leads.find((lead) => lead.id === openId) ?? null : null;

  async function updateStatus(lead: AdminLead, next: LeadStatusValue) {
    const previous = lead.status;
    setStatusOverrides((prev) => ({ ...prev, [lead.id]: next }));
    const res = await fetch("/api/cms/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: lead.id, kind: lead.apiKind, status: next }),
    }).catch(() => null);
    if (!res?.ok) {
      setStatusOverrides((prev) => {
        const copy = { ...prev };
        if (previous) copy[lead.id] = previous;
        else delete copy[lead.id];
        return copy;
      });
      await showError("Status update failed", "Could not update this lead. Please try again.");
      return;
    }
    router.refresh();
  }

  async function deleteLead(lead: AdminLead) {
    const ok = await showConfirm(
      "Delete this lead?",
      `${lead.name} (${SOURCES[lead.source].label}) will be removed permanently.`,
      "Yes, delete"
    );
    if (!ok) return;
    const res = await fetch(
      `/api/cms/leads?kind=${lead.apiKind}&id=${encodeURIComponent(lead.id)}`,
      { method: "DELETE" }
    ).catch(() => null);
    if (!res?.ok) {
      await showError("Delete failed", "Could not delete this lead.");
      return;
    }
    setDeleted((prev) => new Set(prev).add(lead.id));
    setOpenId(null);
    router.refresh();
    await showSuccess("Lead deleted", "The lead was removed.");
  }

  const hasFilters = source !== "all" || status !== "ALL" || query.trim() !== "";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#073646]/6 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#087d8c] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#087d8c]" />
            </span>
            Lead collector
          </p>
          <h1 className="font-heading mt-3 text-3xl text-[#073646] sm:text-4xl">Lead Inbox</h1>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Every enquiry from the website in one place — see where each lead came from, follow up
            in one click, and move it through your pipeline.
          </p>
        </div>
        <button
          type="button"
          onClick={() => exportCsv(filtered)}
          disabled={filtered.length === 0}
          className="inline-flex items-center gap-2 rounded-full border border-[#073646]/12 bg-white px-4 py-2.5 text-sm font-semibold text-[#073646] shadow-sm transition hover:border-[#087d8c] hover:text-[#087d8c] disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          Export CSV
          <span className="rounded-full bg-[#073646]/6 px-2 py-0.5 text-xs">{filtered.length}</span>
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <KpiCard
          icon={Inbox}
          label="Total leads"
          value={stats.total}
          hint={`${stats.today} in the last 24 hours`}
          accent="#073646"
        />
        <KpiCard
          icon={BellRing}
          label="Needs follow-up"
          value={stats.newCount}
          hint={stats.newCount ? "New leads waiting for a reply" : "Inbox zero — nice work"}
          accent="#d4af37"
          highlight={stats.newCount > 0}
          onClick={() => {
            setStatus("NEW");
            setSource("all");
          }}
        />
        <KpiCard
          icon={CalendarClock}
          label="Last 7 days"
          value={stats.thisWeek}
          hint="Leads captured this week"
          accent="#087d8c"
        />
        <KpiCard
          icon={TrendingUp}
          label="Conversion rate"
          value={`${stats.conversion}%`}
          hint={`${stats.converted} of ${stats.pipelineCount} leads converted`}
          accent="#059669"
          progress={stats.conversion}
        />
      </div>

      {/* Source picker */}
      <div className="rounded-3xl border border-[#073646]/10 bg-white p-4 shadow-[0_12px_36px_rgba(7,54,70,0.05)] sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c]">
            Where leads come from
          </p>
          {source !== "all" ? (
            <button
              type="button"
              onClick={() => setSource("all")}
              className="text-xs font-semibold text-slate-500 hover:text-[#073646]"
            >
              Show all sources
            </button>
          ) : null}
        </div>
        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 xl:grid-cols-6">
          {SOURCE_ORDER.map((key) => {
            const meta = SOURCES[key];
            const Icon = meta.icon;
            const active = source === key;
            const count = stats.bySource[key];
            const fresh = stats.newBySource[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSource(active ? "all" : key)}
                className={`group relative overflow-hidden rounded-2xl border p-3.5 text-left transition ${
                  active
                    ? "shadow-[0_10px_30px_rgba(7,54,70,0.12)]"
                    : "border-[#073646]/8 bg-[#fbfdfd] hover:-translate-y-0.5 hover:border-[#073646]/15 hover:bg-white"
                }`}
                style={active ? { borderColor: meta.color, background: meta.tint } : undefined}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm"
                    style={{ background: meta.color }}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  {fresh > 0 ? (
                    <span className="rounded-full bg-[#fef3c7] px-2 py-0.5 text-[10px] font-bold text-[#b45309]">
                      {fresh} new
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-2xl font-bold leading-none tracking-tight text-[#073646] tabular-nums">
                  {count}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#073646]">{meta.label}</p>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500">{meta.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Toolbar + list */}
      <div className="overflow-hidden rounded-3xl border border-[#073646]/10 bg-white shadow-[0_12px_36px_rgba(7,54,70,0.05)]">
        <div className="flex flex-col gap-3 border-b border-[#073646]/8 bg-[#f7fbfc] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(["ALL", ...STATUSES.map((s) => s.value)] as StatusFilter[]).map((value) => {
              const active = status === value;
              const meta = value === "ALL" ? null : STATUS_BY_VALUE[value];
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setStatus(value)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#073646] text-white shadow-sm"
                      : "bg-white text-slate-600 ring-1 ring-[#073646]/10 hover:text-[#073646]"
                  }`}
                >
                  {meta ? (
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: meta.color }} />
                  ) : null}
                  {meta ? meta.label : "All"}
                  <span className={active ? "text-white/70" : "text-slate-400"}>
                    {statusCounts[value]}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex gap-2">
            <label className="relative flex-1 lg:w-72 lg:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, email, phone, country…"
                className="w-full rounded-full border border-[#073646]/12 bg-white py-2 pl-9 pr-8 text-sm outline-none transition focus:border-[#d4af37]"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-[#073646]"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </label>
            <button
              type="button"
              onClick={() => setSortNewest((prev) => !prev)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#073646]/12 bg-white px-3 text-xs font-semibold text-slate-600 hover:text-[#073646]"
              title="Toggle sort order"
            >
              <ArrowDownUp className="h-3.5 w-3.5" />
              {sortNewest ? "Newest" : "Oldest"}
            </button>
          </div>
        </div>

        {/* Column header (desktop) */}
        <div className="hidden grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)_minmax(0,1.5fr)_120px_140px_28px] gap-4 border-b border-[#073646]/6 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 lg:grid">
          <span>Lead</span>
          <span>Source</span>
          <span>Request</span>
          <span>Received</span>
          <span>Status</span>
          <span />
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            filtered={hasFilters}
            onReset={() => {
              setSource("all");
              setStatus("ALL");
              setQuery("");
            }}
          />
        ) : (
          <ul className="divide-y divide-[#073646]/6">
            {filtered.map((lead) => (
              <LeadRow
                key={lead.id}
                lead={lead}
                now={now}
                onOpen={() => setOpenId(lead.id)}
                onStatus={(next) => void updateStatus(lead, next)}
              />
            ))}
          </ul>
        )}
      </div>

      <AnimatePresence>
        {openLead ? (
          <LeadDrawer
            key={openLead.id}
            lead={openLead}
            now={now}
            onClose={() => setOpenId(null)}
            onStatus={(next) => void updateStatus(openLead, next)}
            onDelete={() => void deleteLead(openLead)}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  hint,
  accent,
  highlight,
  progress,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  value: number | string;
  hint: string;
  accent: string;
  highlight?: boolean;
  progress?: number;
  onClick?: () => void;
}) {
  const Wrapper = onClick ? "button" : "div";
  return (
    <Wrapper
      {...(onClick ? { type: "button" as const, onClick } : {})}
      className={`relative overflow-hidden rounded-3xl border bg-white p-4 text-left sm:p-5 shadow-[0_12px_36px_rgba(7,54,70,0.05)] transition ${
        highlight ? "border-[#d4af37]/60" : "border-[#073646]/10"
      } ${onClick ? "hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(7,54,70,0.1)]" : ""}`}
    >
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-[0.08]"
        style={{ background: accent }}
      />
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</p>
        <span
          className="flex h-9 w-9 items-center justify-center rounded-xl"
          style={{ background: `${accent}14`, color: accent }}
        >
          <Icon className="h-4.5 w-4.5" />
        </span>
      </div>
      <p className="mt-3 text-3xl font-bold leading-none tracking-tight text-[#073646] tabular-nums sm:text-4xl">
        {value}
      </p>
      {progress !== undefined ? (
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#073646]/6">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${Math.min(100, progress)}%`, background: accent }}
          />
        </div>
      ) : null}
      <p className="mt-2 text-xs text-slate-500">{hint}</p>
    </Wrapper>
  );
}

function SourceBadge({ source, compact }: { source: LeadSource; compact?: boolean }) {
  const meta = SOURCES[source];
  const Icon = meta.icon;
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
      style={{ background: meta.tint, color: meta.color }}
    >
      <Icon className="h-3.5 w-3.5" />
      {compact ? meta.short : meta.label}
    </span>
  );
}

function Avatar({ lead, size = "md" }: { lead: AdminLead; size?: "md" | "lg" }) {
  const meta = SOURCES[lead.source];
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center rounded-2xl font-semibold text-white ${
        size === "lg" ? "h-14 w-14 text-lg" : "h-10 w-10 text-sm"
      }`}
      style={{ background: `linear-gradient(135deg, ${meta.color}, #073646)` }}
    >
      {initials(lead.name)}
      {lead.status === "NEW" ? (
        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#d4af37]" />
      ) : null}
    </span>
  );
}

function StatusPicker({
  status,
  onChange,
  size = "sm",
}: {
  status: LeadStatusValue | null;
  onChange: (next: LeadStatusValue) => void;
  size?: "sm" | "lg";
}) {
  if (!status) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#faf2dc] px-3 py-1.5 text-xs font-semibold text-[#8a6508]">
        <CircleCheck className="h-3.5 w-3.5" />
        Subscribed
      </span>
    );
  }
  const meta = STATUS_BY_VALUE[status];
  return (
    <span className="relative inline-flex">
      <span
        className="pointer-events-none absolute left-3 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full"
        style={{ background: meta.color }}
      />
      <select
        value={status}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => onChange(e.target.value as LeadStatusValue)}
        className={`cursor-pointer appearance-none rounded-full border-0 pl-7 pr-7 font-semibold outline-none ring-1 ring-transparent transition focus:ring-[#d4af37] ${
          size === "lg" ? "py-2 text-sm" : "py-1.5 text-xs"
        }`}
        style={{ background: meta.tint, color: meta.color }}
        aria-label="Lead status"
      >
        {STATUSES.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronRight
        className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-90"
        style={{ color: meta.color }}
      />
    </span>
  );
}

function LeadRow({
  lead,
  now,
  onOpen,
  onStatus,
}: {
  lead: AdminLead;
  now: number;
  onOpen: () => void;
  onStatus: (next: LeadStatusValue) => void;
}) {
  const contactLine = [lead.email, lead.phone].filter(Boolean).join(" · ");
  return (
    <li
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className={`group grid cursor-pointer gap-3 px-4 py-4 transition hover:bg-[#f7fbfc] sm:px-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)_minmax(0,1.5fr)_120px_140px_28px] lg:items-center lg:gap-4 ${
        lead.status === "NEW" ? "bg-[#fffdf5]" : ""
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <Avatar lead={lead} />
        <div className="min-w-0">
          <p className={`truncate text-sm text-[#073646] ${lead.status === "NEW" ? "font-bold" : "font-semibold"}`}>
            {lead.name}
          </p>
          <p className="truncate text-xs text-slate-500">{contactLine || "—"}</p>
        </div>
        <span className="ml-auto lg:hidden">
          <SourceBadge source={lead.source} compact />
        </span>
      </div>

      <div className="hidden min-w-0 lg:block">
        <SourceBadge source={lead.source} />
        {lead.pageLabel && lead.source !== "popup" ? (
          <p className="mt-1 flex items-center gap-1 truncate text-[11px] text-slate-500">
            <Globe2 className="h-3 w-3 shrink-0" />
            {lead.pageLabel}
          </p>
        ) : null}
      </div>

      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-[#073646]">{lead.title}</p>
        <p className="truncate text-xs text-slate-500">{lead.preview}</p>
      </div>

      <div className="flex items-center justify-between gap-3 lg:contents">
        <p className="text-xs text-slate-500">
          <span className="font-semibold text-slate-600">{timeAgo(lead.createdAt, now)}</span>
          <span className="hidden lg:block">{formatDate(lead.createdAt).split(",")[0]}</span>
        </p>
        <div onClick={(e) => e.stopPropagation()}>
          <StatusPicker status={lead.status} onChange={onStatus} />
        </div>
        <ChevronRight className="hidden h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-[#087d8c] lg:block" />
      </div>
    </li>
  );
}

function EmptyState({ filtered, onReset }: { filtered: boolean; onReset: () => void }) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#073646]/6 text-[#087d8c]">
        {filtered ? <Search className="h-6 w-6" /> : <Inbox className="h-6 w-6" />}
      </span>
      <p className="font-heading mt-4 text-xl text-[#073646]">
        {filtered ? "No leads match these filters" : "No leads yet"}
      </p>
      <p className="mt-1 max-w-sm text-sm text-slate-500">
        {filtered
          ? "Try another source or status, or clear the search."
          : "Enquiries from the contact page, popups, eligibility checker, and newsletter will appear here."}
      </p>
      {filtered ? (
        <button
          type="button"
          onClick={onReset}
          className="mt-4 rounded-full bg-[#073646] px-4 py-2 text-sm font-semibold text-white hover:bg-[#087d8c]"
        >
          Clear filters
        </button>
      ) : null}
    </div>
  );
}

function ActionButton({
  href,
  icon: Icon,
  label,
  onClick,
  primary,
}: {
  href?: string;
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
  primary?: boolean;
}) {
  const className = `flex flex-1 flex-col items-center gap-1.5 rounded-2xl px-3 py-3 text-xs font-semibold transition ${
    primary
      ? "bg-[#073646] text-white hover:bg-[#087d8c]"
      : "bg-[#f3f8f9] text-[#073646] hover:bg-[#e6f1f3]"
  }`;
  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={className}>
        <Icon className="h-4.5 w-4.5" />
        {label}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={className}>
      <Icon className="h-4.5 w-4.5" />
      {label}
    </button>
  );
}

function ScoreRing({ score, color }: { score: number; color: string }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, Math.max(0, score)) / 100) * circumference;
  return (
    <div className="relative h-24 w-24 shrink-0">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
        <circle cx="40" cy="40" r={radius} fill="none" stroke="#e5eef0" strokeWidth="7" />
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold leading-none tracking-tight text-[#073646] tabular-nums">
          {score}
        </span>
        <span className="text-[10px] text-slate-500">/ 100</span>
      </div>
    </div>
  );
}

const TIER_COLORS: Record<string, string> = {
  strong: "#059669",
  promising: "#087d8c",
  needs_prep: "#d97706",
  complex: "#dc2626",
};

function DrawerSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c]">{title}</h3>
      {children}
    </section>
  );
}

function BulletList({ items, tone }: { items: string[]; tone: "good" | "warn" | "step" }) {
  const dot = tone === "good" ? "#059669" : tone === "warn" ? "#d97706" : "#087d8c";
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: dot }} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function LeadDrawer({
  lead,
  now,
  onClose,
  onStatus,
  onDelete,
}: {
  lead: AdminLead;
  now: number;
  onClose: () => void;
  onStatus: (next: LeadStatusValue) => void;
  onDelete: () => void;
}) {
  const meta = SOURCES[lead.source];
  const wa = whatsappHref(lead.phone);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  async function copyDetails() {
    const text = [
      lead.name,
      lead.email,
      lead.phone,
      `${meta.label}${lead.pageLabel ? ` · ${lead.pageLabel}` : ""}`,
      lead.title,
      lead.message,
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      await showSuccess("Copied", "Lead details copied to clipboard.");
    } catch {
      await showError("Copy failed", "Your browser blocked clipboard access.");
    }
  }

  const greeting = encodeURIComponent(
    `Hello ${lead.name.split(" ")[0]}, thank you for contacting Venture Visionary. `
  );

  return (
    <>
      <motion.div
        className="fixed inset-0 z-50 bg-[#041f29]/45 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label={`Lead details for ${lead.name}`}
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col bg-white shadow-[-24px_0_60px_rgba(4,31,41,0.25)]"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 32, stiffness: 320 }}
      >
        {/* Drawer header */}
        <div className="relative overflow-hidden border-b border-[#073646]/8 px-5 pb-5 pt-5 sm:px-6">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-24 opacity-70"
            style={{ background: `linear-gradient(180deg, ${meta.tint}, transparent)` }}
          />
          <div className="relative flex items-start justify-between gap-3">
            <SourceBadge source={lead.source} />
            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-1.5 text-slate-500 transition hover:bg-[#073646]/6 hover:text-[#073646]"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative mt-4 flex items-center gap-4">
            <Avatar lead={lead} size="lg" />
            <div className="min-w-0 flex-1">
              <h2 className="font-heading truncate text-2xl text-[#073646]">{lead.name}</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Received {timeAgo(lead.createdAt, now)} · {formatDate(lead.createdAt)}
              </p>
            </div>
          </div>
          <div className="relative mt-4 flex flex-wrap items-center gap-2">
            <StatusPicker status={lead.status} onChange={onStatus} size="lg" />
            {lead.pageLabel ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#073646]/5 px-3 py-2 text-xs font-medium text-slate-600">
                <Globe2 className="h-3.5 w-3.5" />
                {lead.pageLabel}
              </span>
            ) : null}
          </div>
        </div>

        {/* Drawer body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="flex gap-2">
            {lead.email ? (
              <ActionButton
                primary
                icon={Mail}
                label="Email"
                href={`mailto:${lead.email}?subject=${encodeURIComponent("Your enquiry with Venture Visionary")}&body=${greeting}`}
              />
            ) : null}
            {wa ? <ActionButton icon={MessageCircle} label="WhatsApp" href={`${wa}?text=${greeting}`} /> : null}
            {lead.phone ? <ActionButton icon={Phone} label="Call" href={`tel:${lead.phone.replace(/\s/g, "")}`} /> : null}
            <ActionButton icon={Copy} label="Copy" onClick={() => void copyDetails()} />
          </div>

          <DrawerSection title="Contact details">
            <div className="divide-y divide-[#073646]/6 rounded-2xl border border-[#073646]/8">
              {lead.email ? (
                <div className="flex items-center gap-3 px-4 py-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#087d8c]" />
                  <span className="min-w-0 flex-1 truncate text-sm text-[#073646]">{lead.email}</span>
                </div>
              ) : null}
              {lead.phone ? (
                <div className="flex items-center gap-3 px-4 py-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#087d8c]" />
                  <span className="min-w-0 flex-1 truncate text-sm text-[#073646]">{lead.phone}</span>
                  {wa ? (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669] hover:underline"
                    >
                      WhatsApp <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </DrawerSection>

          <DrawerSection title="Request">
            <div className="rounded-2xl p-4" style={{ background: meta.tint }}>
              <p className="flex items-start gap-2 text-sm font-semibold text-[#073646]">
                <Target className="mt-0.5 h-4 w-4 shrink-0" style={{ color: meta.color }} />
                {lead.title}
              </p>
              {lead.message ? (
                <p className="mt-3 whitespace-pre-line rounded-xl bg-white/80 p-3 text-sm leading-6 text-slate-700">
                  {lead.message}
                </p>
              ) : null}
            </div>
          </DrawerSection>

          {lead.assessment ? (
            <DrawerSection title="Eligibility assessment">
              <div className="rounded-2xl border border-[#073646]/8 p-4">
                <div className="flex items-center gap-4">
                  <ScoreRing
                    score={lead.assessment.score}
                    color={TIER_COLORS[lead.assessment.tier] ?? "#087d8c"}
                  />
                  <div className="min-w-0">
                    <span
                      className="inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold"
                      style={{
                        background: `${TIER_COLORS[lead.assessment.tier] ?? "#087d8c"}1a`,
                        color: TIER_COLORS[lead.assessment.tier] ?? "#087d8c",
                      }}
                    >
                      {lead.assessment.tierLabel}
                    </span>
                    <p className="mt-2 text-sm font-medium leading-6 text-[#073646]">
                      {lead.assessment.headline}
                    </p>
                  </div>
                </div>
                {lead.assessment.pathway ? (
                  <p className="mt-4 rounded-xl bg-[#f3f8f9] p-3 text-sm leading-6 text-slate-700">
                    {lead.assessment.pathway}
                  </p>
                ) : null}
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {lead.assessment.strengths.length ? (
                    <div>
                      <p className="mb-1.5 text-xs font-semibold text-[#059669]">Strengths</p>
                      <BulletList items={lead.assessment.strengths} tone="good" />
                    </div>
                  ) : null}
                  {lead.assessment.gaps.length ? (
                    <div>
                      <p className="mb-1.5 text-xs font-semibold text-[#d97706]">Gaps to fix</p>
                      <BulletList items={lead.assessment.gaps} tone="warn" />
                    </div>
                  ) : null}
                </div>
                {lead.assessment.nextSteps.length ? (
                  <div className="mt-4">
                    <p className="mb-1.5 text-xs font-semibold text-[#087d8c]">Suggested next steps</p>
                    <BulletList items={lead.assessment.nextSteps} tone="step" />
                  </div>
                ) : null}
              </div>
            </DrawerSection>
          ) : null}

          {lead.details.length ? (
            <DrawerSection title="Details">
              <dl className="grid grid-cols-2 gap-2">
                {lead.details.map((item) => (
                  <div key={item.label} className="rounded-xl bg-[#f7fbfc] px-3 py-2.5">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 break-words text-sm font-medium text-[#073646]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </DrawerSection>
          ) : null}
        </div>

        {/* Drawer footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[#073646]/8 bg-[#f7fbfc] px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onDelete}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete lead
          </button>
          {lead.status && lead.status !== "CONVERTED" ? (
            <button
              type="button"
              onClick={() => onStatus(lead.status === "NEW" ? "CONTACTED" : "CONVERTED")}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#073646] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#087d8c]"
            >
              <CircleCheck className="h-4 w-4" />
              {lead.status === "NEW" ? "Mark as contacted" : "Mark as converted"}
            </button>
          ) : null}
        </div>
      </motion.aside>
    </>
  );
}
