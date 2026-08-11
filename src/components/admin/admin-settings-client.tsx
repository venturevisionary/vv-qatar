"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";

type SettingRow = {
  id: string;
  key: string;
  value: unknown;
};

type OfficeRow = {
  id: string;
  city: string;
  country: string;
  address: string;
  phone: string | null;
  email: string | null;
};

const PRESETS: Array<{ key: string; label: string; hint: string; sample: unknown }> = [
  {
    key: "homeHero",
    label: "Home hero image",
    hint: "Background image for the homepage hero.",
    sample: {
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2000&q=80",
      alt: "Travel destination skyline",
    },
  },
  {
    key: "trustStats",
    label: "Trust stats",
    hint: "Four metrics under the homepage hero.",
    sample: [
      { label: "Visa Files Guided", value: "2,500+" },
      { label: "Destination Countries", value: "35+" },
      { label: "Returning Client Referrals", value: "68%" },
      { label: "Average Response Time", value: "< 15 min" },
    ],
  },
  {
    key: "reasons",
    label: "Why choose us",
    hint: "Homepage reasons list.",
    sample: [
      { title: "Honest guidance", description: "Clear advice without false promises." },
      { title: "Document ready", description: "Checklists and preparation support." },
    ],
  },
  {
    key: "premiumFeatures",
    label: "Premium features",
    hint: "Homepage premium feature cards.",
    sample: [
      { title: "Free consultation", description: "Talk through your pathway first." },
    ],
  },
  {
    key: "processTimeline",
    label: "Process timeline",
    hint: "Homepage how-it-works steps.",
    sample: [
      { title: "Consult", description: "Share your goal and timeline." },
      { title: "Prepare", description: "Organise documents with guidance." },
    ],
  },
  {
    key: "faqs",
    label: "Homepage FAQs",
    hint: "Question / answer pairs on the homepage.",
    sample: [
      {
        question: "Do you guarantee visa approval?",
        answer: "No. Final decisions remain with the embassy or authority.",
      },
    ],
  },
  {
    key: "siteConfig",
    label: "Site config",
    hint: "Brand name, phones, WhatsApp, maps URLs.",
    sample: {
      name: "Venture Visionary",
      phone: "+974 3310 1998",
      whatsappNumber: "97433101998",
      email: "info@vvqatar.com",
    },
  },
  {
    key: "aboutPage",
    label: "About page content",
    hint: "Full About page JSON (hero, story, team, process…). Load current value from the list below or paste a full object.",
    sample: { note: "Prefer editing an existing aboutPage row, or seed from defaults in code." },
  },
  {
    key: "socialLinks",
    label: "Social links",
    hint: "Footer / header social icons.",
    sample: [{ label: "Instagram", href: "https://instagram.com/" }],
  },
  {
    key: "businessHours",
    label: "Business hours",
    hint: "Office opening hours shown on contact surfaces.",
    sample: [{ day: "Sunday – Thursday", hours: "9:00 AM – 6:00 PM" }],
  },
];

