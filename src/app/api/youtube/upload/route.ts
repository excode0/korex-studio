import { NextResponse } from "next/server";
import { uploadShort, YouTubeError } from "@/lib/youtube";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body request harus JSON valid.", code: "INVALID_INPUT" }, { status: 400 });
  }
  try {
    const result = await uploadShort(body as Parameters<typeof uploadShort>[0]);
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    if (error instanceof YouTubeError) {
      return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
    }
    console.error("YouTube upload failed:", error);
    return NextResponse.json({ error: "Upload YouTube gagal.", code: "UPLOAD_FAILED" }, { status: 500 });
  }
}
