"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  BarChart3,
  CircleAlert,
  CircleCheck,
  Info,
  Loader2,
  Radar,
  Tags,
  Target,
  Video,
  type LucideIcon,
} from "lucide-react";

import { AdminPageHeader } from "@/components/admin/admin-ui";
import {
  isValidTrackingId,
  normalizeTrackingId,
  TRACKING_PROVIDERS,
  type TrackingConfig,
  type TrackingProvider,
} from "@/lib/tracking-config";
import { showError, showSuccess } from "@/lib/sweetalert";

const PROVIDER_STYLE: Record<TrackingProvider, { icon: LucideIcon; color: string; tint: string }> = {
  metaPixel: { icon: Target, color: "#1877f2", tint: "#e8f1fe" },
  ga4: { icon: BarChart3, color: "#e37400", tint: "#fdf0e1" },
  gtm: { icon: Tags, color: "#246fdb", tint: "#e6effc" },
  tiktok: { icon: Video, color: "#111827", tint: "#eef0f3" },
  linkedinInsight: { icon: Radar, color: "#0a66c2", tint: "#e8f1fb" },
};

const GTM_EVENTS = [
  {
    event: "generate_lead",
    when: "Welcome popup, quick intake or eligibility checker submitted",
    params: "lead_source, page, interest, destination, purpose",
  },
  { event: "sign_up", when: "Newsletter subscription", params: "lead_source, page" },
  {
    event: "virtual_page_view",
    when: "Visitor moves to another page inside the site",
    params: "page_path, page_location, page_title",
  },
];

const GTM_STEPS = [
  "Paste your GTM-XXXXXXX container ID above, switch it on and save.",
  "In Tag Manager → Variables → New → Data Layer Variable, create one for each parameter you need (e.g. lead_source, page, interest).",
  "Triggers → New → Custom Event → Event name generate_lead (repeat for sign_up and, if you want SPA page views, virtual_page_view).",
  "Tags → New → attach your GA4 Event, Google Ads Conversion or Meta tag to those triggers and map the variables.",
  "Click Preview, open the website, submit a form and confirm the event appears in Tag Assistant — then Submit → Publish.",
];

const LEAD_EVENTS = [
  { form: "Welcome popup", meta: "Lead", google: "generate_lead" },
  { form: "Quick intake (homepage, contact & country pages)", meta: "Lead", google: "generate_lead" },
  { form: "Eligibility checker", meta: "Lead", google: "generate_lead" },
  { form: "Newsletter signup", meta: "Subscribe", google: "sign_up" },
];

