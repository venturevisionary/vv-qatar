"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Loader2,
  Sparkles,
  X,
} from "lucide-react";

import {
  WELCOME_POPUP_STORAGE_KEY,
  welcomePopupContent,
  welcomeVisaInterests,
} from "@/data/welcome-popup";

type PopupStatus = "idle" | "loading" | "success" | "error";

function getStoredState() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(WELCOME_POPUP_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as { state: "dismissed" | "submitted" }) : null;
  } catch {
    return null;
  }
}

function persistState(state: "dismissed" | "submitted") {
  localStorage.setItem(
    WELCOME_POPUP_STORAGE_KEY,
    JSON.stringify({ state, at: Date.now() })
  );
}

export function WelcomeLeadPopup() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<PopupStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interest: welcomeVisaInterests[0].label as string,
  });

  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    if (isAdmin) return;
    const stored = getStoredState();
    if (stored?.state === "dismissed" || stored?.state === "submitted") return;

    const timer = window.setTimeout(() => setOpen(true), 1800);
    return () => window.clearTimeout(timer);
  }, [isAdmin]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  if (isAdmin) return null;

  function closePopup(persist: "dismissed" | null) {
    setOpen(false);
    if (persist) persistState(persist);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/welcome-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(data.message ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      persistState("submitted");
      window.setTimeout(() => setOpen(false), 2600);
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  }

  const content = welcomePopupContent;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-3 sm:items-center sm:p-6"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Close welcome popup"
            className="absolute inset-0 bg-[#031820]/72 backdrop-blur-sm"
            onClick={() => closePopup("dismissed")}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-popup-title"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-4xl overflow-hidden rounded-[1.75rem] border border-white/15 bg-white shadow-[0_40px_100px_rgba(3,24,32,0.45)] sm:rounded-[2rem]"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => closePopup("dismissed")}
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white transition hover:border-[#d4af37] hover:bg-[#073646] sm:right-4 sm:top-4"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative overflow-hidden bg-[linear-gradient(145deg,#073646_0%,#087d8c_52%,#0a5a68_100%)] px-6 py-8 text-white sm:px-8 sm:py-10">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(212,175,55,0.22),transparent_32%)]"
                />
                <div
                  aria-hidden
                  className="mesh-overlay pointer-events-none absolute inset-0 opacity-10"
                />

                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {content.eyebrow}
                  </div>

                  <h2
                    id="welcome-popup-title"
                    className="font-heading mt-5 text-3xl font-semibold leading-tight sm:text-4xl"
                  >
                    {content.title}
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-7 text-slate-100 sm:text-base">
                    {content.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {content.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-3 text-sm text-slate-100">
                        <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-7 sm:px-8 sm:py-9">
                {status === "success" ? (
                  <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#087d8c]/12 text-[#087d8c]">
                      <CheckCircle2 className="h-8 w-8" />
                    </span>
                    <h3 className="mt-5 text-2xl font-semibold text-[#073646]">
                      {content.successTitle}
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
                      {content.successMessage}
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#087d8c]">
                      Free consultation
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-[#073646]">
                      Tell us how we can help
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Share your details and our Doha team will contact you shortly.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                      <label className="block">
                        <span className="mb-1.5 block text-sm font-semibold text-[#073646]">
                          Full name
                        </span>
                        <input
                          required
                          value={form.name}
                          onChange={(event) =>
                            setForm((current) => ({ ...current, name: event.target.value }))
                          }
                          placeholder="Your name"
                          className="w-full rounded-2xl border border-[#073646]/12 bg-[#f7fbfc] px-4 py-3 text-sm text-[#073646] outline-none transition focus:border-[#087d8c] focus:ring-2 focus:ring-[#087d8c]/15"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-sm font-semibold text-[#073646]">
                          WhatsApp / phone
                        </span>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(event) =>
                            setForm((current) => ({ ...current, phone: event.target.value }))
                          }
                          placeholder="+974 ..."
                          className="w-full rounded-2xl border border-[#073646]/12 bg-[#f7fbfc] px-4 py-3 text-sm text-[#073646] outline-none transition focus:border-[#087d8c] focus:ring-2 focus:ring-[#087d8c]/15"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-sm font-semibold text-[#073646]">
                          Email
                        </span>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(event) =>
                            setForm((current) => ({ ...current, email: event.target.value }))
                          }
                          placeholder="you@email.com"
                          className="w-full rounded-2xl border border-[#073646]/12 bg-[#f7fbfc] px-4 py-3 text-sm text-[#073646] outline-none transition focus:border-[#087d8c] focus:ring-2 focus:ring-[#087d8c]/15"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-sm font-semibold text-[#073646]">
                          Visa interest
                        </span>
                        <select
                          value={form.interest}
                          onChange={(event) =>
                            setForm((current) => ({ ...current, interest: event.target.value }))
                          }
                          className="w-full rounded-2xl border border-[#073646]/12 bg-[#f7fbfc] px-4 py-3 text-sm text-[#073646] outline-none transition focus:border-[#087d8c] focus:ring-2 focus:ring-[#087d8c]/15"
                        >
                          {welcomeVisaInterests.map((item) => (
                            <option key={item.value} value={item.label}>
                              {item.label}
                            </option>
                          ))}
                        </select>
                      </label>

                      {status === "error" && errorMessage ? (
                        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                          {errorMessage}
                        </p>
                      ) : null}

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#073646] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#d4af37] hover:text-[#073646] disabled:opacity-70"
                      >
                        {status === "loading" ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            {content.cta}
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => closePopup("dismissed")}
                        className="w-full text-center text-sm font-medium text-slate-500 transition hover:text-[#087d8c]"
                      >
                        {content.dismiss}
                      </button>

                      <p className="text-center text-xs leading-6 text-slate-500">
                        By submitting, you agree to our{" "}
                        <Link
                          href="/privacy-policy"
                          className="font-semibold text-[#087d8c] hover:text-[#073646]"
                          onClick={() => closePopup(null)}
                        >
                          Privacy Policy
                        </Link>
                        . We never share your details with third parties.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
