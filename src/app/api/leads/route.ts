import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { ghlClient, ghlConfigured } from "@/lib/ghl";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { appendContactLeadRow } from "@/lib/googleSheets";

const opt = z.string().max(500).optional();
const leadSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().email("Valid email is required"),
  company: opt,
  phone: opt,
  service: opt,
  message: z.string().trim().max(5000).optional().default(""),
  // Extra qualifying fields from the 2-step form (all optional)
  website: opt,
  teamSize: opt,
  hours: opt,
  bottleneck: opt,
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

    const { hp, website, teamSize, hours, bottleneck, budget, source, offer, ...base } = parsed.data;

    // Bots fill hidden fields. Pretend success, save nothing.
    if (hp) {
      return NextResponse.json({ success: true }, { status: 201 });
    }

    const details = [
      ["Stuck most on", bottleneck],
    ["Website", website],
      ["Team size", teamSize],
      ["Hours lost / week", hours],
      ["Budget", budget],
      ["Source", source],
      ["Offer", offer],
    ]
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");

    // Existing stores (Supabase, Sheets, GHL) keep their columns; extra answers ride along in the message.
    const note = base.message || "(No message left)";
    const lead = { ...base, message: details ? `${note}\n\n---\n${details}` : note };

    // Track whether the lead landed anywhere we can see it later. If every store fails,
    // tell the visitor instead of showing "Got it" and losing the lead.
    let saved = false;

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
      saved = true;
    }

    try {
      if (await appendContactLeadRow(lead)) saved = true;
    } catch (err) {
      console.error("Google Sheets sync failed:", err);
    }

    if (ghlConfigured()) {
      try {
        const [firstName, ...rest] = lead.name.split(/\s+/);
        const tag = (t: string) => t.toLowerCase().replace(/[^a-z0-9:_-]+/g, "-").slice(0, 60);
        const res = await ghlClient.upsertContact({
          firstName,
          lastName: rest.join(" "),
          email: lead.email,
          phone: lead.phone || undefined,
          companyName: lead.company || undefined,
          tags: [
            "website-lead",
            source ? tag(source) : "",
            lead.service ? tag(lead.service) : "",
            bottleneck ? tag(`need:${bottleneck}`) : "",
            hours ? tag(`hours:${hours}`) : "",
            teamSize ? tag(`team:${teamSize}`) : "",
            budget ? tag(`size:${budget}`) : "",
            offer ? tag(`offer:${offer}`) : "",
          ].filter(Boolean),
          source: source ? `website (${source})` : "website",
        });
        const contactId = res.contact?.id;
        if (contactId) saved = true;
        if (contactId) {
          await ghlClient
            .addNote(contactId, `Website lead${lead.service ? ` (${lead.service})` : ""}\n\n${lead.message}`)
            .catch((err) => console.error("GHL note failed:", err));
        }
      } catch (err) {
        console.error("GHL sync failed:", err);
      }
    } else {
      console.warn("GHL not configured: set GHL_API_KEY and GHL_LOCATION_ID to send leads to GoHighLevel.");
    }

    if (!saved && (supabase || ghlConfigured())) {
      console.error("Lead not saved anywhere:", { name: lead.name, email: lead.email, source });
      return NextResponse.json(
        { error: "We could not save your message" },
        { status: 502 }
      );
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