export function AdminTrackingClient({
  initialConfig,
  canEdit,
}: {
  initialConfig: TrackingConfig;
  canEdit: boolean;
}) {
  const router = useRouter();
  const [config, setConfig] = useState(initialConfig);
  const [savedConfig, setSavedConfig] = useState(initialConfig);
  const [saving, setSaving] = useState(false);

  const activeCount = TRACKING_PROVIDERS.filter(
    ({ key }) => config[key].enabled && isValidTrackingId(key, config[key].id)
  ).length;

  function update(key: TrackingProvider, patch: Partial<TrackingConfig[TrackingProvider]>) {
    setConfig((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }));
  }

  async function save() {
    for (const { key, label } of TRACKING_PROVIDERS) {
      const id = normalizeTrackingId(key, config[key].id);
      if (id && !isValidTrackingId(key, id)) {
        await showError("Invalid ID", `${label}: please check the ID format.`);
        return;
      }
    }
    setSaving(true);
    try {
      const res = await fetch("/api/cms/tracking", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        await showError("Could not save", data.error || "Please try again.");
        return;
      }
      setConfig(data.config as TrackingConfig);
      setSavedConfig(data.config as TrackingConfig);
      router.refresh();
      await showSuccess("Tracking saved", "Pixels are live on the public site after the next page load.");
    } catch {
      await showError("Could not save", "Network error — please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Tracking & Pixels"
        description="Connect your ad and analytics accounts. Paste an ID, switch it on, and save — the code is added to every public page automatically (never to the admin area)."
        actions={
          <span
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
              activeCount
                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
            }`}
          >
            <Radar className="h-4 w-4" />
            {activeCount ? `${activeCount} active` : "No pixels active"}
          </span>
        }
      />

      {!canEdit ? (
        <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          View only — a SUPER_ADMIN account is required to change tracking settings.
        </p>
      ) : null}

      {config.ga4.enabled && config.gtm.enabled ? (
        <p className="flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Google Analytics 4 and Tag Manager are both on. If your GTM container also has a GA4
            tag, visits and leads will be counted twice — keep only one of them.
          </span>
        </p>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-2">
        {TRACKING_PROVIDERS.map((provider) => {
          const style = PROVIDER_STYLE[provider.key];
          const Icon = style.icon;
          const entry = config[provider.key];
          const id = normalizeTrackingId(provider.key, entry.id);
          const valid = id ? isValidTrackingId(provider.key, id) : null;
          const saved = savedConfig[provider.key];
          const unsaved = saved.enabled !== entry.enabled || saved.id !== id;
          const live = entry.enabled && valid && !unsaved;

          return (
            <section
              key={provider.key}
              className={`rounded-3xl border bg-white p-5 shadow-[0_12px_36px_rgba(7,54,70,0.05)] transition sm:p-6 ${
                live ? "border-emerald-300" : "border-[#073646]/10"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{ background: style.tint, color: style.color }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-heading text-xl text-[#073646]">{provider.label}</h2>
                    <p className="text-xs text-slate-500">{provider.help}</p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={entry.enabled}
                  aria-label={`Enable ${provider.label}`}
                  disabled={!canEdit || !id}
                  onClick={() => update(provider.key, { enabled: !entry.enabled })}
                  className={`relative mt-1 h-6 w-11 shrink-0 rounded-full transition disabled:cursor-not-allowed disabled:opacity-40 ${
                    entry.enabled ? "bg-emerald-500" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                      entry.enabled ? "left-[22px]" : "left-0.5"
                    }`}
                  />
                </button>
              </div>

              <label className="mt-5 block">
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                  ID
                </span>
                <input
                  value={entry.id}
                  disabled={!canEdit}
                  onChange={(e) => {
                    const typed = e.target.value;
                    const extracted = normalizeTrackingId(provider.key, typed);
                    const next =
                      typed.length > 24 && isValidTrackingId(provider.key, extracted) ? extracted : typed;
                    update(provider.key, {
                      id: next,
                      enabled: next.trim() ? entry.enabled || !entry.id : false,
                    });
                  }}
                  placeholder={provider.placeholder}
                  spellCheck={false}
                  autoComplete="off"
                  className={`w-full rounded-xl border bg-[#f7fbfc] px-3 py-2.5 font-mono text-sm outline-none transition focus:bg-white ${
                    valid === false
                      ? "border-red-300 focus:border-red-400"
                      : "border-[#073646]/12 focus:border-[#d4af37]"
                  }`}
                />
              </label>

              <div className="mt-2 min-h-5 text-xs">
                {valid === false ? (
                  <span className="inline-flex items-center gap-1.5 text-red-600">
                    <CircleAlert className="h-3.5 w-3.5" />
                    This doesn&apos;t look like a valid ID ({provider.placeholder.replace("e.g. ", "")})
                  </span>
                ) : live ? (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                    <CircleCheck className="h-3.5 w-3.5" />
                    Live on the website
                  </span>
                ) : unsaved && (valid || !id) ? (
                  <span className="font-semibold text-amber-700">Unsaved change — click Save</span>
                ) : valid ? (
                  <span className="text-slate-500">Saved but switched off</span>
                ) : null}
              </div>

              <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-[#f7fbfc] px-3 py-2 text-[11px] leading-5 text-slate-500">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#087d8c]" />
                <span>
                  <span className="font-semibold text-slate-600">Where to find it:</span>{" "}
                  {provider.whereToFind}
                </span>
              </p>
            </section>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => void save()}
          disabled={!canEdit || saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#073646] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(7,54,70,0.2)] transition hover:bg-[#087d8c] disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {saving ? "Saving…" : "Save tracking settings"}
        </button>
      </div>

      <section className="rounded-3xl border border-[#073646]/10 bg-white p-5 shadow-[0_12px_36px_rgba(7,54,70,0.05)] sm:p-6">
        <div className="flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-2xl"
            style={{ background: PROVIDER_STYLE.gtm.tint, color: PROVIDER_STYLE.gtm.color }}
          >
            <Tags className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-heading text-xl text-[#073646]">Google Tag Manager setup</h2>
            <p className="text-sm text-slate-600">
              The website pushes these events into the <code className="font-mono text-xs">dataLayer</code>{" "}
              — build your triggers on them.
            </p>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-2xl border border-[#073646]/8">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#f7fbfc] text-[11px] uppercase tracking-[0.14em] text-[#087d8c]">
              <tr>
                <th className="px-4 py-3">Event name</th>
                <th className="px-4 py-3">Fires when</th>
                <th className="px-4 py-3">Data layer variables</th>
              </tr>
            </thead>
            <tbody>
              {GTM_EVENTS.map((row) => (
                <tr key={row.event} className="border-t border-[#073646]/6">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-[#073646]">{row.event}</td>
                  <td className="px-4 py-3 text-slate-600">{row.when}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{row.params}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ol className="mt-5 space-y-2.5">
          {GTM_STEPS.map((step, index) => (
            <li key={step} className="flex gap-3 text-sm text-slate-600">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#073646] text-xs font-semibold text-white">
                {index + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-3xl border border-[#073646]/10 bg-white p-5 shadow-[0_12px_36px_rgba(7,54,70,0.05)] sm:p-6">
        <h2 className="font-heading text-xl text-[#073646]">Events sent automatically</h2>
        <p className="mt-1 text-sm text-slate-600">
          Every page view is tracked, and these conversions fire on each active pixel when a form
          is submitted successfully — use them to optimise ad campaigns.
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-[#073646]/8">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#f7fbfc] text-[11px] uppercase tracking-[0.14em] text-[#087d8c]">
              <tr>
                <th className="px-4 py-3">Form</th>
                <th className="px-4 py-3">Meta / TikTok event</th>
                <th className="px-4 py-3">Google / GTM event</th>
              </tr>
            </thead>
            <tbody>
              {LEAD_EVENTS.map((row) => (
                <tr key={row.form} className="border-t border-[#073646]/6">
                  <td className="px-4 py-3 text-[#073646]">{row.form}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">
                    {row.meta} / {row.meta === "Lead" ? "SubmitForm" : "Subscribe"}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">{row.google}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
