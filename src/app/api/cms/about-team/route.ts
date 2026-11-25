import { NextResponse } from "next/server";

import { requireApiAdmin } from "@/lib/admin-api";
import {
  mergeAboutTeam,
  normalizeFounder,
  normalizeTeamMember,
  parseAboutPage,
  type AboutTeamMember,
} from "@/lib/about-team";
import { prisma } from "@/lib/prisma";

const SETTING_KEY = "aboutPage";

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const setting = await prisma.siteSetting.findUnique({
    where: { key: SETTING_KEY },
  });
  const about = parseAboutPage(setting?.value);

  return NextResponse.json({
    founder: about.founder,
    team: about.team,
  });
}

export async function PATCH(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const body = await request.json().catch(() => ({}));
  const existing = await prisma.siteSetting.findUnique({
    where: { key: SETTING_KEY },
  });

  const founder =
    body.founder && typeof body.founder === "object"
      ? normalizeFounder(body.founder)
      : undefined;

  let team: AboutTeamMember[] | undefined;
  if (Array.isArray(body.team)) {
    team = body.team.map((item: unknown, index: number) =>
      normalizeTeamMember(item, {
        id: `member-${index + 1}`,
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

  const nextValue = mergeAboutTeam(existing?.value, { founder, team });

  const setting = await prisma.siteSetting.upsert({
    where: { key: SETTING_KEY },
    update: { value: nextValue },
    create: { key: SETTING_KEY, value: nextValue },
  });

  const about = parseAboutPage(setting.value);
  return NextResponse.json({
    founder: about.founder,
    team: about.team,
  });
}
