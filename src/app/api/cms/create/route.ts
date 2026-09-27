import { NextResponse } from "next/server";

import { hashPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";
import { getAdminMasterKey } from "@/lib/env";
import { adminCreateSchema } from "@/lib/validators/admin-auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = adminCreateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, password, confirmPassword, role, masterKey } =
      parsed.data;

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: "Passwords do not match" },
        { status: 400 }
      );
    }

    const configuredMasterKey = getAdminMasterKey();

    if (!configuredMasterKey) {
      return NextResponse.json(
        {
          error:
            "ADMIN_MASTER_KEY is not configured on the server. Add it to .env and restart.",
        },
        { status: 503 }
      );
    }

    if (masterKey !== configuredMasterKey) {
      return NextResponse.json(
        { error: "Invalid master key" },
        { status: 403 }
      );
    }

    const existing = await prisma.adminUser.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existing) {
      return NextResponse.json(
        { error: "An admin with this email already exists" },
        { status: 409 }
      );
    }

    const adminCount = await prisma.adminUser.count();
    const assignedRole =
      adminCount === 0 ? "SUPER_ADMIN" : role === "SUPER_ADMIN" ? "SUPER_ADMIN" : role;

    const user = await prisma.adminUser.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        passwordHash: await hashPassword(password),
        role: assignedRole,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      ok: true,
      user,
      message:
        adminCount === 0
          ? "First super admin created successfully"
          : "Admin account created successfully",
    });
  } catch (error) {
    console.error("[admin/create]", error);
    return NextResponse.json(
      { error: "Unable to create admin account" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const count = await prisma.adminUser.count();
    return NextResponse.json({
      hasAdmins: count > 0,
      count,
      masterKeyConfigured: Boolean(getAdminMasterKey()),
    });
  } catch (error) {
    console.error("[admin/create GET]", error);
    return NextResponse.json(
      { error: "Unable to check admin status" },
      { status: 500 }
    );
  }
}
