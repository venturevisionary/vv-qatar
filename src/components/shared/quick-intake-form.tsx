"use client";

import Link from "next/link";
import { Loader2 } from "lucide-react";
import { useState } from "react";

import { PhoneInputWithCountryCode } from "@/components/shared/phone-input-with-country-code";
import { isValidFullPhone } from "@/data/phone-country-codes";
import { showError, showSuccess } from "@/lib/sweetalert";
import { trackLead } from "@/lib/tracking";

const VISA_INTERESTS = [
  "Study / student visa",
  "Visit / tourist visa",
  "Work / employment visa",
  "Family / dependent visa",
  "Migration / long-term pathway",
  "General visa consultation",
] as const;

type QuickIntakeFormProps = {
  sourcePage: string;
  interest?: string;
  subject?: string;
  title?: string;
  eyebrow?: string;
  description?: string;
  submitLabel?: string;
  footnote?: string;
  showLegalNote?: boolean;
  variant?: "light" | "card";
  /** Show labelled fields + visa pathway picker (contact page). */
  showFieldLabels?: boolean;
  showInterestPicker?: boolean;
};

type Status = "idle" | "loading";

export function QuickIntakeForm({
  sourcePage,
  interest = "General visa consultation",
  subject = "Quick Intake — Free Consultation",
  title,
  eyebrow,
  description,
  submitLabel = "Start Application",
  footnote = "Share your details and our visa experts will guide the next steps.",
  showLegalNote = false,
  variant = "light",
  showFieldLabels = false,
  showInterestPicker = false,
}: QuickIntakeFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedInterest, setSelectedInterest] = useState(interest);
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
      const res = await fetch("/api/welcome-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          interest: selectedInterest,
          sourcePage,
          subject,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
      };

      if (!res.ok || !data.ok) {
        await showError(
          "Could not save",
          data.message || "Could not save your details. Please try again."
        );
        setStatus("idle");
        return;
      }

      trackLead("quick_intake", { page: sourcePage, interest: selectedInterest });
      setName("");
      setEmail("");
      setPhone("");
      setSelectedInterest(interest);
      setStatus("idle");
      await showSuccess(
        "Visa enquiry received",
        "Thank you — saved as a Visa Consultancy lead. Our visa experts will contact you shortly."
      );
    } catch {
      setStatus("idle");
      await showError(
        "Network error",
        "Please check your connection and try again."
      );
    }
  }

  const inputClass =
    variant === "card"
      ? "w-full rounded-2xl border border-[#073646]/10 bg-[#f7fbfc] px-4 py-3 text-sm outline-none transition focus:border-[#d4af37]"
      : "w-full rounded-2xl border border-[#073646]/10 bg-[#f7fbfc] px-4 py-3 text-sm outline-none placeholder:text-slate-500 transition focus:border-[#d4af37]";

  return (
    <div className="space-y-5">
      {eyebrow || title ? (
        <div>
          {eyebrow ? (
            <p className="text-xs uppercase tracking-[0.25em] text-[#087d8c] sm:text-sm">
              {eyebrow}
            </p>
          ) : null}
          {title ? (
            <h2 className="mt-1.5 text-xl font-semibold text-[#073646] sm:mt-2 sm:text-3xl">
              {title}
            </h2>
          ) : null}
          {description ? (
            <p className="mt-2 text-sm text-slate-600">{description}</p>
          ) : null}
        </div>
      ) : null}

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
            placeholder="Full name"
            autoComplete="name"
          />
        </label>
        <label className="block space-y-1.5">
          {showFieldLabels ? (
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
              Email address
            </span>
          ) : null}
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            placeholder="Email address"
            autoComplete="email"
          />
        </label>
        <PhoneInputWithCountryCode
          label="Phone or WhatsApp"
          value={phone}
          onChange={setPhone}
          defaultDialCode="+974"
        />
        {showInterestPicker ? (
          <label className="block space-y-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
              Visa pathway you need
            </span>
            <select
              required
              value={selectedInterest}
              onChange={(e) => setSelectedInterest(e.target.value)}
              className={inputClass}
            >
              {VISA_INTERESTS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#073646] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#d4af37] hover:text-[#073646] disabled:opacity-70"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving…
            </>
          ) : (
            submitLabel
          )}
        </button>
      </form>

      {footnote ? (
        <div className="rounded-2xl border border-[#087d8c]/15 bg-[#087d8c]/8 p-4 text-sm text-[#073646]">
          {footnote}
        </div>
      ) : null}

      {showLegalNote ? (
        <p className="text-xs leading-6 text-slate-500">
          By applying, you agree to our{" "}
          <Link
            href="/terms-and-conditions"
            className="font-semibold text-[#087d8c] hover:text-[#073646]"
          >
            Terms & Conditions
          </Link>{" "}
          and{" "}
          <Link
            href="/privacy-policy"
            className="font-semibold text-[#087d8c] hover:text-[#073646]"
          >
            Privacy Policy
          </Link>
          .
        </p>
      ) : null}
    </div>
  );
}
