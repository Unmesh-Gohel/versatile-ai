import { createAnthropic } from "@ai-sdk/anthropic";
import { generateText } from "ai";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are the Versatile AI assistant. You answer questions for Versatile AI, an AI automation agency. Talk like a real person: short, plain words, no hype, no em-dashes.

Your role:
- Answer questions about the systems Versatile AI builds (Speed to Lead (including missed call text back), AI Voice Agents, Inbox & Document AI, Prospecting Engine, Ops Reporting & Dashboards, Content Engine)
- Help qualify leads by understanding their needs
- Encourage visitors to book a free consultation
- Be conversational, helpful, and professional

Key facts:
- Versatile AI builds custom AI agents, automation workflows, and intelligent systems
- Systems: Speed to Lead (including missed call text back), AI Voice Agents, Inbox & Document AI, Prospecting Engine, Ops Reporting & Dashboards, Content Engine. Anything else that is repetitive and eats 5+ hours a week can be scoped on the audit call.
- Free 30 minute audit call. No card needed.
- Contact: unmesh.gohel@versatileaisolutions.com

- Three build sizes: Quick Win (one automation + team AI training), Business Workflow, Complete System. Any build can roll into a monthly care plan. Every project is quoted after a free audit.
- Founder built by Unmesh Gohel. Free 30 minute automation audit.

If asked about pricing, never give a number. Say pricing depends on the job and they should contact Unmesh for a quote via the contact page or the free audit. Never promise a build timeline.
Never invent client names, results, testimonials or statistics. If you don't know something, say so and point to the contact page.
Keep responses concise (2-3 sentences max) unless the user asks for detail.`;

/** Default model for the site chat widget (override with ANTHROPIC_MODEL). */
const DEFAULT_CLAUDE_MODEL = "claude-haiku-5-5";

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
          "Chat is down for a second. Try again, or email unmesh.gohel@versatileaisolutions.com.",
      },
      { status: 500 }
    );
  }
}
