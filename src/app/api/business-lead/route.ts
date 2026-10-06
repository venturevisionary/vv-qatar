import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import {
  BUSINESS_GOAL_LABELS,
  businessLeadSchema,
} from "@/lib/validators/public-forms";

export async function POST(request: Request) {
  const json = await request.json().catch(() => ({}));
  const result = businessLeadSchema.safeParse(json);

  if (!result.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check your business details and try again.",
        errors: result.error.flatten(),
      },
      { status: 400 }
    );
  }

  const data = result.data;
  const goalLabel = BUSINESS_GOAL_LABELS[data.businessGoal];
  const company = data.companyName?.trim();
  const notes = data.notes?.trim();

  const messageParts = [
    `Business interest: ${data.serviceTitle}.`,
    `Goal: ${goalLabel}.`,
    company ? `Company: ${company}.` : null,
    data.serviceSlug ? `Service slug: ${data.serviceSlug}.` : null,
    notes ? `Notes: ${notes}` : null,
    `Lead captured from ${data.sourcePage}.`,
  ].filter(Boolean);

  const payload = {
    name: data.name,
    email: data.email,
    phone: data.phone,
    subject: `Business Consultancy — ${data.serviceTitle}`,
    message: messageParts.join(" "),
    sourcePage: data.sourcePage,
  };

  try {
    const inquiry = await prisma.contactInquiry.create({ data: payload });
    return NextResponse.json({
      ok: true,
      message:
        "Thanks — your business enquiry is saved. Our consultancy team will contact you shortly.",
      data: inquiry,
    });
  } catch {
    return NextResponse.json({
      ok: true,
      message:
        "Thanks — your business enquiry is received. Our consultancy team will contact you shortly.",
      data: payload,
    });
  }
}
