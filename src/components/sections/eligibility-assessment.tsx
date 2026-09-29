"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  FileWarning,
  GraduationCap,
  Heart,
  Loader2,
  Plane,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";

import type { EligibilityAnalysis } from "@/lib/eligibility-engine";
import { siteConfig } from "@/data/site";
import {
  CountryFlagBadge as CountryFlag,
  CountryPicker,
} from "@/components/sections/country-picker";
import { PhoneInputWithCountryCode } from "@/components/shared/phone-input-with-country-code";
import { isValidFullPhone } from "@/data/phone-country-codes";
import { showError, showSuccess } from "@/lib/sweetalert";
import { trackLead } from "@/lib/tracking";

type DestinationOption = {
  name: string;
  slug: string;
  code?: string;
  flagImage?: string;
};

type EligibilityAssessmentProps = {
  destinations: DestinationOption[];
  whatsappNumber?: string;
};

type Answers = {
  destinationCountry: string;
  purpose: string;
  nationality: string;
  residence: string;
  timeline: string;
  documentReady: string;
  fundsReady: string;
  travelHistory: string;
  name: string;
  contact: string;
  notes: string;
};

const INITIAL: Answers = {
  destinationCountry: "",
  purpose: "",
  nationality: "",
  residence: "",
  timeline: "",
  documentReady: "",
  fundsReady: "",
  travelHistory: "",
  name: "",
  contact: "",
  notes: "",
};

const PURPOSES = [
  { id: "visit", label: "Visit", hint: "Tourism & short stay", icon: Plane },
  { id: "study", label: "Study", hint: "College & university", icon: GraduationCap },
  { id: "work", label: "Work", hint: "Job & sponsorship", icon: Briefcase },
  { id: "family", label: "Family", hint: "Spouse & dependents", icon: Heart },
  { id: "migration", label: "Migration", hint: "Long-term / PR", icon: Users },
  { id: "business", label: "Business", hint: "Meetings & trade", icon: ClipboardList },
] as const;

const STEPS = [
  { id: "destination", title: "Destination", prompt: "Choose your destination" },
  { id: "purpose", title: "Purpose", prompt: "What is this visa for?" },
  { id: "profile", title: "Profile", prompt: "Your profile basics" },
  { id: "readiness", title: "Ready", prompt: "How ready are you?" },
  { id: "contact", title: "Contact", prompt: "Where can we reach you?" },
] as const;

const PURPOSE_SHORT: Record<string, string> = {
  study: "Study",
  visit: "Visit",
  work: "Work",
  family: "Family",
  migration: "Migration / PR",
  business: "Business",
};

const ease = [0.16, 1, 0.3, 1] as const;

function OptionChip({
  active,
  title,
  hint,
  onClick,
  icon: Icon,
}: {
  active: boolean;
  title: string;
  hint?: string;
  onClick: () => void;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl border p-4 text-left transition ${
        active
          ? "border-[#d4af37] bg-[#073646] text-white shadow-[0_14px_36px_rgba(7,54,70,0.16)]"
          : "border-[#073646]/10 bg-white text-[#073646] hover:border-[#087d8c]/35"
      }`}
    >
      <div className="flex items-center gap-3">
        {Icon ? (
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              active ? "bg-[#d4af37]/20 text-[#f5dfa1]" : "bg-[#edf4f6] text-[#087d8c]"
            }`}
          >
            <Icon className="h-4 w-4" />
          </span>
        ) : null}
        <span>
          <span className="block text-sm font-semibold">{title}</span>
          {hint ? (
            <span className={`mt-0.5 block text-xs ${active ? "text-slate-300" : "text-slate-500"}`}>
              {hint}
            </span>
          ) : null}
        </span>
      </div>
    </button>
  );
}

