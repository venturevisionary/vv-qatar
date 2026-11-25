"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";

import { PhoneInputWithCountryCode } from "@/components/shared/phone-input-with-country-code";
import { isValidFullPhone } from "@/data/phone-country-codes";
import { showError, showSuccess } from "@/lib/sweetalert";
import { trackLead } from "@/lib/tracking";
import {
  BUSINESS_GOAL_LABELS,
  type BusinessLeadInput,
} from "@/lib/validators/public-forms";

type BusinessIntakeFormProps = {
  sourcePage: string;
  serviceSlug?: string;
  serviceTitle: string;
  defaultGoal?: BusinessLeadInput["businessGoal"];
  title?: string;
  eyebrow?: string;
  description?: string;
  submitLabel?: string;
  onSuccess?: () => void;
  variant?: "light" | "card" | "dark";
  showFieldLabels?: boolean;
  /** Hide the read-only service title row when the parent already shows it. */
  hideServiceField?: boolean;
};

type Status = "idle" | "loading";

const GOAL_OPTIONS = Object.entries(BUSINESS_GOAL_LABELS) as Array<
  [BusinessLeadInput["businessGoal"], string]
>;

export function BusinessIntakeForm({
  sourcePage,
  serviceSlug = "",
  serviceTitle,
  defaultGoal = "company_formation",
  title = "Business consultancy enquiry",
  eyebrow = "Business Consultancy",
  description = "Tell us about your company goal — formation, licensing, PRO, HR, or IP. This form is only for business services (not visa).",
  submitLabel = "Request business consultation",
  onSuccess,
  variant = "card",
  showFieldLabels = true,
  hideServiceField = false,
}: BusinessIntakeFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [businessGoal, setBusinessGoal] =
    useState<BusinessLeadInput["businessGoal"]>(defaultGoal);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (name.trim().length < 2) {
      await showError("Missing name", "Please enter your full name.");
      return;
    }
    if (!email.includes("@") || email.trim().length < 5) {
      await showError("Invalid email", "Please enter a valid email address.");
      return;
    }
    if (!isValidFullPhone(phone)) {
      await showError(
        "Invalid phone",
        "Please enter a valid phone number with country code."
      );
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/business-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          companyName: companyName.trim(),
          serviceSlug,
          serviceTitle,
          businessGoal,
          notes: notes.trim(),
          sourcePage,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
      };

      if (!res.ok || !data.ok) {
        await showError(
          "Could not save",
          data.message || "Could not save your enquiry. Please try again."
        );
        setStatus("idle");
        return;
      }

      trackLead("business_intake", {
        page: sourcePage,
        service: serviceSlug || serviceTitle,
        goal: businessGoal,
      });
      setName("");
      setEmail("");
      setPhone("");
      setCompanyName("");
      setNotes("");
      setBusinessGoal(defaultGoal);
      setStatus("idle");
      await showSuccess(
        "Business enquiry received",
        data.message ||
          "Thank you — saved as a Business Consultancy lead. Our team will contact you shortly."
      );
      onSuccess?.();
    } catch {
      setStatus("idle");
      await showError(
        "Network error",
        "Please check your connection and try again."
      );
    }
  }

  const isDark = variant === "dark";
  const inputClass = isDark
    ? "w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 transition focus:border-[#d4af37]"
    : "w-full rounded-2xl border border-[#073646]/10 bg-[#f7fbfc] px-4 py-3 text-sm outline-none transition focus:border-[#d4af37]";

  return (
    <div className="space-y-5">
      <div>
        {eyebrow ? (
          <p
            className={`text-xs uppercase tracking-[0.25em] sm:text-sm ${
              isDark ? "text-[#f5dfa1]" : "text-[#087d8c]"
            }`}
          >
            {eyebrow}
          </p>
        ) : null}
        {title ? (
          <h2
            className={`mt-1.5 text-xl font-semibold sm:mt-2 sm:text-2xl ${
              isDark ? "text-white" : "text-[#073646]"
            }`}
          >
            {title}
          </h2>
        ) : null}
        {description ? (
          <p className={`mt-2 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            {description}
          </p>
        ) : null}
      </div>

      <form className="grid gap-3 sm:gap-4" onSubmit={handleSubmit}>
        <label className="block space-y-1.5">
          {showFieldLabels ? (
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
              Full name
            </span>
          ) : null}
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
            placeholder="Your full name"
            autoComplete="name"
          />
        </label>
        <label className="block space-y-1.5">
          {showFieldLabels ? (
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
              Work email
            </span>
          ) : null}
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            placeholder="name@company.com"
            autoComplete="email"
          />
        </label>
        <PhoneInputWithCountryCode
          label="WhatsApp / phone"
          value={phone}
          onChange={setPhone}
          defaultDialCode="+974"
          compact
        />
        <label className="block space-y-1.5">
          {showFieldLabels ? (
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
              Company name · optional
            </span>
          ) : null}
          <input
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className={inputClass}
            placeholder="Company or trade name"
            autoComplete="organization"
          />
        </label>
        <label className="block space-y-1.5">
          {showFieldLabels ? (
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
              Business service needed
            </span>
          ) : null}
          <select
            value={businessGoal}
            onChange={(e) =>
              setBusinessGoal(e.target.value as BusinessLeadInput["businessGoal"])
            }
            className={inputClass}
          >
            {GOAL_OPTIONS.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {!hideServiceField ? (
          <label className="block space-y-1.5">
            {showFieldLabels ? (
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                Consultancy track
              </span>
            ) : null}
            <input
              readOnly
              value={`Business · ${serviceTitle}`}
              className={`${inputClass} opacity-90`}
              aria-label="Selected service"
            />
          </label>
        ) : null}
        <label className="block space-y-1.5">
          {showFieldLabels ? (
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
              Extra details · optional
            </span>
          ) : null}
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={`${inputClass} min-h-[96px]`}
            placeholder="Briefly describe your business goal"
          />
        </label>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d4af37] px-5 py-3.5 text-sm font-semibold text-[#073646] transition hover:bg-[#f5dfa1] disabled:opacity-60"
        >
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : null}
          {status === "loading" ? "Sending…" : submitLabel}
        </button>
      </form>
    </div>
  );
}
