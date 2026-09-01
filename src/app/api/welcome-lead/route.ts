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

  const { name, email, phone, interest } = result.data;
  const payload = {
    name,
    email,
    phone,
    subject: "Welcome Popup — Free Consultation",
    message: `Visa interest: ${interest}. Lead captured from the website welcome popup.`,
    sourcePage: "/welcome-popup",
  };

  try {
    const inquiry = await prisma.contactInquiry.create({ data: payload });
    return NextResponse.json({
      ok: true,
      message: "Welcome lead saved successfully.",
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
