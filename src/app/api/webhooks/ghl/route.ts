import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

function verifyGhlSignature(body: string, signature: string | null): boolean {
  const secret = process.env.GHL_WEBHOOK_SECRET;
  if (!secret || !signature) return false;

  const hmac = crypto.createHmac("sha256", secret);
  hmac.update(body);
  const expected = hmac.digest("hex");
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get("x-ghl-signature");

    if (process.env.GHL_WEBHOOK_SECRET && !verifyGhlSignature(rawBody, signature)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const event = JSON.parse(rawBody);

    console.log("GHL webhook received:", { type: event.type, timestamp: new Date().toISOString() });

    switch (event.type) {
      case "ContactCreate":
        console.log("New GHL contact:", event.contactId);
        break;
      case "ContactUpdate":
        console.log("GHL contact updated:", event.contactId);
        break;
      case "AppointmentCreate":
        console.log("New GHL appointment:", event.appointmentId);
        break;
      case "OpportunityCreate":
        console.log("New GHL opportunity:", event.opportunityId);
        break;
      case "OpportunityStageUpdate":
        console.log("GHL opportunity stage changed:", event.opportunityId);
        break;
      default:
        console.log("Unhandled GHL event type:", event.type);
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("GHL webhook error:", err);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