function AnimatedScore({
  score,
  tier,
}: {
  score: number;
  tier: EligibilityAnalysis["tier"];
}) {
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);
  const [trackedScore, setTrackedScore] = useState(score);
  if (trackedScore !== score) {
    setTrackedScore(score);
    setDisplay(0);
  }

  const shown = shouldReduceMotion ? score : display;
  const color =
    tier === "strong"
      ? "#087d8c"
      : tier === "promising"
        ? "#d4af37"
        : tier === "needs_prep"
          ? "#b45309"
          : "#64748b";
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (shown / 100) * circumference;

  useEffect(() => {
    if (shouldReduceMotion) return;

    let frame = 0;
    const frames = 36;
    const id = window.setInterval(() => {
      frame += 1;
      const t = frame / frames;
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(score * eased));
      if (frame >= frames) window.clearInterval(id);
    }, 28);
    return () => window.clearInterval(id);
  }, [score, shouldReduceMotion]);

  return (
    <div className="relative mx-auto h-40 w-40">
      <svg viewBox="0 0 120 120" className="-rotate-90">
        <circle cx="60" cy="60" r="54" fill="none" stroke="#e2e8f0" strokeWidth="10" />
        <motion.circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.p
          key={shown}
          initial={shouldReduceMotion ? false : { scale: 1.12, opacity: 0.55 }}
          animate={{ scale: 1, opacity: 1 }}
          className="font-heading text-5xl text-[#073646]"
        >
          {shown}
        </motion.p>
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          / 100
        </p>
      </div>
    </div>
  );
}

