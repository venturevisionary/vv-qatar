"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { showError, showSuccess } from "@/lib/sweetalert";
import { trackLead } from "@/lib/tracking";

type NewsletterSubscribeFormProps = {
  sourcePage?: string;
  variant?: "footer" | "blog";
};

export function NewsletterSubscribeForm({
  sourcePage = "/newsletter",
  variant = "footer",
}: NewsletterSubscribeFormProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();

    if (!value.includes("@") || value.length < 5) {
      await showError("Invalid email", "Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, sourcePage }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) {
        await showError(
          "Subscribe failed",
          data.message || "Could not subscribe. Please try again."
        );
        return;
      }

      if (!data.alreadySubscribed) trackLead("newsletter", { page: sourcePage });
      setEmail("");
      await showSuccess(
        data.alreadySubscribed ? "Already subscribed" : "Subscribed",
        data.message || "Thanks for joining our newsletter."
      );
    } catch {
      await showError("Network error", "Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  }

  if (variant === "blog") {
    return (
      <form className="flex flex-col gap-3 sm:flex-row" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="blog-newsletter-email">
          Email address
        </label>
        <input
          id="blog-newsletter-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          autoComplete="email"
          disabled={loading}
          className="w-full rounded-full border border-white/15 bg-white/10 px-5 py-3.5 text-sm text-white outline-none placeholder:text-slate-300 focus:border-[#d4af37] disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-[#d4af37] px-6 py-3.5 text-sm font-semibold text-[#073646] hover:bg-white disabled:opacity-60"
        >
          {loading ? "Saving…" : "Subscribe"}
        </button>
      </form>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-3 flex rounded-2xl border border-white/10 bg-white/5 p-1.5"
    >
      <label className="sr-only" htmlFor="footer-newsletter-email">
        Email address for newsletter
      </label>
      <input
        id="footer-newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter your email"
        autoComplete="email"
        disabled={loading}
        aria-label="Email address for newsletter"
        className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-white outline-none placeholder:text-slate-500 disabled:opacity-60"
      />
      <button
        type="submit"
        disabled={loading}
        aria-label="Subscribe to newsletter"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d4af37] text-[#073646] hover:bg-white disabled:opacity-60"
      >
        <ArrowRight className="h-5 w-5" />
      </button>
    </form>
  );
}
