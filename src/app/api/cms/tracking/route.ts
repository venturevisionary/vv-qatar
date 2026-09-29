import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { requireApiAdmin, requireApiSuperAdmin } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";
import {
  EMPTY_TRACKING_CONFIG,
  isValidTrackingId,
  normalizeTrackingId,
  parseTrackingConfig,
  TRACKING_PROVIDERS,
  TRACKING_SETTING_KEY,
  type TrackingConfig,
} from "@/lib/tracking-config";

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const setting = await prisma.siteSetting.findUnique({ where: { key: TRACKING_SETTING_KEY } });
  return NextResponse.json({ config: parseTrackingConfig(setting?.value) });
}

export async function PATCH(request: Request) {
  const { error } = await requireApiSuperAdmin();
  if (error) return error;

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const config: TrackingConfig = structuredClone(EMPTY_TRACKING_CONFIG);
  const errors: string[] = [];

  for (const { key, label } of TRACKING_PROVIDERS) {
    const entry = (body[key] ?? {}) as { id?: unknown; enabled?: unknown };
    const id = normalizeTrackingId(key, entry.id);
    const enabled = Boolean(entry.enabled);
    if (id && !isValidTrackingId(key, id)) {
      errors.push(`${label}: "${id}" is not a valid ID`);
      continue;
    }
    if (enabled && !id) {
      errors.push(`${label}: add an ID before turning it on`);
      continue;
    }
    config[key] = { id, enabled: enabled && Boolean(id) };
  }

  if (errors.length) {
    return NextResponse.json({ error: errors.join(" · ") }, { status: 400 });
  }

  await prisma.siteSetting.upsert({
    where: { key: TRACKING_SETTING_KEY },
    update: { value: config },
    create: { key: TRACKING_SETTING_KEY, value: config },
  });
  revalidatePath("/", "layout");

  return NextResponse.json({ config });
}
