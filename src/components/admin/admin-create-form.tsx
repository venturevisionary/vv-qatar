"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  ShieldPlus,
  UserRound,
} from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

export function AdminCreateForm() {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [masterKey, setMasterKey] = useState("");
  const [role, setRole] = useState<"SUPER_ADMIN" | "EDITOR" | "SUPPORT">(
    "SUPER_ADMIN"
  );
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [status, setStatus] = useState<{
    hasAdmins: boolean;
    masterKeyConfigured: boolean;
  } | null>(null);

  useEffect(() => {
    fetch("/api/admin/create")
      .then((r) => r.json())
      .then((d) =>
        setStatus({
          hasAdmins: Boolean(d.hasAdmins),
          masterKeyConfigured: Boolean(d.masterKeyConfigured),
        })
      )
      .catch(() =>
        setStatus({ hasAdmins: false, masterKeyConfigured: false })
      );
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          confirmPassword,
          role,
          masterKey,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Unable to create admin");
        setLoading(false);
        return;
      }

      setSuccess(data.message || "Admin created successfully");
      setTimeout(() => {
        router.push("/admin/login");
      }, 900);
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
            className="pointer-events-none absolute -right-16 top-10 h-72 w-72 rounded-full bg-[#087d8c]/25 blur-3xl"
            animate={{ opacity: [0.3, 0.55, 0.3], scale: [1, 1.12, 1] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-[#d4af37]/15 blur-3xl"
            animate={{ opacity: [0.2, 0.45, 0.2], x: [0, 18, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      <div className="relative mx-auto flex w-full max-w-xl flex-col justify-center px-4 py-14 sm:px-6">
        <motion.form
          onSubmit={onSubmit}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, ease }}
          className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8"
        >
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-white/5 px-3 py-1.5 text-xs text-[#f5dfa1]">
            <ShieldPlus className="h-3.5 w-3.5" />
            Secure onboarding
          </div>
          <h1 className="font-heading mt-3 text-3xl text-white sm:text-4xl">
            Create admin account
          </h1>
          <p className="mt-2 text-sm leading-7 text-slate-300">
            A valid <span className="text-[#f5dfa1]">master key</span> is required.
            {status && !status.hasAdmins
              ? " This will create your first SUPER ADMIN."
              : " Existing admins remain unchanged."}
          </p>

          {status && !status.masterKeyConfigured && (
            <div className="mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-sm text-amber-100">
              Set <code className="text-[#f5dfa1]">ADMIN_MASTER_KEY</code> in `.env`
              (min 8 chars) and restart the server.
            </div>
          )}

          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-1.5 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-400">
                <UserRound className="h-3.5 w-3.5" />
                Full name
              </span>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm outline-none focus:border-[#d4af37]/60"
                placeholder="Hasibul Hossen"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-400">
                <Mail className="h-3.5 w-3.5" />
                Email
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm outline-none focus:border-[#d4af37]/60"
                placeholder="admin@vvqatar.com"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 pr-11 text-sm outline-none focus:border-[#d4af37]/60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-slate-400">
                  Confirm
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm outline-none focus:border-[#d4af37]/60"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-slate-400">
                Role
              </span>
              <select
                value={role}
                onChange={(e) =>
                  setRole(e.target.value as "SUPER_ADMIN" | "EDITOR" | "SUPPORT")
                }
                className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm outline-none focus:border-[#d4af37]/60"
              >
                <option value="SUPER_ADMIN">Super Admin</option>
                <option value="EDITOR">Editor</option>
                <option value="SUPPORT">Support</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-400">
                <KeyRound className="h-3.5 w-3.5" />
                Master key
              </span>
              <input
                type="password"
                required
                minLength={8}
                value={masterKey}
                onChange={(e) => setMasterKey(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm outline-none focus:border-[#d4af37]/60"
                placeholder="Server ADMIN_MASTER_KEY"
              />
            </label>
          </div>

          {error && (
            <p className="mt-4 rounded-xl border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {error}
            </p>
          )}
          {success && (
            <p className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-100">
              {success} Redirecting to login…
            </p>
          )}

          <motion.button
            type="submit"
            disabled={loading || Boolean(status && !status.masterKeyConfigured)}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d4af37] px-5 py-3.5 text-sm font-semibold text-[#073646] hover:bg-white disabled:opacity-60"
          >
            {loading ? "Creating…" : "Create admin"}
            <ArrowRight className="h-4 w-4" />
          </motion.button>

          <p className="mt-5 text-center text-sm text-slate-400">
            Already have an account?{" "}
            <Link href="/admin/login" className="font-semibold text-[#f5dfa1] hover:text-white">
              Sign in
            </Link>
          </p>
        </motion.form>
      </div>
    </div>
  );
}
