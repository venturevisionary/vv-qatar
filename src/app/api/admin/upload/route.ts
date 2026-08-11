import { NextResponse } from "next/server";

import { requireApiAdmin } from "@/lib/admin-api";
import { getImgbbApiKey } from "@/lib/env";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const apiKey = getImgbbApiKey();
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "IMGBB_API_KEY is not configured. Add it to .env from https://api.imgbb.com/ and restart.",
      },
      { status: 503 }
    );
  }

  try {
    const form = await request.formData();
    const file = form.get("image");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Image file required" }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "Image must be under 10MB" }, { status: 400 });
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    const base64 = bytes.toString("base64");

    const body = new URLSearchParams();
    body.set("key", apiKey);
    body.set("image", base64);
    if (file.name) body.set("name", file.name.replace(/\.[^.]+$/, "").slice(0, 80));

    const res = await fetch("https://api.imgbb.com/1/upload", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });

    const json = (await res.json()) as {
      success?: boolean;
      status?: number;
      error?: { message?: string };
      data?: {
        url?: string;
        display_url?: string;
        delete_url?: string;
        thumb?: { url?: string };
      };
    };

    if (!res.ok || !json.success || !json.data) {
      return NextResponse.json(
        { error: json.error?.message || "ImgBB upload failed" },
        { status: 502 }
      );
    }

    const url = json.data.display_url || json.data.url;
    if (!url) {
      return NextResponse.json({ error: "ImgBB returned no URL" }, { status: 502 });
    }

    return NextResponse.json({
      url,
      thumb: json.data.thumb?.url || url,
      deleteUrl: json.data.delete_url || null,
    });
  } catch (err) {
    console.error("[admin/upload]", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