export function AdminSettingsClient({
  settings,
  offices,
  isSuperAdmin,
}: {
  settings: SettingRow[];
  offices: OfficeRow[];
  isSuperAdmin: boolean;
}) {
  const router = useRouter();
  const [key, setKey] = useState("homeHero");
  const [valueText, setValueText] = useState(
    JSON.stringify(PRESETS[0].sample, null, 2)
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  const activePreset = useMemo(
    () => PRESETS.find((p) => p.key === key),
    [key]
  );

  function loadPreset(nextKey: string) {
    const preset = PRESETS.find((p) => p.key === nextKey);
    const existing = settings.find((s) => s.key === nextKey);
    setKey(nextKey);
    setValueText(
      JSON.stringify(existing ? existing.value : preset?.sample ?? {}, null, 2)
    );
    setError(null);
    setOk(null);
  }

  function loadExisting(row: SettingRow) {
    setKey(row.key);
    setValueText(JSON.stringify(row.value, null, 2));
    setError(null);
    setOk(null);
  }

  async function saveSetting(e: React.FormEvent) {
    e.preventDefault();
    if (!isSuperAdmin) {
      setError("Only SUPER_ADMIN can update settings");
      return;
    }
    setLoading(true);
    setError(null);
    setOk(null);
    try {
      let value: unknown = valueText;
      try {
        value = JSON.parse(valueText);
      } catch {
        setError("Value must be valid JSON");
        setLoading(false);
        return;
      }
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: key.trim(), value }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Save failed");
        return;
      }
      setOk("Saved — public site will pick this up on the next refresh.");
      router.refresh();
    } catch {
      setError("Save failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Site settings"
        description="These JSON keys power homepage sections, contact details, About content, and more. Edit here — the live site reads from the database."
      />

      <AdminPanel
        title="Edit setting"
        description={
          activePreset?.hint ||
          "Choose a known key or load an existing row from the table below."
        }
      >
        {!isSuperAdmin && (
          <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            View only — SUPER_ADMIN required to edit.
          </p>
        )}

        <div className="mb-4 flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.key}
              type="button"
              onClick={() => loadPreset(preset.key)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                key === preset.key
                  ? "bg-[#d4af37] text-[#073646]"
                  : "border border-[#073646]/12 bg-[#f7fbfc] text-[#073646] hover:border-[#d4af37]/50"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <form onSubmit={saveSetting} className="space-y-3">
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
              Key
            </span>
            <input
              value={key}
              onChange={(e) => setKey(e.target.value)}
              disabled={!isSuperAdmin}
              className="w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-3 py-2.5 text-sm outline-none focus:border-[#d4af37] focus:bg-white"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
              Value (JSON)
            </span>
            <textarea
              rows={12}
              value={valueText}
              onChange={(e) => setValueText(e.target.value)}
              disabled={!isSuperAdmin}
              className="w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-3 py-2.5 font-mono text-sm outline-none focus:border-[#d4af37] focus:bg-white"
            />
          </label>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {ok && <p className="text-sm text-emerald-700">{ok}</p>}
          <button
            type="submit"
            disabled={loading || !isSuperAdmin}
            className="rounded-full bg-[#d4af37] px-6 py-2.5 text-sm font-semibold text-[#073646] shadow-[0_12px_30px_rgba(212,175,55,0.28)] hover:bg-[#e0c05a] disabled:opacity-60"
          >
            {loading ? "Saving…" : "Save setting"}
          </button>
        </form>
      </AdminPanel>

      <AdminPanel title="Saved settings" description="Click a row to load it into the editor.">
        <div className="overflow-x-auto rounded-[1.25rem] border border-[#073646]/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[linear-gradient(180deg,#edf4f6,#e4eef1)] text-[11px] uppercase tracking-[0.16em] text-[#087d8c]">
              <tr>
                <th className="px-4 py-3.5">Key</th>
                <th className="px-4 py-3.5">Value</th>
              </tr>
            </thead>
            <tbody>
              {settings.map((setting) => (
                <tr
                  key={setting.id}
                  className="cursor-pointer border-t border-[#073646]/8 hover:bg-[#edf4f6]/70"
                  onClick={() => loadExisting(setting)}
                >
                  <td className="px-4 py-3 font-medium">{setting.key}</td>
                  <td className="px-4 py-3">
                    <pre className="max-w-xl overflow-x-auto whitespace-pre-wrap text-xs text-slate-600">
                      {JSON.stringify(setting.value, null, 2)}
                    </pre>
                  </td>
                </tr>
              ))}
              {settings.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-slate-500" colSpan={2}>
                    No settings yet — pick a preset above and save.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </AdminPanel>

      <AdminPanel title="Office locations" description="Shown in the footer and contact surfaces.">
        <div className="overflow-x-auto rounded-[1.25rem] border border-[#073646]/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[linear-gradient(180deg,#edf4f6,#e4eef1)] text-[11px] uppercase tracking-[0.16em] text-[#087d8c]">
              <tr>
                <th className="px-4 py-3.5">City</th>
                <th className="px-4 py-3.5">Country</th>
                <th className="px-4 py-3.5">Address</th>
                <th className="px-4 py-3.5">Contact</th>
              </tr>
            </thead>
            <tbody>
              {offices.map((office) => (
                <tr key={office.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{office.city}</td>
                  <td className="px-4 py-3">{office.country}</td>
                  <td className="px-4 py-3 text-slate-600">{office.address}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {[office.phone, office.email].filter(Boolean).join(" · ") || "—"}
                  </td>
                </tr>
              ))}
              {offices.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-slate-500" colSpan={4}>
                    No office locations yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </AdminPanel>
    </div>
  );
}
