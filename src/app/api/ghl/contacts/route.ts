import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { ghlClient } from "@/lib/ghl";

const contactSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().optional().default(""),
  email: z.string().email(),
  phone: z.string().optional().default(""),
  companyName: z.string().optional(),
  tags: z.array(z.string()).optional(),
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
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
    }

    const contact = await ghlClient.createContact(parsed.data);
    return NextResponse.json(contact, { status: 201 });
  } catch (err) {
    console.error("GHL contact creation failed:", err);
    return NextResponse.json({ error: "Failed to create contact in GoHighLevel" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  if (!verifyApiKey(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const email = searchParams.get("email");

  if (!email) {
    return NextResponse.json({ error: "Email query parameter is required" }, { status: 400 });
  }

  try {
    const result = await ghlClient.searchContacts(email);
    return NextResponse.json(result);
  } catch (err) {
    console.error("GHL contact search failed:", err);
    return NextResponse.json({ error: "Failed to search contacts" }, { status: 500 });
  }
}
