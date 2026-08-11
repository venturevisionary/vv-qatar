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
import { useMemo, useState } from "react";

import type { EligibilityAnalysis } from "@/lib/eligibility-engine";
import { siteConfig } from "@/data/site";

type DestinationOption = { name: string; slug: string; flag?: string };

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
  { id: "visit", label: "Visit / Tourist", hint: "Short stay, tourism, family visit", icon: Plane },
  { id: "study", label: "Study", hint: "University, college, language programs", icon: GraduationCap },
  { id: "work", label: "Work", hint: "Job offer, skilled role, sponsorship", icon: Briefcase },
  { id: "family", label: "Family", hint: "Spouse, children, dependent join", icon: Heart },
  { id: "migration", label: "Migration / PR", hint: "Longer settlement pathways", icon: Users },
  { id: "business", label: "Business", hint: "Meetings, conferences, trade", icon: ClipboardList },
] as const;

const STEPS = [
  { id: "destination", title: "Destination", prompt: "Where do you want to go?" },
  { id: "purpose", title: "Purpose", prompt: "What is the main reason for this visa?" },
  { id: "profile", title: "Your profile", prompt: "A few details that shape eligibility." },
  { id: "readiness", title: "Readiness", prompt: "How prepared are documents and funds?" },
  { id: "contact", title: "Contact", prompt: "Where should we send your briefing?" },
] as const;

const ease = [0.16, 1, 0.3, 1] as const;

