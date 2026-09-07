"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Loader2, MessageCircle, X } from "lucide-react";

import { PhoneInputWithCountryCode } from "@/components/shared/phone-input-with-country-code";
import { isValidFullPhone } from "@/data/phone-country-codes";
import { siteConfig } from "@/data/site";
import {
  WELCOME_POPUP_STORAGE_KEY,
  welcomePopupContent,
  welcomeVisaInterests,
} from "@/data/welcome-popup";
import { showError, showSuccess } from "@/lib/sweetalert";

type PopupStatus = "idle" | "loading";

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

  const content = welcomePopupContent;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (form.name.trim().length < 2) {
      await showError("Missing name", "Please enter your full name.");
      return;
    }
    if (!form.email.includes("@") || form.email.trim().length < 5) {
      await showError("Invalid email", "Please enter a valid email.");
      return;
    }
    if (!isValidFullPhone(form.phone)) {
      await showError(
        "Invalid phone",
        "Please enter a valid WhatsApp / phone number."
      );
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/welcome-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          interest: form.interest,
          sourcePage: "/welcome-popup",
          subject: "Welcome Popup — Free Consultation",
        }),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setStatus("idle");
        await showError(
          "Something went wrong",
          data.message ?? "Please try again."
        );
        return;
      }

      persistState("submitted");
      setOpen(false);
      setStatus("idle");
      await showSuccess(content.successTitle, content.successMessage);
    } catch {
      setStatus("idle");
      await showError("Network error", "Please try again.");
    }
  }

  const fieldClass =
    "w-full rounded-xl border border-white/15 bg-white/95 px-3 py-2.5 text-[16px] text-[#073646] outline-none transition placeholder:text-slate-400 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/25 sm:text-sm";

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-end sm:justify-end sm:p-5 md:p-6"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <button
            type="button"
            aria-label="Close welcome popup"
            className="pointer-events-auto absolute inset-0 bg-[#031820]/45 backdrop-blur-[3px]"
            onClick={() => closePopup("dismissed")}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-popup-title"
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 36, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="pointer-events-auto relative z-10 flex w-full max-w-none flex-col overflow-visible rounded-t-[1.5rem] border border-[#d4af37]/35 border-b-0 shadow-[0_28px_70px_rgba(3,24,32,0.45)] max-h-[min(88dvh,calc(100dvh-4.75rem-env(safe-area-inset-bottom)))] mb-[calc(4.75rem+env(safe-area-inset-bottom))] sm:mb-0 sm:max-h-[min(85dvh,640px)] sm:max-w-[360px] sm:rounded-[1.35rem] sm:border-b"
          >
            {/* Atmosphere (clipped to radius) */}
            <div
              aria-hidden
              className="absolute inset-0 overflow-hidden rounded-[inherit]"
            >
              <div className="absolute inset-0 bg-[linear-gradient(160deg,#052833_0%,#073646_42%,#0a4a56_78%,#087d8c_100%)]" />
              <div className="absolute -right-16 -top-20 h-44 w-44 rounded-full bg-[#d4af37]/20 blur-3xl" />
              <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-[#087d8c]/35 blur-3xl" />
              <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#d4af37,transparent)]" />
            </div>

            {/* Mobile drag hint */}
            <div
              aria-hidden
              className="relative z-10 flex justify-center pt-2.5 sm:hidden"
            >
              <span className="h-1 w-10 rounded-full bg-white/35" />
            </div>

            <button
              type="button"
              aria-label="Close"
              onClick={() => closePopup("dismissed")}
              className="absolute right-2.5 top-2.5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-[#073646] sm:h-8 sm:w-8"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain px-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-4 sm:pb-4 sm:pt-4">
              <div className="pr-10">
                <div className="flex items-start gap-2.5 sm:items-center sm:gap-3">
                  <span className="relative h-10 w-[6.5rem] shrink-0 overflow-hidden rounded-lg bg-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] ring-1 ring-[#d4af37]/45 sm:h-11 sm:w-[7.25rem] sm:rounded-xl">
                    <Image
                      src={siteConfig.brandLogo}
                      alt=""
                      fill
                      className="object-contain p-1"
                      sizes="116px"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f5dfa1] sm:tracking-[0.22em]">
                      <MessageCircle className="h-3 w-3 shrink-0" />
                      {content.eyebrow}
                    </p>
                    <h2
                      id="welcome-popup-title"
                      className="font-heading mt-0.5 text-[1.2rem] font-semibold leading-snug text-white sm:text-[1.35rem]"
                    >
                      {content.title}
                    </h2>
                  </div>
                </div>
                <p className="mt-2 text-[12.5px] leading-5 text-white/70 sm:mt-2.5 sm:text-[13px]">
                  {content.description}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3">
                  {content.trust.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-medium tracking-wide text-white/90 sm:px-2.5 sm:py-1"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-3.5 space-y-2.5 sm:mt-4">
                <input
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, name: event.target.value }))
                  }
                  placeholder="Full name"
                  autoComplete="name"
                  className={fieldClass}
                />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, email: event.target.value }))
                  }
                  placeholder="Email address"
                  autoComplete="email"
                  className={fieldClass}
                />

                <PhoneInputWithCountryCode
                  label="WhatsApp / phone"
                  value={form.phone}
                  onChange={(phone) =>
                    setForm((current) => ({ ...current, phone }))
                  }
                  defaultDialCode="+974"
                  compact
                />

                <div>
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f5dfa1]/90">
                    Visa interest
                  </p>
                  <div className="-mx-0.5 flex gap-1.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden">
                    {welcomeVisaInterests.map((item) => {
                      const active = form.interest === item.label;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() =>
                            setForm((current) => ({
                              ...current,
                              interest: item.label,
                            }))
                          }
                          className={`shrink-0 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition sm:py-1 ${
                            active
                              ? "bg-[#d4af37] text-[#073646] shadow-[0_6px_16px_rgba(212,175,55,0.35)]"
                              : "border border-white/20 bg-white/10 text-white/85 hover:border-[#d4af37]/50 hover:bg-white/15"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#d4af37] px-4 py-3 text-sm font-semibold text-[#073646] shadow-[0_12px_28px_rgba(212,175,55,0.35)] transition hover:bg-[#f5dfa1] disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      {content.cta}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => closePopup("dismissed")}
                    className="min-h-10 text-xs font-medium text-white/45 transition hover:text-white/80"
                  >
                    {content.dismiss}
                  </button>
                  <Link
                    href="/privacy-policy"
                    onClick={() => closePopup(null)}
                    className="text-[10px] font-medium text-white/40 hover:text-[#f5dfa1]"
                  >
                    Privacy Policy
                  </Link>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
