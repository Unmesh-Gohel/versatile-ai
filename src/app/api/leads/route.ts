import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { ghlClient } from "@/lib/ghl";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { appendContactLeadRow } from "@/lib/googleSheets";

const leadSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  company: z.string().optional(),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(1, "Message is required"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const lead = parsed.data;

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
      }
    }

    try {
      await appendContactLeadRow(lead);
    } catch (err) {
      console.error("Google Sheets sync failed:", err);
    }

    if (process.env.GHL_ACCESS_TOKEN ?? process.env.GHL_API_KEY) {
      try {
        const serviceTags = lead.service ? ["website-lead", lead.service] : ["website-lead"];
        const contact = await ghlClient.createContact({
          firstName: lead.name.split(" ")[0],
          lastName: lead.name.split(" ").slice(1).join(" ") || "",
          email: lead.email,
          phone: lead.phone || "",
          companyName: lead.company || "",
          tags: serviceTags,
          source: "website",
        });

        if (contact?.contact?.id) {
          const noteBody = [
            lead.service ? `Service interest: ${lead.service}` : null,
            `Message: ${lead.message}`,
          ]
            .filter(Boolean)
            .join("\n\n");
          await ghlClient.addNote(contact.contact.id, noteBody);
        }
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
