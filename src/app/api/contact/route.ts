import { NextResponse } from "next/server";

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

  return NextResponse.json({
    ok: true,
    message:
      "Contact API foundation is ready. Database persistence and notifications will be connected in the backend phase.",
    data: result.data,
  });
}
