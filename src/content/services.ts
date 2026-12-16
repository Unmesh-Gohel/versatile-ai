import type { MockupKind } from "@/components/mockups/Mockup";

export type Service = {
  id: string;
  name: string;
  headline: string;
  pain: string;
  does: string[];
  mockup: MockupKind;
};

/** Home page carousel. Each slide = one bottleneck we kill, with an example screen. */
export const SERVICES: Service[] = [
  {
    id: "speed-to-lead",
    name: "Speed to Lead",
    headline: "Every lead gets an answer in under a minute.",
    pain: "Leads that wait an hour go cold. Missed calls go to voicemail and never call back.",
    does: ["Replies by text and email in seconds", "Texts back every missed call right away", "Scores the lead and books the call", "Follows up 5 times so you don't have to remember"],
    mockup: "speed",
  },
  {
    id: "voice-agents",
    name: "AI Voice Agents",
    headline: "Your phone answers at 7pm on a Sunday.",
    pain: "In one study, 62% of calls to small businesses went unanswered. Most callers who hit voicemail hang up.",
    does: ["Picks up, asks the right questions", "Books the slot on your calendar", "Logs a summary in your CRM"],
    mockup: "voice",
  },
  {
    id: "inbox",
    name: "Inbox & Document AI",
    headline: "Stop reading paperwork and info@ by hand.",
    pain: "Shared inboxes, contracts, forms and PDFs bury leads, refunds and deadlines.",
    does: ["Pulls names, dates and dollars out of documents", "Tags and summarizes every email", "Drafts the reply, a human hits send"],
    mockup: "inbox",
  },
  {
    id: "prospecting",
    name: "Prospecting Engine",
    headline: "A fresh list of buyers every Monday.",
    pain: "Building lead lists by hand eats a day a week, and most of the list is junk.",
    does: ["Finds companies that fit your buyer", "Filters out the noise and says why", "Writes a personal first email for each one"],
    mockup: "leads",
  },
  {
    id: "ops-reporting",
    name: "Ops Reporting & Dashboards",
    headline: "Know where every project stands by 7am Monday.",
    pain: "Managers lose hours building status reports. The tracker is always out of date.",
    does: ["Red, Yellow, Green for every project", "One dashboard for leads, work and results", "Turns a voice note into a clean daily update", "Works on Google or Microsoft 365"],
    mockup: "status",
  },
  {
    id: "content",
    name: "Content Engine",
    headline: "Record once. Post all week.",
    pain: "A blog post takes over 3 hours to write from scratch. So the posting stops.",
    does: ["One recording in, 5 channels out", "Drafts in your voice", "Nothing posts without your OK"],
    mockup: "content",
  },
];

export const OFFERS = [
  {
    id: "starter",
    name: "Quick Win",
    tagline: "One automation + team AI training",
    for: "You want a fast win and your team needs to learn the tools.",
    includes: [
      "One workflow built on tools you already pay for",
      "Prompt pack and setup for Claude, ChatGPT or Copilot",
      "60 minute hands on team AI training, recorded",
      "Your team can run it on day one",
    ],
    cta: "Start with a quick win",
  },
  {
    id: "workflow",
    name: "Business Workflow",
    tagline: "Kill one bottleneck, end to end",
    for: "One job eats 5+ hours a week and breaks when people get busy.",
    includes: [
      "Full multi step workflow: intake, AI, storage, alerts",
      "Fallbacks so nothing is dropped when AI hiccups",
      "Tested on your real data before go live",
      "Tuning after launch until it runs clean",
      "Optional monthly care plan to keep it running",
    ],
    cta: "Fix my biggest bottleneck",
    featured: true,
  },
  {
    id: "system",
    name: "Complete System",
    tagline: "Lead gen to delivery, connected",
    for: "You're scaling and every department has the same leaks.",
    includes: [
      "Up to 3 connected workflows across sales, ops and content",
      "Dashboards so you see it working",
      "Voice, inbox and CRM wired together",
      "Founder led build with a monthly care plan after launch",
    ],
    cta: "Build the whole system",
  },
] as const;
