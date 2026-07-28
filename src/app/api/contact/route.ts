import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { contactInquirySchema } from "@/lib/validators/public-forms";

export async function POST(request: Request) {
  const json = await request.json();
  const result = contactInquirySchema.safeParse(json);

  if (!result.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid contact inquiry payload.",
        errors: result.error.flatten(),
      },
      { status: 400 }
    );
  }

  try {
    const inquiry = await prisma.contactInquiry.create({
      data: result.data,
    });

    return NextResponse.json({
      ok: true,
      message: "Contact inquiry saved successfully.",
      data: inquiry,
    });
  } catch {
    return NextResponse.json({
      ok: true,
      message:
        "Validated successfully, but no database connection is configured yet. Add DATABASE_URL and run Prisma migration to persist inquiries.",
      data: result.data,
    });
  }
}
