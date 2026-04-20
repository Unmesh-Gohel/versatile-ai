import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { ghlClient } from "@/lib/ghl";

const opportunitySchema = z.object({
  pipelineId: z.string().min(1),
  stageId: z.string().min(1),
  contactId: z.string().min(1),
  name: z.string().min(1),
  monetaryValue: z.number().optional(),
  source: z.string().optional(),
});

function verifyApiKey(request: NextRequest): boolean {
  const key = request.headers.get("x-api-key");
  return key === process.env.API_SECRET_KEY;
}

export async function POST(request: NextRequest) {
  if (!verifyApiKey(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = opportunitySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
    }

    const opportunity = await ghlClient.createOpportunity(parsed.data);
    return NextResponse.json(opportunity, { status: 201 });
  } catch (err) {
    console.error("GHL opportunity creation failed:", err);
    return NextResponse.json({ error: "Failed to create opportunity" }, { status: 500 });
  }
}
