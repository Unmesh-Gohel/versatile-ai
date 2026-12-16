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
    link: { label: "View the code", href: "https://github.com/Unmesh-Gohel/nyc-precinct-gap-finder" },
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
  {
    slug: "311-service-gap-finder",
    link: { label: "View the code", href: "https://github.com/Unmesh-Gohel/nyc-public-sector-ai/tree/main/projects/311-service-gap-finder" },
    title: "NYC 311 Service Gap Finder",
    industry: "Public Sector",
    status: "Built and tested",
    oneLiner: "Finds which NYC neighborhoods have the most 311 requests still open, and what 311 closing messages really mean.",
    problem:
      "311 says a request is closed, but closed does not mean fixed. Residents can't tell which agency is behind, or if their problem was ever solved.",
    build: [
      "Counts 471,000 requests to HPD, DOT, DEP, Sanitation, Parks and Buildings by neighborhood",
      "Ranks all 59 neighborhoods by share still open",
      "Claude sorts closing messages into 8 plain outcomes, like Fixed or Could not get access",
      "Dashboard with a Responsible AI section and every number traced to its source",
    ],
    stack: ["Python", "NYC Open Data", "Claude"],
    numbers: [
      { label: "Requests analyzed", value: "471K" },
      { label: "Still open", value: "8.4%" },
      { label: "Clearly marked fixed", value: "14%" },
    ],
    mockup: "dashboard",
  },
  {
    slug: "heat-season-tenant-watch",
    link: { label: "View the code", href: "https://github.com/Unmesh-Gohel/nyc-public-sector-ai/tree/main/projects/heat-season-tenant-watch" },
    title: "NYC Heat Season Tenant Watch",
    industry: "Public Sector",
    status: "Built and tested",
    oneLiner: "Finds the buildings where tenants keep calling about no heat, so inspectors can go there first.",
    problem:
      "Every winter, thousands of tenants report no heat. A small set of buildings make a big share of the calls, year after year, but nobody lines up this year against last year.",
    build: [
      "Tracks heat complaints by month since 2023 and by neighborhood this season",
      "Compares the top 30 buildings with the same weeks last year",
      "Gives repeat buildings a higher priority score",
      "Claude writes a 3 line inspector brief per building, every number checked",
    ],
    stack: ["Python", "NYC Open Data", "Claude"],
    numbers: [
      { label: "Heat complaints this season", value: "65K" },
      { label: "Change vs last year", value: "-18%" },
      { label: "Share from top 30 buildings", value: "7.5%" },
    ],
    mockup: "dashboard",
  },
  {
    slug: "permit-wait-tracker",
    link: { label: "View the code", href: "https://github.com/Unmesh-Gohel/nyc-public-sector-ai/tree/main/projects/permit-wait-tracker" },
    title: "NYC Permit Wait Tracker",
    industry: "Public Sector",
    status: "Built and tested",
    oneLiner: "Shows how long new housing waits for a building permit in each NYC neighborhood, and where stuck jobs sit.",
    problem:
      "Every month a housing job waits for a permit adds cost. DOB status codes like Objections or On Hold leave homeowners and small builders guessing what to do next.",
    build: [
      "Follows 4,592 housing jobs filed Jul 2024 to Jun 2025, first filings only",
      "Median days to plan approval and to first permit for all 59 neighborhoods",
      "Compares self-certified plans with full DOB review",
      "Claude explains each job status in plain words with the next step",
    ],
    stack: ["Python", "NYC Open Data", "Claude"],
    numbers: [
      { label: "Housing jobs tracked", value: "4,592" },
      { label: "Slowest neighborhood", value: "381 days" },
      { label: "Self-certified vs full review", value: "64 vs 279 days" },
    ],
    mockup: "dashboard",
  },
  {
    slug: "city-contract-explainer",
    link: { label: "View the code", href: "https://github.com/Unmesh-Gohel/nyc-public-sector-ai/tree/main/projects/city-contract-explainer" },
    title: "NYC City Contract Explainer",
    industry: "Public Sector",
    status: "Built and tested",
    oneLiner: "Turns a year of city contract awards and open bids into plain answers a resident or small business can use.",
    problem:
      "Every city contract is posted in the City Record, but the notices are long and full of buying terms. Most small businesses never read them, so they miss bids.",
    build: [
      "Groups 3,361 award notices by agency, kind of work and how the vendor was picked",
      "Plain English meaning for each buying method",
      "Claude turns each open bid into 4 lines: what, who, how, and what not to miss",
      "Strips staff names, phones and emails before any AI step",
    ],
    stack: ["Python", "NYC Open Data", "Claude"],
    numbers: [
      { label: "Awards analyzed", value: "3,361" },
      { label: "Value awarded", value: "$34.4B" },
      { label: "Dollars openly competed", value: "45%" },
    ],
    mockup: "dashboard",
  },
  {
    slug: "restaurant-inspection-prioritizer",
    link: { label: "View the code", href: "https://github.com/Unmesh-Gohel/nyc-public-sector-ai/tree/main/projects/restaurant-inspection-prioritizer" },
    title: "NYC Restaurant Inspection Prioritizer",
    industry: "Public Sector",
    status: "Built and tested",
    oneLiner: "Shows where restaurant C grades cluster and gives inspectors an open scoring rule to visit the riskiest kitchens first.",
    problem:
      "Inspectors can't be everywhere. A few kitchens fail again and again on the same problems, and owners often don't understand the violation text.",
    build: [
      "Grade mix for every borough and the top 19 cuisine groups",
      "The 10 most cited critical violations of 2026",
      "Open priority score from public fields only, no cuisine or neighborhood inputs",
      "Claude writes fix-it lines in English, Spanish and Chinese for owners",
    ],
    stack: ["Python", "NYC Open Data", "Claude"],
    numbers: [
      { label: "Grades analyzed", value: "14K" },
      { label: "Got a C", value: "2.4%" },
      { label: "Fix-it languages", value: "3" },
    ],
    mockup: "dashboard",
  },
  {
    slug: "consumer-complaint-spike-finder",
    link: { label: "View the code", href: "https://github.com/Unmesh-Gohel/nyc-public-sector-ai/tree/main/projects/consumer-complaint-spike-finder" },
    title: "NYC Consumer Complaint Spike Finder",
    industry: "Public Sector",
    status: "Built and tested",
    oneLiner: "Flags business types whose share of consumer complaints suddenly jumps, and explains why in a short memo.",
    problem:
      "A jump in one kind of complaint is often the first sign of a new scam or a rule people don't understand. By the time someone notices, months have passed.",
    build: [
      "Compares each business type's share of complaints with its last 12 months",
      "Uses shares, not counts, so data entry lag can't fake a spike",
      "Claude writes a weekly 5 line memo for analysts, with no business named",
      "Shows that 39% of complaints die for missing info, and how an AI intake helper fixes that",
    ],
    stack: ["Python", "NYC Open Data", "Claude"],
    numbers: [
      { label: "Complaints analyzed", value: "27K" },
      { label: "Top spike", value: "10x usual share" },
      { label: "Closed for missing info", value: "39%" },
    ],
    mockup: "dashboard",
  },
  {
    slug: "small-business-pulse",
    link: { label: "View the code", href: "https://github.com/Unmesh-Gohel/nyc-public-sector-ai/tree/main/projects/small-business-pulse" },
    title: "NYC Small Business Pulse",
    industry: "Public Sector",
    status: "Built and tested",
    oneLiner: "Tracks new NYC business licenses each month and separates real growth from new rules.",
    problem:
      "New licenses look like a growth signal, but a new license rule can make the count jump with no new businesses at all. Owners also don't know which license they need.",
    build: [
      "New licenses by month, type and borough, this year vs last",
      "Flags license types created or changed by new rules",
      "Like for like growth after taking those out",
      "Claude answers Which license do I need from the official list only, with a confidence level",
    ],
    stack: ["Python", "NYC Open Data", "Claude"],
    numbers: [
      { label: "New licenses, last 12 months", value: "7.1K" },
      { label: "Like for like change", value: "-2.3%" },
      { label: "Lapsed after a year", value: "17%" },
    ],
    mockup: "dashboard",
  },
];
