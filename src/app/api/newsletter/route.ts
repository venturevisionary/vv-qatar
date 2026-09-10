import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { newsletterSubscribeSchema } from "@/lib/validators/public-forms";

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const result = newsletterSubscribeSchema.safeParse(json);

  if (!result.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please enter a valid email address.",
        errors: result.error.flatten(),
      },
      { status: 400 }
    );
  }

  const email = result.data.email.trim().toLowerCase();

  try {
    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { email },
    });

    if (existing) {
      return NextResponse.json({
        ok: true,
        alreadySubscribed: true,
        message: "You are already subscribed to our newsletter.",
      });
    }

    await prisma.newsletterSubscriber.create({
      data: { email },
    });

    return NextResponse.json({
      ok: true,
      message: "Thanks for subscribing. You will receive visa updates from our team.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Could not save your subscription right now. Please try again shortly.",
      },
      { status: 503 }
    );
  }
}
