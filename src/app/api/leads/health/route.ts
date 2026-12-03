import { NextResponse } from "next/server";
import { ghlClient, ghlConfigured } from "@/lib/ghl";

/**
 * Preview-only check that GoHighLevel keys work. Reads one contact, creates nothing.
 * Returns 404 in production so it is not public on the live site.
 */
export async function GET() {
  if (process.env.VERCEL_ENV === "production") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (!ghlConfigured()) {
    return NextResponse.json({ ghl: "missing", hasKey: Boolean(process.env.GHL_API_KEY), hasLocation: Boolean(process.env.GHL_LOCATION_ID) });
  }
  try {
    await ghlClient.ping();
    return NextResponse.json({ ghl: "ok" });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const status = msg.match(/GHL API error \((\d+)\)/)?.[1] ?? "unknown";
    return NextResponse.json({ ghl: "error", status, detail: msg.slice(0, 300) });
  }
}