export function EligibilityAssessment({
  destinations,
  whatsappNumber = siteConfig.whatsappNumber,
}: EligibilityAssessmentProps) {
  const shouldReduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<EligibilityAnalysis | null>(null);

  const progress = ((step + 1) / STEPS.length) * 100;

  function patch(partial: Partial<Answers>) {
    setAnswers((prev) => ({ ...prev, ...partial }));
    setError(null);
  }

  function canContinue() {
    switch (step) {
      case 0:
        return Boolean(answers.destinationCountry);
      case 1:
        return Boolean(answers.purpose);
      case 2:
        return Boolean(answers.nationality && answers.residence && answers.timeline);
      case 3:
        return Boolean(
          answers.documentReady && answers.fundsReady && answers.travelHistory
        );
      case 4:
        return answers.name.trim().length >= 2 && isValidFullPhone(answers.contact);
      default:
        return false;
    }
  }

  async function submit() {
    if (!canContinue()) {
      setError("Complete this step to continue.");
      await showError("Incomplete step", "Complete this step to continue.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/eligibility-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.analysis) {
        const message = data.message || "Assessment failed. Try again.";
        setError(message);
        await showError("Assessment failed", message);
        return;
      }
      trackLead("eligibility_check", {
        destination: answers.destinationCountry,
        purpose: answers.purpose,
      });
      setAnalysis(data.analysis as EligibilityAnalysis);
      await showSuccess(
        "Assessment ready",
        "Your eligibility briefing is ready below."
      );
    } catch {
      setError("Something went wrong. Try again.");
      await showError("Something went wrong", "Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  }

  function restart() {
    setAnalysis(null);
    setAnswers(INITIAL);
    setStep(0);
    setError(null);
  }

  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello Venture Visionary — eligibility check for ${answers.destinationCountry} (${PURPOSE_SHORT[answers.purpose] || answers.purpose}). Score ${analysis?.score ?? "—"}/100. I'd like a free consultation.`
  )}`;

  if (analysis) {
    return (
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
        className="overflow-hidden rounded-[2rem] border border-[#073646]/10 bg-white shadow-[0_24px_80px_rgba(7,54,70,0.08)]"
      >
        <div className="relative overflow-hidden border-b border-[#073646]/8 bg-[linear-gradient(135deg,#041f29,#073646)] px-6 py-8 text-white sm:px-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 top-0 h-40 w-40 rounded-full bg-[#d4af37]/20 blur-3xl"
          />
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
            Eligibility briefing
          </p>
          <h2 className="font-heading mt-3 max-w-2xl text-3xl sm:text-4xl">
            {analysis.headline}
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white">
              <CountryFlag
                dest={destinations.find((d) => d.name === answers.destinationCountry)}
                size="sm"
              />
              {answers.destinationCountry}
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white">
              {PURPOSE_SHORT[answers.purpose] || answers.purpose}
            </span>
            <span className="rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-3 py-1.5 text-xs font-semibold text-[#f5dfa1]">
              {analysis.tierLabel}
            </span>
          </div>
        </div>

        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-5">
            <div className="rounded-2xl border border-[#073646]/10 bg-[#f7fbfc] p-6 text-center">
              <AnimatedScore score={analysis.score} tier={analysis.tier} />
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#087d8c]">
                Readiness score
              </p>
            </div>
            <div className="rounded-2xl border border-[#073646]/10 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                Pathway
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">{analysis.pathway}</p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#073646] px-5 py-3 text-sm font-semibold text-white hover:bg-[#087d8c]"
              >
                Discuss on WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[#073646]/15 px-5 py-3 text-sm font-semibold text-[#073646] hover:border-[#d4af37]"
              >
                Book consultation
              </Link>
              <button
                type="button"
                onClick={restart}
                className="text-sm font-semibold text-[#087d8c] hover:underline"
              >
                Start again
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <ResultBlock title="Strengths" icon={BadgeCheck} items={analysis.strengths} tone="good" />
            <ResultBlock title="Gaps" icon={FileWarning} items={analysis.gaps} tone="warn" />
            <ResultBlock
              title="Documents"
              icon={ClipboardList}
              items={analysis.documents.slice(0, 6)}
              tone="neutral"
            />
            <ResultBlock
              title="Next steps"
              icon={CheckCircle2}
              items={analysis.nextSteps}
              tone="good"
            />
            <p className="rounded-xl bg-[#edf4f6] px-4 py-3 text-xs leading-6 text-slate-600">
              {analysis.disclaimer}
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="rounded-[2rem] border border-[#073646]/10 bg-white shadow-[0_24px_80px_rgba(7,54,70,0.08)]">
      <div className="overflow-hidden rounded-t-[2rem] border-b border-[#073646]/8 bg-[#f7fbfc] px-5 py-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#087d8c]">
              <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
              Free eligibility check
            </p>
            <p className="font-heading mt-1 text-2xl text-[#073646] sm:text-3xl">
              {STEPS[step].prompt}
            </p>
          </div>
          <p className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            {step + 1} / {STEPS.length}
          </p>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#073646]/10">
          <motion.div
            className="h-full rounded-full bg-[linear-gradient(90deg,#087d8c,#d4af37)]"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease }}
          />
        </div>
      </div>

      <div className="relative overflow-visible p-5 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease }}
            className="space-y-5"
          >
            {step === 0 && (
              <CountryPicker
                label="Destination country"
                value={answers.destinationCountry}
                destinations={destinations}
                placeholder="Select destination"
                onChange={(name) => patch({ destinationCountry: name })}
              />
            )}

            {step === 1 && (
              <div className="grid gap-3 sm:grid-cols-2">
                {PURPOSES.map((item) => (
                  <OptionChip
                    key={item.id}
                    active={answers.purpose === item.id}
                    title={item.label}
                    hint={item.hint}
                    icon={item.icon}
                    onClick={() => patch({ purpose: item.id })}
                  />
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-5">
                <CountryPicker
                  label="Nationality / passport"
                  value={answers.nationality}
                  destinations={destinations}
                  placeholder="Tap here — select your passport country"
                  onChange={(name) => patch({ nationality: name })}
                />
                <p className="-mt-2 text-[11px] text-slate-500">
                  Choose the country on your passport. This field is required to continue.
                </p>
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    Current residence
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {[
                      { id: "qatar", label: "Qatar" },
                      { id: "gcc", label: "Other GCC" },
                      { id: "other", label: "Outside GCC" },
                    ].map((item) => (
                      <OptionChip
                        key={item.id}
                        active={answers.residence === item.id}
                        title={item.label}
                        onClick={() => patch({ residence: item.id })}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    Timeline
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {[
                      { id: "urgent", label: "Under 30 days" },
                      { id: "1-3", label: "1 – 3 months" },
                      { id: "3-6", label: "3 – 6 months" },
                      { id: "6plus", label: "6+ months" },
                    ].map((item) => (
                      <OptionChip
                        key={item.id}
                        active={answers.timeline === item.id}
                        title={item.label}
                        onClick={() => patch({ timeline: item.id })}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                {[
                  {
                    key: "documentReady" as const,
                    label: "Documents",
                    options: [
                      { id: "ready", label: "Ready" },
                      { id: "partial", label: "Partial" },
                      { id: "starting", label: "Starting" },
                    ],
                  },
                  {
                    key: "fundsReady" as const,
                    label: "Funds",
                    options: [
                      { id: "strong", label: "Strong" },
                      { id: "moderate", label: "Moderate" },
                      { id: "early", label: "Building" },
                    ],
                  },
                  {
                    key: "travelHistory" as const,
                    label: "Travel history",
                    options: [
                      { id: "strong", label: "Multiple" },
                      { id: "some", label: "Some" },
                      { id: "none", label: "Limited" },
                    ],
                  },
                ].map((group) => (
                  <div key={group.key}>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                      {group.label}
                    </p>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {group.options.map((item) => (
                        <OptionChip
                          key={item.id}
                          active={answers[group.key] === item.id}
                          title={item.label}
                          onClick={() => patch({ [group.key]: item.id })}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {step === 4 && (
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    Full name
                  </span>
                  <input
                    value={answers.name}
                    onChange={(e) => patch({ name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-4 py-3.5 text-sm outline-none focus:border-[#d4af37]"
                  />
                </label>
                <PhoneInputWithCountryCode
                  value={answers.contact}
                  onChange={(fullPhone) => patch({ contact: fullPhone })}
                  defaultDialCode="+974"
                />
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    Note (optional)
                  </span>
                  <textarea
                    rows={3}
                    value={answers.notes}
                    onChange={(e) => patch({ notes: e.target.value })}
                    placeholder="Anything important?"
                    className="w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-4 py-3 text-sm outline-none focus:border-[#d4af37]"
                  />
                </label>
                <p className="sm:col-span-2 inline-flex items-start gap-2 rounded-xl bg-[#edf4f6] px-4 py-3 text-xs leading-5 text-slate-600">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#087d8c]" />
                  Preparation guidance only — not a visa guarantee.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={step === 0 || loading}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-2 rounded-full border border-[#073646]/15 px-4 py-2.5 text-sm font-semibold text-[#073646] disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => {
                if (!canContinue()) {
                  setError("Complete this step to continue.");
                  return;
                }
                setStep((s) => s + 1);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#073646] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087d8c]"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={loading}
              onClick={() => void submit()}
              className="inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-5 py-2.5 text-sm font-semibold text-[#073646] shadow-[0_12px_30px_rgba(212,175,55,0.28)] hover:bg-[#e0c05a] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analysing…
                </>
              ) : (
                <>
                  Get briefing
                  <Sparkles className="h-4 w-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ResultBlock({
  title,
  items,
  icon: Icon,
  tone,
}: {
  title: string;
  items: string[];
  icon: React.ComponentType<{ className?: string }>;
  tone: "good" | "warn" | "neutral";
}) {
  const toneClass =
    tone === "good"
      ? "text-emerald-700"
      : tone === "warn"
        ? "text-amber-700"
        : "text-[#087d8c]";

  return (
    <div className="rounded-2xl border border-[#073646]/10 p-5">
      <p className={`inline-flex items-center gap-2 text-sm font-semibold ${toneClass}`}>
        <Icon className="h-4 w-4" />
        {title}
      </p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
