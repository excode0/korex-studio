import { NextResponse } from "next/server";
import { hasYouTubeAuth } from "@/lib/youtube";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ ready: hasYouTubeAuth() });
}
