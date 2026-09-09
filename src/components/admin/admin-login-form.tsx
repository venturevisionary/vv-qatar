"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck } from "lucide-react";

import { BrandLogo } from "@/components/shared/brand-logo";

const ease = [0.16, 1, 0.3, 1] as const;

export function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const shouldReduceMotion = useReducedMotion();
  const callbackUrl = searchParams.get("callbackUrl") || "/admin/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email: email.trim(),
        password,
        redirect: false,
        callbackUrl,
      });

      if (result?.error) {
        setError("Invalid email or password. Please try again.");
        setLoading(false);
        return;
      }

      router.push(callbackUrl);
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-[#041f29] text-white">
      {!shouldReduceMotion && (
        <>
          <motion.div
            className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#087d8c]/30 blur-3xl"
            animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.15, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-[#d4af37]/20 blur-3xl"
            animate={{ opacity: [0.25, 0.5, 0.25], x: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:px-8">
        <motion.div
          className="hidden space-y-6 lg:block"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          <BrandLogo size="footer" href="/" />
          <h1 className="font-heading mt-8 text-4xl leading-tight text-white sm:text-5xl">
            Admin Control Center
          </h1>
          <p className="max-w-md text-base leading-8 text-slate-300">
            Manage leads, blog, success stories, services, visa types, countries,
            and site settings from one secure dashboard.
          </p>
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <ShieldCheck className="h-5 w-5 text-[#d4af37]" />
            Secure credentials login with role-based access
          </div>
        </motion.div>

        <motion.div
          className="w-full"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.75, ease }}
        >
          <form
            onSubmit={onSubmit}
            className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8"
          >
            <p className="type-eyebrow text-[#f5dfa1]">Admin Access</p>
            <h2 className="font-heading mt-3 text-3xl text-white">Sign in</h2>
            <p className="mt-2 text-sm text-slate-300">
              Enter your admin credentials to continue.
            </p>

            <div className="mt-7 space-y-4">
              <label className="block">
                <span className="mb-1.5 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-400">
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition focus:border-[#d4af37]/60"
                  placeholder="admin@vvqatar.com"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-400">
                  <Lock className="h-3.5 w-3.5" />
                  Password
                </span>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 pr-12 text-sm text-white outline-none transition focus:border-[#d4af37]/60"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </label>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-xl border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200"
              >
                {error}
              </motion.p>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d4af37] px-5 py-3.5 text-sm font-semibold text-[#073646] transition hover:bg-white disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Sign in to dashboard"}
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <p className="mt-5 text-center text-sm text-slate-400">
              Need an admin account?{" "}
              <Link href="/admin/create" className="font-semibold text-[#f5dfa1] hover:text-white">
                Create with master key
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
