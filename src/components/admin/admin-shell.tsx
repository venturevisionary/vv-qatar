"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  BookOpen,
  Building2,
  FileText,
  Flag,
  Globe2,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Megaphone,
  Newspaper,
  Radar,
  Search,
  Settings,
  Shield,
  Sparkles,
  UserRound,
  Users,
} from "lucide-react";

import { BrandLogo } from "@/components/shared/brand-logo";

const nav = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/dashboard/leads", label: "Leads", icon: Users },
  { href: "/admin/dashboard/blog", label: "Blog / News", icon: Newspaper },
  { href: "/admin/dashboard/success-stories", label: "Success Stories", icon: Sparkles },
  { href: "/admin/dashboard/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/dashboard/about-team", label: "About Team", icon: UserRound },
  { href: "/admin/dashboard/services", label: "Services", icon: BookOpen },
  { href: "/admin/dashboard/business-launch", label: "Business Launch", icon: Megaphone },
  { href: "/admin/dashboard/visa-types", label: "Visa Types", icon: FileText },
  { href: "/admin/dashboard/countries", label: "Countries", icon: Globe2 },
  { href: "/admin/dashboard/embassies", label: "Embassies", icon: Building2 },
  { href: "/admin/dashboard/pages", label: "Pages", icon: Flag },
  { href: "/admin/dashboard/seo", label: "Site SEO", icon: Search },
  { href: "/admin/dashboard/tracking", label: "Tracking & Pixels", icon: Radar },
  { href: "/admin/dashboard/settings", label: "Settings", icon: Settings },
  { href: "/admin/dashboard/admins", label: "Admins", icon: Shield },
];

type AdminShellProps = {
  userName: string;
  userRole: string;
  children: React.ReactNode;
};

export function AdminShell({ userName, userRole, children }: AdminShellProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#edf4f6] text-[#073646]">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-[#073646]/10 bg-[#041f29] text-white lg:flex">
          <div className="border-b border-white/10 px-5 py-5">
            <BrandLogo size="compact" href="/" />
            <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-slate-400">
              Admin Panel
            </p>
          </div>
          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
            {nav.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/admin/dashboard" && pathname.startsWith(item.href));
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition ${
                    active
                      ? "bg-[#d4af37] font-semibold text-[#073646]"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-white/10 p-4">
            <p className="truncate text-sm font-semibold text-white">{userName}</p>
            <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#f5dfa1]">
              {userRole.replace("_", " ")}
            </p>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/admin/login" })}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-3 py-2 text-sm text-white hover:border-[#d4af37] hover:text-[#f5dfa1]"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-[#073646]/10 bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087d8c]">
                  Dashboard
                </p>
                <p className="font-heading text-lg text-[#073646] sm:text-xl">
                  Content & operations
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href="/"
                  target="_blank"
                  className="rounded-full border border-[#073646]/15 px-3 py-2 text-xs font-semibold text-[#073646] hover:border-[#087d8c] sm:text-sm"
                >
                  View site
                </Link>
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/admin/login" })}
                  className="rounded-full bg-[#073646] px-3 py-2 text-xs font-semibold text-white hover:bg-[#087d8c] lg:hidden sm:text-sm"
                >
                  Sign out
                </button>
              </div>
            </div>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {nav.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/admin/dashboard" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                      active
                        ? "bg-[#073646] text-white"
                        : "border border-[#073646]/15 bg-white text-[#073646]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </header>
          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
