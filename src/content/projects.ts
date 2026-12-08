/**
 * Portfolio projects. Sources: Notion "Automation Idea" build write-ups, Google Drive
 * build files, local agency systems, and public GitHub repos.
 * Rule: no client claims. Numbers marked as estimates come from the build's own ROI math.
 */
import type { MockupKind } from "@/components/mockups/Mockup";

export const INDUSTRIES = [
  "Real Estate",
  "Construction & Trades",
  "Professional Services",
  "B2B Services",
  "Content & Media",
  "Healthcare",
  "Public Sector",
] as const;
export type Industry = (typeof INDUSTRIES)[number];

export type Project = {
  slug: string;
  title: string;
  industry: Industry;
  status: "Built and tested" | "Running weekly" | "Internal tool";
  oneLiner: string;
  problem: string;
  build: string[];
  stack: string[];
  numbers: { label: string; value: string }[];
  mockup: MockupKind;
  link?: { label: string; href: string };
};

export const PROJECTS: Project[] = [
  {
    slug: "realtor-lead-engine",
    title: "Realtor Lead Engine",
    industry: "Real Estate",
    status: "Running weekly",
    oneLiner: "Finds brokerages with leaky lead flow, scores them, and writes the first email.",
    problem:
      "Prospecting brokerages by hand takes hours a week. Most lists are full of lenders, developers and commercial firms that will never buy.",
    build: [
      "Weekly Clay search for NJ residential brokerages with 2 to 50 staff",
      "Claude filters out commercial, lending and developer noise and logs why",
      "Finds the decision maker, their work email and a recent hook",
      "Scores each lead on the 4 Pillars and picks a build size",
      "Drafts a short, personal first email for each lead",
    ],
    stack: ["Clay", "Claude", "Google Sheets", "Gmail"],
    numbers: [
      { label: "Companies screened per run", value: "44 to 55" },
      { label: "Kept after AI filter", value: "about 1 in 5" },
      { label: "Run time", value: "about 15 min" },
    ],
    mockup: "leads",
  },
  {
    slug: "buyer-lead-scorer",
    title: "Buyer Lead Scorer + Cost Benefit Analyzer",
    industry: "Real Estate",
    status: "Built and tested",
    oneLiner: "Upload a CRM export. See who buys in 30 days, what each lead is worth, and the case for automating follow up.",
    problem:
      "Agents sit on hundreds of buyer leads and treat them all the same. The hot ones go cold while the tire kickers get the calls.",
    build: [
      "Reads CSV or Excel from Follow Up Boss, kvCORE, Lofty, Sierra or HubSpot",
      "Guesses the columns, you fix anything it got wrong",
      "Scores each buyer 0 to 100 and estimates days to buy",
      "Sorts into Hot, Warm and Nurture with the next action",
      "Feeds the dollar case into an NPV, ROI and payback calculator",
    ],
    stack: ["Python", "Azure", "JavaScript"],
    numbers: [
      { label: "Signals in the score", value: "8" },
      { label: "Segments", value: "Hot / Warm / Nurture" },
      { label: "Runs", value: "In the browser" },
    ],
    mockup: "scorer",
  },
  {
    slug: "construction-field-reports",
    title: "Construction Field Reports",
    industry: "Construction & Trades",
    status: "Built and tested",
    oneLiner: "A 2 minute voice note from the foreman becomes a clean daily log, money alerts, and a Friday owner report.",
    problem:
      "Logs get skipped, change orders get buried in texts, and the PM loses Friday afternoon rebuilding the week.",
    build: [
      "Foreman dictates into a phone form",
      "Claude writes the structured log and flags change orders, RFIs, safety and delays",
      "Every flag emails the PM right away",
      "Friday report drafted per job for the PM to review",
      "Bid leveling helper for the office",
    ],
    stack: ["n8n", "Claude", "Google Sheets", "Gmail"],
    numbers: [
      { label: "AI cost per log", value: "about 2 cents" },
      { label: "Hours saved (est.)", value: "17 / week" },
    ],
    mockup: "dailylog",
  },
  {
    slug: "contractor-crm",
    title: "Contractor CRM & Marketplace",
    industry: "Construction & Trades",
    status: "Built and tested",
    oneLiner: "Home improvement CRM and marketplace with an AI assistant, near me search, and contractor payouts.",
    problem:
      "Homeowners can't find the right trade fast, and small contractors run their jobs out of texts and spreadsheets.",
    build: [
      "FastAPI backend with live chat and notifications",
      "PostGIS search for contractors near the job",
      "MCP server so an AI assistant can use safe tools",
      "Web app and mobile app from one codebase",
      "Stripe Connect payouts and Twilio SMS",
    ],
    stack: ["FastAPI", "Next.js", "React Native", "PostGIS", "Stripe", "Twilio"],
    numbers: [
      { label: "Apps", value: "Web + mobile" },
      { label: "AI", value: "MCP tools" },
      { label: "Payments", value: "Stripe Connect" },
    ],
    mockup: "crm",
  },
  {
    slug: "pm-status-engine",
    title: "PM Status Engine (Claude and Copilot)",
    industry: "Professional Services",
    status: "Built and tested",
    oneLiner: "Every Monday at 7am the owner gets one email: every project in Red, Yellow or Green, and what to push on.",
    problem:
      "PMs spend hours building status reports instead of fixing problems. The tracker goes stale. Risks show up on the due date.",
    build: [
      "Reads the tracker sheet or Excel table",
      "Code does the math: days late, blocked, stale, no owner",
      "Claude or Copilot only writes the words",
      "Email, Teams post and a saved Doc every Monday",
      "Facts only report still goes out if the AI is down",
    ],
    stack: ["Claude", "Apps Script", "Power Automate", "Copilot", "Office Scripts"],
    numbers: [
      { label: "AI cost per year", value: "$2 to $10" },
      { label: "Hours saved (est.)", value: "7.5 / week" },
    ],
    mockup: "status",
  },
  {
    slug: "agency-questionnaire",
    title: "AI Readiness Quiz Funnel",
    industry: "Professional Services",
    status: "Internal tool",
    oneLiner: "A 10 question quiz that scores a business and sends it to the right offer with the right follow up.",
    problem:
      "Most discovery calls start from zero. The owner doesn't know what to automate first, and neither do you until minute 20.",
    build: [
      "10 questions, 8 of them scored, max 40 points",
      "Score bands route to the right size of build",
      "Override rules for budget, size and readiness",
      "n8n captures, scores, tags and starts the right email track",
      "UTM links per post feed a daily digest",
    ],
    stack: ["n8n", "Claude", "GoHighLevel"],
    numbers: [
      { label: "Questions", value: "10" },
      { label: "Result paths", value: "3" },
      { label: "Tracked links", value: "12" },
    ],
    mockup: "quiz",
  },
  {
    slug: "inbox-triage",
    title: "Shared Inbox Triage Agent",
    industry: "B2B Services",
    status: "Built and tested",
    oneLiner: "Reads every email to info@ within 5 minutes, tags it, drafts the reply and logs it. Never hits send.",
    problem:
      "Nobody owns the shared inbox. Leads sit over the weekend and the angry customer gets buried.",
    build: [
      "Azure Function checks the inbox every 5 minutes",
      "Foundry agent returns strict JSON: type, urgency, summary, owner",
      "Code rules and a keyword safety net check the AI",
      "Reply draft in Outlook, row in SharePoint, alert card in Teams",
      "27 unit tests and 12 live evals",
    ],
    stack: ["Microsoft Foundry", "Microsoft Graph", "Azure Functions", "Teams", "Python"],
    numbers: [
      { label: "AI cost per email", value: "about $0.004" },
      { label: "Hours saved (est.)", value: "8.75 / week" },
    ],
    mockup: "inbox",
  },
  {
    slug: "lead-qualification-voice",
    title: "Lead Qualification + AI Outbound Calls",
    industry: "B2B Services",
    status: "Built and tested",
    oneLiner: "A form fill gets scored and an AI voice agent calls the lead back while they still care.",
    problem:
      "Calling a lead within 5 minutes beats calling in an hour. Most teams call the next day.",
    build: [
      "Form webhook into n8n",
      "AI scores the lead and picks the next step",
      "Voice agent calls hot leads and books the meeting",
      "Call summary and outcome logged for the team",
    ],
    stack: ["n8n", "Vapi"],
    numbers: [
      { label: "Trigger", value: "Form fill" },
      { label: "Channels", value: "Form, voice, SMS" },
      { label: "Handoff", value: "Booked meeting" },
    ],
    mockup: "voice",
  },
  {
    slug: "local-lead-scraper",
    title: "Local Business Lead Finder",
    industry: "B2B Services",
    status: "Built and tested",
    oneLiner: "Type a keyword and a zip code. Get a list of local businesses with contacts and a personal opener.",
    problem:
      "Buying lead lists is expensive and stale. Building them by hand eats a whole day.",
    build: [
      "Google Places search by keyword and zip, single or batch",
      "Pulls name, phone, email, website and address",
      "Optional AI enrichment and a personal outreach line",
      "Runs as a desktop app, a CLI or an MCP tool",
    ],
    stack: ["Python", "Google Places API", "OpenAI", "MCP"],
    numbers: [
      { label: "Modes", value: "GUI, CLI, MCP" },
      { label: "Input", value: "keyword + zip" },
      { label: "Output", value: "CSV" },
    ],
    mockup: "localleads",
  },
  {
    slug: "content-engine",
    title: "Content Engine",
    industry: "Content & Media",
    status: "Internal tool",
    oneLiner: "One transcript in. LinkedIn post, email, community post and video copy out, ready for review.",
    problem:
      "Writing every post from a blank page burns 3+ hours. So posting stops for weeks.",
    build: [
      "Pull transcripts from recordings and YouTube",
      "One prompt per channel: LinkedIn, email, Skool, WhatsApp, YouTube",
      "Drafts land in one review screen",
      "Approved posts schedule across platforms",
    ],
    stack: ["Claude", "n8n", "Next.js", "SocialBu"],
    numbers: [
      { label: "Channels per recording", value: "5" },
      { label: "Your time", value: "about 20 min / week" },
      { label: "Run cost", value: "under $20 / month" },
    ],
    mockup: "content",
  },
  {
    slug: "creator-research-suite",
    title: "Creator Research Suite",
    industry: "Content & Media",
    status: "Internal tool",
    oneLiner: "Tracks YouTube, Instagram and TikTok competitors and pulls out the hooks and topics that work.",
    problem:
      "Guessing what to post next wastes weeks. The data is public, but nobody has time to watch 200 videos.",
    build: [
      "Tracks competitor channels, trends and transcripts",
      "Scrapes Instagram and TikTok metrics and hooks",
      "AI advisor suggests the next topics and titles",
      "Funnel dashboard from views to community to revenue",
    ],
    stack: ["Python", "Next.js", "Claude", "YouTube Data API"],
    numbers: [
      { label: "Platforms", value: "YouTube, IG, TikTok" },
      { label: "Output", value: "Hooks library" },
      { label: "Dashboards", value: "4" },
    ],
    mockup: "hooks",
  },
  {
    slug: "medical-billing-agents",
    title: "AI Medical Billing System",
    industry: "Healthcare",
    status: "Built and tested",
    oneLiner: "8 AI agents that cover billing end to end, from intake forms to coding, claims and denials.",
    problem:
      "Billing teams retype intake forms, hunt for codes, and chase denied claims by hand. Every mistake delays cash.",
    build: [
      "OCR reads intake forms and insurance cards",
      "Coding agent suggests ICD-10, CPT and HCPCS codes",
      "Claims are checked before submission",
      "Denials are sorted and appeal letters drafted",
      "Patient statements and reminders go out on schedule",
    ],
    stack: ["Python", "FastAPI", "CrewAI", "RAG", "FHIR"],
    numbers: [
      { label: "Agents", value: "8" },
      { label: "Built with", value: "Patient privacy in mind" },
      { label: "Coding", value: "ICD-10, CPT, HCPCS" },
    ],
    mockup: "agents",
  },
  {
    slug: "precinct-gap-finder",
    title: "NYC Precinct Gap Finder",
    industry: "Public Sector",
    status: "Built and tested",
    oneLiner: "Scores all 77 NYPD precincts on 311 service gaps and writes a plain English brief for the worst ones.",
    problem:
      "City data is public but hard to read. Comparing precincts fairly means comparing the same complaint types.",
    build: [
      "Pages through NYC Open Data 311 complaints",
      "Scores time to close, closed without a fix, and volume growth",
      "Compares each precinct to the city for the same complaint type",
      "Ranked dashboard plus Claude written briefs",
    ],
    stack: ["Python", "NYC Open Data", "Claude"],
    numbers: [
      { label: "Precincts scored", value: "77" },
      { label: "Gaps measured", value: "3" },
      { label: "Output", value: "Dashboard + briefs" },
    ],
    mockup: "dashboard",
  },
  {
    slug: "fdny-gap-finder",
    title: "NYC FDNY Gap Finder",
    industry: "Public Sector",
    status: "Built and tested",
    oneLiner: "Ranks all 59 NYC neighborhoods on how fast FDNY arrives and how hard each firehouse works.",
    problem:
      "FDNY publishes every run and every firehouse, but in separate files nobody puts side by side. Response times alone also hide which crews are stretched thin.",
    build: [
      "Asks NYC Open Data for medians by district, one borough at a time",
      "Scores building fire response, medical call response, and runs per firehouse",
      "Maps all 219 firehouses, shaded by their district's score",
      "Ranked dashboard plus Claude written briefs, every number checked",
    ],
    stack: ["Python", "NYC Open Data", "Claude"],
    numbers: [
      { label: "FDNY runs analyzed", value: "485K" },
      { label: "Neighborhoods ranked", value: "59" },
      { label: "Firehouses mapped", value: "219" },
    ],
    mockup: "dashboard",
  },
];
