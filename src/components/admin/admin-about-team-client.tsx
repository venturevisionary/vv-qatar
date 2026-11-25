"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Save, UserRound } from "lucide-react";

import { AdminImageField } from "@/components/admin/admin-image-field";
import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import type { AboutFounder, AboutTeamMember } from "@/lib/about-team";
import { showError, showSuccess } from "@/lib/sweetalert";

type Props = {
  initialFounder: AboutFounder;
  initialTeam: AboutTeamMember[];
};

function fieldClass() {
  return "w-full rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-3 py-2.5 text-sm outline-none transition focus:border-[#d4af37] focus:bg-white";
}

function labelClass() {
  return "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]";
}

export function AdminAboutTeamClient({ initialFounder, initialTeam }: Props) {
  const router = useRouter();
  const [founder, setFounder] = useState(initialFounder);
  const [team, setTeam] = useState(initialTeam);
  const [saving, setSaving] = useState(false);

  function updateMember(index: number, patch: Partial<AboutTeamMember>) {
    setTeam((prev) =>
      prev.map((member, i) => (i === index ? { ...member, ...patch } : member))
    );
  }

  async function save() {
    setSaving(true);
    try {
      const res = await fetch("/api/cms/about-team", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ founder, team }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        await showError(data.error || "Could not save team photos");
        return;
      }
      if (data.founder) setFounder(data.founder);
      if (Array.isArray(data.team)) setTeam(data.team);
      await showSuccess("Team photos saved — check the About page.");
      router.refresh();
    } catch {
      await showError("Could not save team photos");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="About · Team photos"
        description="Upload photos for the Our Team cards and founder portrait on the About page. Empty photo = initials placeholder."
        actions={
          <button
            type="button"
            onClick={() => void save()}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-[#073646] px-4 py-2 text-sm font-semibold text-white hover:bg-[#087d8c] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {saving ? "Saving…" : "Save changes"}
          </button>
        }
      />

      <AdminPanel
        title="Founder portrait"
        description="Shown in the Founder section above Our Team."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass()}>Name</label>
            <input
              className={fieldClass()}
              value={founder.name}
              onChange={(e) =>
                setFounder((prev) => ({ ...prev, name: e.target.value }))
              }
            />
          </div>
          <div>
            <label className={labelClass()}>Role</label>
            <input
              className={fieldClass()}
              value={founder.role}
              onChange={(e) =>
                setFounder((prev) => ({ ...prev, role: e.target.value }))
              }
            />
          </div>
          <AdminImageField
            label="Founder photo"
            value={founder.image}
            onChange={(url) =>
              setFounder((prev) => ({ ...prev, image: url || "/hasibul.jpg" }))
            }
            required
          />
        </div>
      </AdminPanel>

      <div className="grid gap-6">
        {team.map((member, index) => (
          <AdminPanel
            key={member.id}
            title={`Team card ${index + 1}`}
            description={member.role}
          >
            <div className="mb-4 flex items-center gap-3 rounded-xl border border-[#073646]/10 bg-[#f7fbfc] p-3">
              {member.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={member.image}
                  alt=""
                  className="h-16 w-14 rounded-lg object-cover"
                />
              ) : (
                <div className="flex h-16 w-14 items-center justify-center rounded-lg bg-[#073646] font-display text-lg text-[#f5dfa1]">
                  {member.initials || <UserRound className="h-5 w-5" />}
                </div>
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#073646]">
                  {member.name || member.role}
                </p>
                <p className="text-xs text-slate-500">
                  {member.image ? "Photo set" : "Using initials until a photo is uploaded"}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass()}>Display name · optional</label>
                <input
                  className={fieldClass()}
                  value={member.name ?? ""}
                  placeholder="Leave empty to show role only"
                  onChange={(e) =>
                    updateMember(index, {
                      name: e.target.value.trim() ? e.target.value : null,
                    })
                  }
                />
              </div>
              <div>
                <label className={labelClass()}>Initials (fallback)</label>
                <input
                  className={fieldClass()}
                  value={member.initials}
                  maxLength={4}
                  onChange={(e) =>
                    updateMember(index, {
                      initials: e.target.value.toUpperCase(),
                    })
                  }
                />
              </div>
              <div>
                <label className={labelClass()}>Role</label>
                <input
                  className={fieldClass()}
                  value={member.role}
                  onChange={(e) =>
                    updateMember(index, { role: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={labelClass()}>Role · mobile</label>
                <input
                  className={fieldClass()}
                  value={member.roleMobile}
                  onChange={(e) =>
                    updateMember(index, { roleMobile: e.target.value })
                  }
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass()}>Bio</label>
                <textarea
                  className={`${fieldClass()} min-h-[88px]`}
                  value={member.bio}
                  onChange={(e) => updateMember(index, { bio: e.target.value })}
                />
              </div>
              <AdminImageField
                label="Team photo"
                value={member.image ?? ""}
                onChange={(url) =>
                  updateMember(index, { image: url.trim() ? url : null })
                }
              />
            </div>
          </AdminPanel>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => void save()}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#073646] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087d8c] disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {saving ? "Saving…" : "Save team photos"}
        </button>
      </div>
    </div>
  );
}
