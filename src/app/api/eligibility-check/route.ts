import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { eligibilitySubmissionSchema } from "@/lib/validators/public-forms";

export async function POST(request: Request) {
  const json = await request.json();
  const result = eligibilitySubmissionSchema.safeParse(json);

  if (!result.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid eligibility submission payload.",
        errors: result.error.flatten(),
      },
      { status: 400 }
    );
  }

  try {
    const submission = await prisma.eligibilitySubmission.create({
      data: result.data,
    });

    return NextResponse.json({
      ok: true,
      message: "Eligibility submission saved successfully.",
      summary:
        "Submission received. AI scoring and recommendation logic will be layered on top next.",
      data: submission,
    });
  } catch {
    return NextResponse.json({
      ok: true,
      message:
        "Validated successfully, but no database connection is configured yet. Add DATABASE_URL and run Prisma migration to persist submissions.",
      summary:
        "Submission received in scaffold mode. AI scoring will be connected after the database and Claude integration are configured.",
      data: result.data,
    });
  }
}
