import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { SITE_CONFIG } from "@/lib/constants";
import { SERVICES } from "@/content/services";

const agentRequestSchema = z.object({
  action: z.enum(["get_services", "get_info", "submit_lead"]),
  payload: z.record(z.string(), z.unknown()).optional(),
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
    const parsed = agentRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten(), hint: 'Valid actions: "get_services", "get_info", "submit_lead"' },
        { status: 400 }
      );
    }

    const { action, payload } = parsed.data;

    switch (action) {
      case "get_services":
        return NextResponse.json({
          services: SERVICES.map((s) => ({ id: s.id, title: s.name, description: s.headline })),
        });

      case "get_info":
        return NextResponse.json({
          company: SITE_CONFIG.name,
          tagline: SITE_CONFIG.tagline,
          description: SITE_CONFIG.description,
          contact: { email: SITE_CONFIG.email, phone: SITE_CONFIG.phone, website: SITE_CONFIG.url },
        });

      case "submit_lead": {
        const leadRes = await fetch(new URL("/api/leads", request.url), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const leadData = await leadRes.json();
        return NextResponse.json(leadData, { status: leadRes.status });
      }

      default:
        return NextResponse.json({ error: "Unknown action" }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    name: "Versatile AI Agent API",
    version: "1.0.0",
    description: "API for external AI agents to interact with Versatile AI services",
    actions: [
      { name: "get_services", description: "Retrieve the full services catalog", method: "POST", payload: null },
      { name: "get_info", description: "Get company information and contact details", method: "POST", payload: null },
      {
        name: "submit_lead",
        description: "Submit a new lead / contact request",
        method: "POST",
        payload: { name: "string (required)", email: "string (required)", company: "string (optional)", phone: "string (optional)", service: "string (optional)", message: "string (required)" },
      },
    ],
    auth: "Include x-api-key header with your API key",
  });
}
