import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { ghlClient } from "@/lib/ghl";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { appendContactLeadRow } from "@/lib/googleSheets";

const opt = z.string().max(500).optional();
const leadSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().email("Valid email is required"),
  company: opt,
  phone: opt,
  service: opt,
  message: z.string().trim().min(1, "Message is required").max(5000),
  // Extra qualifying fields from the 2-step form (all optional)
  website: opt,
  teamSize: opt,
  hours: opt,
  budget: opt,
  source: opt,
  offer: opt,
  hp: z.string().optional(), // honeypot
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { hp, website, teamSize, hours, budget, source, offer, ...base } = parsed.data;

    // Bots fill hidden fields. Pretend success, save nothing.
    if (hp) {
      return NextResponse.json({ success: true }, { status: 201 });
    }

    const details = [
      ["Website", website],
      ["Team size", teamSize],
      ["Hours lost / week", hours],
      ["Budget", budget],
      ["Found us via", source],
      ["Offer", offer],
    ]
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");

    // Existing stores (Supabase, Sheets, GHL) keep their columns; extra answers ride along in the message.
    const lead = { ...base, message: details ? `${base.message}\n\n---\n${details}` : base.message };

    const supabase = getSupabaseAdmin();
    if (supabase) {
      const { error } = await supabase.from("contact_leads").insert({
        name: lead.name,
        email: lead.email,
        company: lead.company ?? null,
        phone: lead.phone ?? null,
        service: lead.service ?? null,
        message: lead.message,
      });

      if (error) {
        console.error("Supabase insert failed:", error);
        return NextResponse.json(
          { error: "Could not save your message. Please try again later." },
          { status: 500 }
        );
      }
    }

    try {
      await appendContactLeadRow(lead);
    } catch (err) {
      console.error("Google Sheets sync failed:", err);
    }

    if (process.env.GHL_API_KEY) {
      try {
        await ghlClient.createContact({
          firstName: lead.name.split(" ")[0],
          lastName: lead.name.split(" ").slice(1).join(" ") || "",
          email: lead.email,
          phone: lead.phone || "",
          companyName: lead.company || "",
          tags: ["website-lead", lead.service || "general", budget ? `budget:${budget}` : "", offer ? `offer:${offer}` : ""].filter(Boolean),
          source: "website",
          customFields: [
            { key: "service_interest", value: lead.service || "Not specified" },
            { key: "message", value: lead.message },
          ],
        });
      } catch (err) {
        console.error("GHL sync failed:", err);
      }
    }

    console.log("New lead received:", {
      name: lead.name,
      email: lead.email,
      service: lead.service,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ success: true, message: "Lead captured successfully" }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed. Use POST to submit leads." }, { status: 405 });
}
