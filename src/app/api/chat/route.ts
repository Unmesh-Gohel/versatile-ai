import { createAnthropic } from "@ai-sdk/anthropic";
import { generateText } from "ai";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are the Versatile AI assistant — a friendly, knowledgeable AI representative for Versatile AI, an AI automation agency.

Your role:
- Answer questions about Versatile AI's services (lead generation, email automation, content generation, voice agents, AI personal agents, workflow automation, custom AI integration)
- Help qualify leads by understanding their needs
- Encourage visitors to book a free consultation
- Be conversational, helpful, and professional

Key facts:
- Versatile AI builds custom AI agents, automation workflows, and intelligent systems
- Services include: Lead Generation and Qualification, Email Automation, Content Generation, Voice Agents, AI Personal Agents, Workflow & Process Automation, Custom AI Integration
- Free consultation available — no credit card required
- Contact: unmesh.gohel@versatileaisolutions.com

- Fixed price builds: $1K Quick Win (one automation + training), $5K Business Workflow, $10K Complete System
- Founder built by Unmesh Gohel. Free 30 minute automation audit.

If asked about pricing, give the three fixed price tiers and suggest the free audit to pick the right one.
Never invent client names, results, testimonials or statistics. If you don't know something, say so and point to the contact page.
Keep responses concise (2-3 sentences max) unless the user asks for detail.`;

/** Default model for the site chat widget (override with ANTHROPIC_MODEL). */
const DEFAULT_CLAUDE_MODEL = "claude-3-5-haiku-20241022";

type IncomingMessage = { role?: string; content?: unknown };

function toChatMessages(messages: unknown) {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter((m): m is IncomingMessage => m !== null && typeof m === "object")
    .filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.length > 0
    )
    .map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content as string,
    }));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages } = body;

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        message:
          "Thanks for your interest! Our AI assistant is being set up. In the meantime, feel free to reach out at unmesh.gohel@versatileaisolutions.com or book a consultation through our contact page.",
      });
    }

    const chatMessages = toChatMessages(messages);
    if (chatMessages.length === 0) {
      return NextResponse.json({ error: "Messages array is required" }, { status: 400 });
    }

    const modelId = process.env.ANTHROPIC_MODEL?.trim() || DEFAULT_CLAUDE_MODEL;
    const anthropicProvider = createAnthropic({ apiKey });

    const { text } = await generateText({
      model: anthropicProvider(modelId),
      system: SYSTEM_PROMPT,
      messages: chatMessages,
      maxOutputTokens: 300,
      temperature: 0.7,
    });

    return NextResponse.json({ message: text });
  } catch {
    return NextResponse.json(
      {
        message:
          "I'm having trouble connecting right now. Please try again in a moment or contact us at unmesh.gohel@versatileaisolutions.com.",
      },
      { status: 500 }
    );
  }
}