function OptionCard({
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
      className={`rounded-2xl border p-4 text-left transition sm:p-5 ${
        active
          ? "border-[#d4af37] bg-[#073646] text-white shadow-[0_16px_40px_rgba(7,54,70,0.18)]"
          : "border-[#073646]/12 bg-white text-[#073646] hover:border-[#087d8c]/40"
      }`}
    >
      <div className="flex items-start gap-3">
        {Icon ? (
          <span
            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              active ? "bg-[#d4af37]/20 text-[#f5dfa1]" : "bg-[#edf4f6] text-[#087d8c]"
            }`}
          >
            <Icon className="h-4 w-4" />
          </span>
        ) : null}
        <span>
          <span className="block text-sm font-semibold sm:text-base">{title}</span>
          {hint ? (
            <span
              className={`mt-1 block text-xs leading-5 sm:text-sm ${
                active ? "text-slate-300" : "text-slate-500"
              }`}
            >
              {hint}
            </span>
          ) : null}
        </span>
      </div>
    </button>
  );
}

function ScoreRing({ score, tier }: { score: number; tier: EligibilityAnalysis["tier"] }) {
  const color =
    tier === "strong"
      ? "#087d8c"
      : tier === "promising"
        ? "#d4af37"
        : tier === "needs_prep"
          ? "#b45309"
          : "#64748b";
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative mx-auto h-36 w-36">
      <svg viewBox="0 0 120 120" className="-rotate-90">
        <circle cx="60" cy="60" r="54" fill="none" stroke="#e2e8f0" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="font-heading text-4xl text-[#073646]">{score}</p>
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
  const [destinationQuery, setDestinationQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<EligibilityAnalysis | null>(null);

  const filteredDestinations = useMemo(() => {
    const q = destinationQuery.trim().toLowerCase();
    const list = q
      ? destinations.filter((d) => d.name.toLowerCase().includes(q))
      : destinations;
    return list.slice(0, 18);
  }, [destinationQuery, destinations]);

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
        return answers.name.trim().length >= 2 && answers.contact.trim().length >= 5;
      default:
        return false;
    }
  }

  async function submit() {
    if (!canContinue()) {
      setError("Please complete this step to continue.");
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
        setError(data.message || "Assessment failed. Please try again.");
        return;
      }
      setAnalysis(data.analysis as EligibilityAnalysis);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function restart() {
    setAnalysis(null);
    setAnswers(INITIAL);
    setDestinationQuery("");
    setStep(0);
    setError(null);
  }

  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello Venture Visionary — I completed the eligibility check for ${answers.destinationCountry} (${answers.purpose}). My readiness score was ${analysis?.score ?? "—"}/100. I'd like a free consultation.`
  )}`;

  if (analysis) {
    return (
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease }}
        className="overflow-hidden rounded-[2rem] border border-[#073646]/10 bg-white shadow-[0_24px_80px_rgba(7,54,70,0.08)]"
      >
        <div className="border-b border-[#073646]/8 bg-[linear-gradient(135deg,#041f29,#073646)] px-6 py-8 text-white sm:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
            Your eligibility briefing
          </p>
          <h2 className="font-heading mt-3 max-w-2xl text-3xl sm:text-4xl">
            {analysis.headline}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">{analysis.summary}</p>
        </div>

        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#073646]/10 bg-[#f7fbfc] p-6 text-center">
              <ScoreRing score={analysis.score} tier={analysis.tier} />
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#087d8c]">
                {analysis.tierLabel}
              </p>
            </div>
            <div className="rounded-2xl border border-[#073646]/10 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                Suggested pathway
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">{analysis.pathway}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#073646] px-5 py-3 text-sm font-semibold text-white hover:bg-[#087d8c]"
              >
                Discuss on WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex flex-1 items-center justify-center rounded-full border border-[#073646]/15 px-5 py-3 text-sm font-semibold text-[#073646] hover:border-[#d4af37]"
              >
                Book consultation
              </Link>
            </div>
            <button
              type="button"
              onClick={restart}
              className="text-sm font-semibold text-[#087d8c] hover:underline"
            >
              Start another assessment
            </button>
          </div>

          <div className="space-y-5">
            <ResultBlock
              title="Strengths"
              icon={BadgeCheck}
              items={analysis.strengths}
              tone="good"
            />
            <ResultBlock
              title="Gaps to close"
              icon={FileWarning}
              items={analysis.gaps}
              tone="warn"
            />
            <ResultBlock
              title="Document focus"
              icon={ClipboardList}
              items={analysis.documents}
              tone="neutral"
            />
            <ResultBlock
              title="Recommended next steps"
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
    <div className="overflow-hidden rounded-[2rem] border border-[#073646]/10 bg-white shadow-[0_24px_80px_rgba(7,54,70,0.08)]">
      <div className="border-b border-[#073646]/8 bg-[#f7fbfc] px-5 py-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#087d8c]">
              <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
              Free AI-assisted eligibility check
            </p>
            <p className="font-heading mt-1 text-2xl text-[#073646] sm:text-3xl">
              {STEPS[step].prompt}
            </p>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Step {step + 1} / {STEPS.length}
          </p>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#073646]/10">
          <motion.div
            className="h-full rounded-full bg-[linear-gradient(90deg,#087d8c,#d4af37)]"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.45, ease }}
          />
        </div>
        <div className="mt-4 hidden gap-2 sm:flex">
          {STEPS.map((s, i) => (
            <div
              key={s.id}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${
                i === step
                  ? "bg-[#073646] text-white"
                  : i < step
                    ? "bg-[#d4af37]/25 text-[#073646]"
                    : "bg-white text-slate-400"
              }`}
            >
              {s.title}
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, x: -18 }}
            transition={{ duration: 0.35, ease }}
            className="space-y-5"
          >
            {step === 0 && (
              <>
                <input
                  value={destinationQuery}
                  onChange={(e) => setDestinationQuery(e.target.value)}
                  placeholder="Search country…"
                  className="w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-4 py-3 text-sm outline-none focus:border-[#d4af37]"
                />
                <div className="grid max-h-[340px] gap-2 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
                  {filteredDestinations.map((dest) => (
                    <OptionCard
                      key={dest.slug}
                      active={answers.destinationCountry === dest.name}
                      title={`${dest.flag ? `${dest.flag} ` : ""}${dest.name}`}
                      onClick={() => patch({ destinationCountry: dest.name })}
                    />
                  ))}
                </div>
              </>
            )}

            {step === 1 && (
              <div className="grid gap-3 sm:grid-cols-2">
                {PURPOSES.map((item) => (
                  <OptionCard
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
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    Nationality / passport
                  </span>
                  <input
                    value={answers.nationality}
                    onChange={(e) => patch({ nationality: e.target.value })}
                    placeholder="e.g. Bangladeshi, Indian, Egyptian"
                    className="w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-4 py-3 text-sm outline-none focus:border-[#d4af37]"
                  />
                </label>
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    Current residence
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {[
                      { id: "qatar", label: "Living in Qatar" },
                      { id: "gcc", label: "Other GCC" },
                      { id: "other", label: "Outside GCC" },
                    ].map((item) => (
                      <OptionCard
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
                    Ideal timeline
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {[
                      { id: "urgent", label: "Urgent (under 30 days)" },
                      { id: "1-3", label: "1 – 3 months" },
                      { id: "3-6", label: "3 – 6 months" },
                      { id: "6plus", label: "6+ months" },
                    ].map((item) => (
                      <OptionCard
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
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    Document readiness
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {[
                      { id: "ready", label: "Mostly ready" },
                      { id: "partial", label: "Partially ready" },
                      { id: "starting", label: "Just starting" },
                    ].map((item) => (
                      <OptionCard
                        key={item.id}
                        active={answers.documentReady === item.id}
                        title={item.label}
                        onClick={() => patch({ documentReady: item.id })}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    Funds / sponsorship
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {[
                      { id: "strong", label: "Strong evidence" },
                      { id: "moderate", label: "Moderate" },
                      { id: "early", label: "Still building" },
                    ].map((item) => (
                      <OptionCard
                        key={item.id}
                        active={answers.fundsReady === item.id}
                        title={item.label}
                        onClick={() => patch({ fundsReady: item.id })}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    International travel history
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {[
                      { id: "strong", label: "Multiple trips" },
                      { id: "some", label: "Some travel" },
                      { id: "none", label: "Limited / none" },
                    ].map((item) => (
                      <OptionCard
                        key={item.id}
                        active={answers.travelHistory === item.id}
                        title={item.label}
                        onClick={() => patch({ travelHistory: item.id })}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-1">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    Full name
                  </span>
                  <input
                    value={answers.name}
                    onChange={(e) => patch({ name: e.target.value })}
                    className="w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-4 py-3 text-sm outline-none focus:border-[#d4af37]"
                  />
                </label>
                <label className="block sm:col-span-1">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    WhatsApp / phone / email
                  </span>
                  <input
                    value={answers.contact}
                    onChange={(e) => patch({ contact: e.target.value })}
                    placeholder="+974 … or email"
                    className="w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-4 py-3 text-sm outline-none focus:border-[#d4af37]"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    Anything else we should know? (optional)
                  </span>
                  <textarea
                    rows={4}
                    value={answers.notes}
                    onChange={(e) => patch({ notes: e.target.value })}
                    className="w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-4 py-3 text-sm outline-none focus:border-[#d4af37]"
                  />
                </label>
                <p className="sm:col-span-2 inline-flex items-start gap-2 rounded-xl bg-[#edf4f6] px-4 py-3 text-xs leading-6 text-slate-600">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#087d8c]" />
                  Your answers generate a private readiness briefing. This is preparation guidance —
                  not a visa guarantee.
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
                  setError("Please complete this step to continue.");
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
                  Get my briefing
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
