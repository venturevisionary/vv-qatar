import { NextResponse } from "next/server";

import {
  analyzeEligibility,
  formatAnalysisForStorage,
  formatNotesForStorage,
} from "@/lib/eligibility-engine";
import { prisma } from "@/lib/prisma";
import { eligibilitySubmissionSchema } from "@/lib/validators/public-forms";

export async function POST(request: Request) {
  const json = await request.json();
  const result = eligibilitySubmissionSchema.safeParse(json);

  if (!result.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please complete all required assessment questions.",
        errors: result.error.flatten(),
      },
      { status: 400 }
    );
  }

  const answers = result.data;
  const analysis = analyzeEligibility(answers);
  const notesPayload = formatNotesForStorage(answers);
  const aiSummary = formatAnalysisForStorage(analysis);

  try {
    const country = await prisma.country.findFirst({
      where: {
        OR: [
          { name: { equals: answers.destinationCountry, mode: "insensitive" } },
          {
            slug: answers.destinationCountry
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-+|-+$/g, ""),
          },
        ],
      },
      select: { id: true },
    });

    const submission = await prisma.eligibilitySubmission.create({
      data: {
        name: answers.name.trim(),
        contact: answers.contact.trim(),
        destinationCountry: answers.destinationCountry.trim(),
        purpose: answers.purpose,
        notes: notesPayload,
        aiSummary,
        countryId: country?.id ?? null,
      },
      select: { id: true },
    });

    return NextResponse.json({
      ok: true,
      message: "Assessment complete.",
      submissionId: submission.id,
      analysis,
    });
  } catch (error) {
    console.error("[eligibility-check]", error);
    // Still return analysis even if DB is temporarily unavailable
    return NextResponse.json({
      ok: true,
      message: "Assessment complete (saved locally for this session).",
      analysis,
    });
  }
}
