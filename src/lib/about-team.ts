import { aboutFounder, aboutTeam, defaultAboutPageContent } from "@/data/about";

export type AboutTeamMember = {
  id: string;
  name: string | null;
  role: string;
  roleMobile: string;
  initials: string;
  image: string | null;
  bio: string;
  bioMobile: string;
};

export type AboutFounder = {
  name: string;
  role: string;
  initials: string;
  image: string;
  quote: string[];
  quoteMobile: string;
};

export type AboutPagePayload = Omit<
  typeof defaultAboutPageContent,
  "founder" | "team"
> & {
  founder: AboutFounder;
  team: AboutTeamMember[];
};

function asString(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function asNullableString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

export function normalizeTeamMember(
  raw: unknown,
  fallback: AboutTeamMember
): AboutTeamMember {
  if (!raw || typeof raw !== "object") return { ...fallback };
  const row = raw as Record<string, unknown>;
  return {
    id: asString(row.id, fallback.id),
    name: asNullableString(row.name),
    role: asString(row.role, fallback.role),
    roleMobile: asString(row.roleMobile, fallback.roleMobile),
    initials: asString(row.initials, fallback.initials).slice(0, 4).toUpperCase(),
    image: asNullableString(row.image),
    bio: asString(row.bio, fallback.bio),
    bioMobile: asString(row.bioMobile, fallback.bioMobile),
  };
}

export function normalizeFounder(raw: unknown): AboutFounder {
  const fallback = aboutFounder;
  if (!raw || typeof raw !== "object") return { ...fallback, quote: [...fallback.quote] };
  const row = raw as Record<string, unknown>;
  const quote = Array.isArray(row.quote)
    ? row.quote.filter((item): item is string => typeof item === "string")
    : fallback.quote;
  return {
    name: asString(row.name, fallback.name),
    role: asString(row.role, fallback.role),
    initials: asString(row.initials, fallback.initials).slice(0, 4).toUpperCase(),
    image: asString(row.image, fallback.image) || fallback.image,
    quote: quote.length ? quote : [...fallback.quote],
    quoteMobile: asString(row.quoteMobile, fallback.quoteMobile),
  };
}

export function parseAboutPage(value: unknown): AboutPagePayload {
  const base = defaultAboutPageContent;
  if (!value || typeof value !== "object") {
    return {
      ...base,
      founder: { ...aboutFounder, quote: [...aboutFounder.quote] },
      team: aboutTeam.map((member) => ({ ...member })),
    };
  }

  const row = value as Record<string, unknown>;
  const defaults = aboutTeam.map((member) => ({ ...member }));
  const rawTeam = Array.isArray(row.team) ? row.team : defaults;

  const byId = new Map(
    rawTeam.map((item) => {
      const id =
        item && typeof item === "object" && "id" in item
          ? String((item as { id: unknown }).id)
          : "";
      return [id, item] as const;
    })
  );

  // Keep the three known slots in order; append any extra custom members after.
  const team: AboutTeamMember[] = defaults.map((fallback) =>
    normalizeTeamMember(byId.get(fallback.id) ?? fallback, fallback)
  );

  for (const item of rawTeam) {
    if (!item || typeof item !== "object") continue;
    const id = String((item as { id?: unknown }).id || "");
    if (!id || defaults.some((d) => d.id === id)) continue;
    team.push(
      normalizeTeamMember(item, {
        id,
        name: null,
        role: "Team member",
        roleMobile: "Team",
        initials: "TM",
        image: null,
        bio: "",
        bioMobile: "",
      })
    );
  }

  return {
    ...base,
    ...(row as Partial<AboutPagePayload>),
    founder: normalizeFounder(row.founder),
    team,
  };
}

export function mergeAboutTeam(
  existing: unknown,
  patch: { founder?: AboutFounder; team?: AboutTeamMember[] }
) {
  const current = parseAboutPage(existing);
  return {
    ...current,
    founder: patch.founder ? normalizeFounder(patch.founder) : current.founder,
    team: patch.team
      ? patch.team.map((member, index) =>
          normalizeTeamMember(
            member,
            current.team[index] ?? {
              id: member.id || `member-${index + 1}`,
              name: null,
              role: "Team member",
              roleMobile: "Team",
              initials: "TM",
              image: null,
              bio: "",
              bioMobile: "",
            }
          )
        )
      : current.team,
  };
}
