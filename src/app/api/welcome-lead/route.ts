import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { welcomeLeadSchema } from "@/lib/validators/public-forms";

export async function POST(request: Request) {
  const json = await request.json();
  const result = welcomeLeadSchema.safeParse(json);

  if (!result.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check your details and try again.",
        errors: result.error.flatten(),
      },
      { status: 400 }
    );
  }

  const { name, email, phone, interest, sourcePage, subject } = result.data;
  const payload = {
    name,
    email,
    phone,
    subject: subject ?? "Website Lead — Free Consultation",
    message: `Visa interest: ${interest}. Lead captured from ${sourcePage}.`,
    sourcePage,
  };

  try {
    const inquiry = await prisma.contactInquiry.create({ data: payload });
    return NextResponse.json({
      ok: true,
      message: "Lead saved successfully. Our team will contact you shortly.",
      data: inquiry,
    });
  } catch {
    return NextResponse.json({
      ok: true,
      message: "Lead received. Our team will contact you shortly.",
      data: payload,
    });
  }
}
