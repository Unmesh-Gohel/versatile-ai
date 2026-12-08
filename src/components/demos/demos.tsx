/**
 * Interactive demos, one per system. Each one is a simulation: it runs the same steps the
 * real build runs, using simple rules and sample data in the browser. No real API calls.
 * All names and companies are made up.
 */
import type { ReactNode } from "react";
import { Pill, type DemoDef, type Step, type Values } from "./DemoPlayer";

/* ---------- helpers ---------- */

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
function rng(seed: string) {
  let x = hash(seed) || 1;
  return () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return ((x >>> 0) % 10000) / 10000;
  };
}
const first = (name: string) => (name.trim().split(/\s+/)[0] || "there").replace(/^\w/, (c) => c.toUpperCase());
const has = (text: string, re: RegExp) => re.test(text.toLowerCase());

function Box({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-primary-light">{title}</div>
      <div className="mt-2 text-sm text-foreground">{children}</div>
    </div>
  );
}
function Quote({ children }: { children: ReactNode }) {
  return <div className="mt-1 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground whitespace-pre-line">{children}</div>;
}
function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="text-muted">
            {head.map((h) => (
              <th key={h} className="py-1 pr-3 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-border">
              {r.map((c, j) => (
                <td key={j} className="py-1.5 pr-3 align-top">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- 1. Speed to lead ---------- */

const speed: DemoDef = {
  id: "speed-to-lead",
  title: "Speed to Lead",
  stack: "n8n + Claude + Twilio + Gmail + Calendar",
  intro: "Fill in a fake website form. Watch the system reply, score the lead and book the call before your team would even see it.",
  fields: [
    { key: "name", label: "Lead name", type: "text" },
    { key: "service", label: "What they want", type: "select", options: ["Kitchen remodel", "Roof repair", "Bathroom refresh", "Bookkeeping cleanup", "Website redesign"] },
    { key: "when", label: "When the form comes in", type: "select", options: ["Tuesday 2:15 PM", "Sunday 9:40 PM", "Friday 6:05 PM"] },
    { key: "msg", label: "Their message", type: "textarea" },
  ],
  presets: [
    { label: "Ready buyer", values: { name: "Dana Reyes", service: "Kitchen remodel", when: "Sunday 9:40 PM", msg: "Looking to redo our kitchen this spring. Budget around $40k. Can someone come out in the next 2 weeks?" } },
    { label: "Just browsing", values: { name: "Mike Chen", service: "Roof repair", when: "Tuesday 2:15 PM", msg: "How much does a roof repair usually cost? Just getting ideas for now." } },
  ],
  run: (v) => {
    const m = v.msg ?? "";
    const budget = /\$\s?\d|\d+\s?k\b|budget/i.test(m);
    const soon = has(m, /asap|this week|next \d|weeks?|this month|spring|urgent|soon/);
    const browsing = has(m, /just (looking|getting|browsing)|ideas|usually cost/);
    let score = 50 + (budget ? 20 : 0) + (soon ? 20 : 0) - (browsing ? 25 : 0);
    score = Math.max(10, Math.min(97, score));
    const hot = score >= 70;
    const after = v.when !== "Tuesday 2:15 PM";
    const fn = first(v.name);
    const steps: Step[] = [
      { t: "0:00", title: "New form lead", tone: "blue", detail: <>{v.name} · {v.service} · {v.when}{after && " (after hours)"}</> },
      { t: "0:04", title: `AI score ${score} / 100`, tone: hot ? "green" : "amber", detail: <>Budget mentioned: {budget ? "yes" : "no"}. Timeline: {soon ? "soon" : "not clear"}. {browsing ? "Sounds like early research." : "Sounds ready to talk."}</> },
      { t: "0:09", title: "Text written (not sent)", tone: "violet", detail: <Quote>{`Hi ${fn}, thanks for reaching out about your ${v.service.toLowerCase()}! ${hot ? "I can get you on the calendar this week. Does Tue 10 AM or Wed 4 PM work?" : "Happy to give you a ballpark. Want me to send a quick price guide?"}`}</Quote> },
      { t: "0:12", title: "Email written (not sent)", tone: "violet", detail: hot ? "Same message plus 3 open slots from your calendar." : "Price guide and 2 past project photos." },
      { t: "0:29", title: hot ? "Lead replied: \"Tue works\"" : "Lead replied: \"Sure, send it\"", tone: "green" },
      hot
        ? { t: "0:31", title: "Call booked (sample)", tone: "green", detail: "Tue 10:00 AM added to the calendar. Lead and owner both get a reminder." }
        : { t: "0:31", title: "Moved to nurture", tone: "amber", detail: "Guide sent. Check in on day 3, 7 and 14. Stops the second they reply." },
      { t: "0:32", title: "Logged to CRM", tone: "slate", detail: "Contact, score, messages and next step saved." },
    ];
    return {
      steps,
      result: (
        <Box title="Result">
          {fn} got an answer in <b>29 seconds</b>
          {after ? <> on a {v.when.split(" ")[0]} night. Without this, the first reply would come the next business morning.</> : <>. No one on your team had to stop what they were doing.</>}
        </Box>
      ),
    };
  },
};

/* ---------- 2. Voice agent ---------- */

const voice: DemoDef = {
  id: "lead-qualification-voice",
  title: "AI Voice Agent",
  stack: "n8n + Vapi + Claude",
  intro: "A lead fills out a form. Pick who they are and hear how the AI caller handles it.",
  fields: [
    { key: "name", label: "Lead name", type: "text" },
    { key: "company", label: "Company", type: "text" },
    { key: "size", label: "Team size", type: "select", options: ["1 to 4", "5 to 20", "21 to 50"] },
    { key: "timeline", label: "When do they want help?", type: "select", options: ["This month", "This quarter", "Just looking"] },
    { key: "need", label: "What they need", type: "text" },
  ],
  presets: [
    { label: "Hot lead", values: { name: "Priya Shah", company: "Northline Accounting", size: "5 to 20", timeline: "This month", need: "Client onboarding takes us 3 hours per client" } },
    { label: "Not ready", values: { name: "Tom Ellis", company: "Ellis Design", size: "1 to 4", timeline: "Just looking", need: "Curious what AI can do" } },
  ],
  run: (v) => {
    const score = (v.size === "1 to 4" ? 10 : v.size === "5 to 20" ? 30 : 35) + (v.timeline === "This month" ? 45 : v.timeline === "This quarter" ? 30 : 5) + 10;
    const hot = score >= 60;
    const fn = first(v.name);
    const steps: Step[] = [
      { t: "0:00", title: "Form received", tone: "blue", detail: <>{v.name}, {v.company} · {v.size} people · {v.timeline}</> },
      { t: "0:03", title: `Lead score ${score}`, tone: hot ? "green" : "amber", detail: hot ? "Hot. Call now." : "Warm at best. Send a helpful email, no call." },
    ];
    if (hot) {
      steps.push(
        { t: "1:05", title: "AI call (sample)", tone: "violet", detail: <Quote>{`AI: Hi ${fn}, this is Ava from Versatile AI. You asked about "${v.need.toLowerCase()}" a minute ago. Got 2 minutes?`}</Quote> },
        { t: "1:14", title: "Lead", tone: "slate", detail: <Quote>{`${fn}: Oh wow, that was fast. Yes, go ahead.`}</Quote> },
        { t: "1:20", title: "AI qualifies", tone: "violet", detail: <Quote>{`AI: How many hours a week does that eat across the team? And who besides you signs off on a project like this?`}</Quote> },
        { t: "1:41", title: "Lead", tone: "slate", detail: <Quote>{`${fn}: Probably 10 hours a week. It's just me who decides.`}</Quote> },
        { t: "1:50", title: "AI books", tone: "violet", detail: <Quote>{`AI: Perfect. Unmesh has Thursday at 11 or Friday at 2 open. Which is better?`}</Quote> },
        { t: "1:58", title: "Meeting booked (sample)", tone: "green", detail: "Thursday 11:00 AM. Invite sent to both sides." },
        { t: "2:01", title: "Call summary logged", tone: "slate", detail: `10 hrs/week lost. Sole decision maker. Pain: ${v.need}.` }
      );
    } else {
      steps.push(
        { t: "0:05", title: "Email written (not sent)", tone: "violet", detail: <Quote>{`Hi ${fn}, here are 3 simple automations small teams start with. Reply anytime if one fits.`}</Quote> },
        { t: "0:06", title: "Nurture started", tone: "amber", detail: "Day 7 and day 21 check ins. A call is triggered only if they click or reply." }
      );
    }
    return {
      steps,
      result: (
        <Box title="Result">
          {hot ? <>{fn} was on the phone <b>65 seconds</b> after hitting submit, and the meeting is booked. Nobody on your team dialed.</> : <>No sales time wasted on a lead that isn&apos;t ready. They still get help, and they come back when they are.</>}
        </Box>
      ),
    };
  },
};

/* ---------- 3. Realtor lead engine ---------- */

const BROKER_A = ["Harbor", "Oak Street", "Northside", "Pine & Co", "Riverbend", "Maple Lane", "Summit", "Bayview", "Cedar Point", "Liberty"];
const BROKER_B = ["Realty", "Home Team", "Properties", "Real Estate Group", "Homes"];
const ROLES = ["Owner", "Broker of Record", "Founder", "Managing Broker"];

const realtor: DemoDef = {
  id: "realtor-lead-engine",
  title: "Realtor Lead Engine",
  stack: "Clay + Claude + Google Sheets + Gmail",
  intro: "Pick a county and a company size. Watch it search, throw out the junk, score what's left and write the first email.",
  fields: [
    { key: "area", label: "Area", type: "select", options: ["Middlesex County, NJ", "Monmouth County, NJ", "Bergen County, NJ", "Morris County, NJ"] },
    { key: "size", label: "Brokerage size", type: "select", options: ["2 to 10 agents", "11 to 25 agents", "26 to 50 agents"] },
  ],
  presets: [{ label: "Default", values: { area: "Middlesex County, NJ", size: "11 to 25 agents" } }],
  run: (v) => {
    const r = rng(v.area + v.size);
    const total = 44 + Math.floor(r() * 12);
    const comm = 6 + Math.floor(r() * 6);
    const lend = 4 + Math.floor(r() * 5);
    const dev = 3 + Math.floor(r() * 4);
    const kept = total - comm - lend - dev - Math.floor(r() * 8) - 12;
    const leads = Array.from({ length: 5 }, () => {
      const name = `${BROKER_A[Math.floor(r() * BROKER_A.length)]} ${BROKER_B[Math.floor(r() * BROKER_B.length)]}`;
      const score = 7 + Math.floor(r() * 6);
      return { name, role: ROLES[Math.floor(r() * ROLES.length)], score };
    }).sort((a, b) => b.score - a.score);
    const top = leads[0];
    const town = v.area.split(" ")[0];
    return {
      steps: [
        { t: "0:00", title: "Weekly run started", tone: "blue", detail: `${v.area} · residential · ${v.size}` },
        { t: "2:10", title: `${total} companies found`, tone: "blue", detail: "Pulled from Clay with website, size and LinkedIn." },
        { t: "4:30", title: "AI filter", tone: "amber", detail: `Removed ${comm} commercial, ${lend} lenders, ${dev} developers. Each removal logged with a reason.` },
        { t: "7:45", title: "Decision makers found", tone: "violet", detail: "Owner or broker of record, work email checked, one recent hook each." },
        { t: "10:20", title: "Scored on the 4 Pillars", tone: "green", detail: `${Math.max(kept, 8)} kept. Top score ${top.score} / 12.` },
        { t: "13:05", title: "First emails drafted", tone: "violet", detail: "One short, personal email per lead. Saved as drafts, never sent." },
        { t: "14:40", title: "Sheet updated", tone: "slate", detail: "Rows added with status PURSUE, LATER or PASS." },
      ],
      result: (
        <div className="space-y-4">
          <Table
            head={["Company", "Contact", "Score", "Verdict"]}
            rows={leads.map((l) => [l.name, l.role, `${l.score}/12`, <Pill key={l.name} tone={l.score >= 10 ? "green" : l.score >= 8 ? "amber" : "red"}>{l.score >= 10 ? "PURSUE" : l.score >= 8 ? "LATER" : "PASS"}</Pill>])}
          />
          <Box title={`Draft email to ${top.name}`}>
            <Quote>{`Subject: leads after 6 PM in ${town}\n\nHi there, I noticed ${top.name} posts listings fast but the contact form has no instant reply. Most buyers message after work. We build a system that answers in under a minute and books the showing. Worth a 15 minute look?`}</Quote>
          </Box>
        </div>
      ),
    };
  },
};

/* ---------- 4. Buyer lead scorer ---------- */

const scorer: DemoDef = {
  id: "buyer-lead-scorer",
  title: "Buyer Lead Scorer",
  stack: "Python + JavaScript, runs in the browser",
  intro: "Describe one buyer from your CRM. See their score, how soon they'll buy, and what your whole list is worth.",
  fields: [
    { key: "approved", label: "Pre-approved?", type: "select", options: ["Yes", "No", "Unknown"] },
    { key: "last", label: "Last activity", type: "select", options: ["Today", "This week", "2 to 4 weeks ago", "2+ months ago"] },
    { key: "views", label: "Listings viewed this month", type: "select", options: ["20+", "5 to 19", "1 to 4", "0"] },
    { key: "price", label: "Average home price", type: "select", options: ["$350,000", "$550,000", "$800,000"] },
    { key: "count", label: "Leads in your CRM", type: "select", options: ["150", "400", "900"] },
  ],
  presets: [{ label: "Default", values: { approved: "Yes", last: "This week", views: "5 to 19", price: "$550,000", count: "400" } }],
  run: (v) => {
    const s =
      (v.approved === "Yes" ? 30 : v.approved === "Unknown" ? 10 : 0) +
      ({ Today: 30, "This week": 22, "2 to 4 weeks ago": 10, "2+ months ago": 0 } as Record<string, number>)[v.last] +
      ({ "20+": 30, "5 to 19": 20, "1 to 4": 8, "0": 0 } as Record<string, number>)[v.views] + 8;
    const score = Math.min(99, s);
    const seg = score >= 70 ? "Hot" : score >= 40 ? "Warm" : "Nurture";
    const days = score >= 70 ? "about 30 days" : score >= 40 ? "60 to 90 days" : "6+ months";
    const price = Number(v.price.replace(/\D/g, ""));
    const count = Number(v.count);
    const hotCount = Math.round(count * 0.08);
    const atRisk = Math.round(hotCount * price * 0.025 * 0.25);
    return {
      steps: [
        { t: "0:00", title: "CSV loaded", tone: "blue", detail: `${count} rows. Columns matched: name, email, last activity, pre-approval, views.` },
        { t: "0:01", title: "8 signals read", tone: "violet", detail: `Pre-approved: ${v.approved}. Last active: ${v.last}. Viewed: ${v.views} listings.` },
        { t: "0:02", title: `Score ${score} / 100`, tone: seg === "Hot" ? "green" : seg === "Warm" ? "amber" : "slate", detail: `${seg}. Likely to buy in ${days}.` },
        { t: "0:03", title: "Next action set", tone: "violet", detail: seg === "Hot" ? "Call today. Send 3 matching listings." : seg === "Warm" ? "Text a market update this week." : "Monthly email only." },
        { t: "0:04", title: "Whole list scored", tone: "green", detail: `${hotCount} Hot, ${Math.round(count * 0.22)} Warm, ${count - hotCount - Math.round(count * 0.22)} Nurture.` },
      ],
      result: (
        <Box title="The money case">
          About <b>${atRisk.toLocaleString()}</b> in commission sits with Hot leads that go cold if follow up is slow (2.5% commission, 1 in 4 lost). That&apos;s the number the payback calculator uses.
        </Box>
      ),
    };
  },
};

/* ---------- 5. Construction field reports ---------- */

const field: DemoDef = {
  id: "construction-field-reports",
  title: "Construction Field Reports",
  stack: "n8n + Claude + Google Sheets + Gmail",
  intro: "Type what a foreman would say into their phone at the end of the day. Watch it turn into a clean log with money alerts.",
  fields: [
    { key: "job", label: "Job", type: "select", options: ["Job 14 · Kitchen addition", "Job 22 · Office fit out", "Job 31 · Deck and patio"] },
    { key: "note", label: "Foreman's voice note", type: "textarea" },
  ],
  presets: [
    { label: "Change order day", values: { job: "Job 14 · Kitchen addition", note: "Four framers, eight hours. Owner asked us to move the kitchen wall two feet. Still waiting on the electrical inspector." } },
    { label: "Safety issue", values: { job: "Job 31 · Deck and patio", note: "Three guys, six hours. Footings poured. One ladder had a cracked rail, pulled it. Need an answer on the railing height from the architect." } },
    { label: "Quiet day", values: { job: "Job 22 · Office fit out", note: "Two electricians, eight hours. Pulled wire on floor 2. All good." } },
  ],
  run: (v) => {
    const n = v.note ?? "";
    const flags: { label: string; tone: "red" | "amber" | "violet"; why: string }[] = [];
    if (has(n, /owner (asked|wants|said)|change|move the|add a|extra/)) flags.push({ label: "Possible change order", tone: "red", why: "Owner asked for work not in the plan. Write the change order before the work starts." });
    if (has(n, /waiting|inspector|delay|late|didn'?t show|no show/)) flags.push({ label: "Delay", tone: "amber", why: "Something outside the crew is holding up the job." });
    if (has(n, /ladder|injur|hurt|safety|fall|cracked|unsafe/)) flags.push({ label: "Safety", tone: "red", why: "Safety item logged with time and fix." });
    if (has(n, /need an answer|rfi|question|unclear|architect|engineer/)) flags.push({ label: "RFI", tone: "violet", why: "Open question for the designer. Tracked until answered." });
    const crew = n.match(/(\w+)\s+(framers|guys|electricians|plumbers|laborers|carpenters)/i);
    const hrs = n.match(/(\w+)\s+hours/i);
    const steps: Step[] = [
      { t: "5:02 PM", title: "Voice note received", tone: "blue", detail: `${v.job} · ${n.split(/\s+/).filter(Boolean).length} words` },
      { t: "5:02 PM", title: "Code checks the input", tone: "slate", detail: "Job number valid, note not empty. Bad input never costs a token." },
      { t: "5:03 PM", title: "Daily log written", tone: "green", detail: `Crew: ${crew ? `${crew[1]} ${crew[2]}` : "not said"}. Hours: ${hrs ? hrs[1] : "not said"}. Raw note kept word for word.` },
    ];
    flags.forEach((f) => steps.push({ t: "5:03 PM", title: `Flag: ${f.label}`, tone: f.tone, detail: f.why }));
    if (flags.length) steps.push({ t: "5:03 PM", title: "PM email written (not sent)", tone: "violet", detail: `${flags.length} alert${flags.length > 1 ? "s" : ""} sent to the project manager right away.` });
    else steps.push({ t: "5:03 PM", title: "No alerts", tone: "green", detail: "Nothing for the PM to chase. Log saved quietly." });
    steps.push({ t: "5:03 PM", title: "Saved to the job sheet", tone: "slate", detail: "Row added. Friday report will pull from it." });
    return {
      steps,
      result: (
        <Box title={`${v.job.split(" · ")[0]} · Daily log`}>
          <div className="flex flex-wrap gap-1.5">
            {flags.length ? flags.map((f) => <Pill key={f.label} tone={f.tone}>{f.label}</Pill>) : <Pill tone="green">No issues</Pill>}
          </div>
          <p className="mt-2 text-muted-light">AI cost for this log: about 2 cents. Time the foreman spent: the length of a voice note.</p>
        </Box>
      ),
    };
  },
};

/* ---------- 6. Contractor CRM ---------- */

const crm: DemoDef = {
  id: "contractor-crm",
  title: "Contractor CRM & Marketplace",
  stack: "FastAPI + Next.js + PostGIS + Stripe + Twilio",
  intro: "Post a job as a homeowner. Watch it find nearby pros, get a quote, and handle the payment and texts.",
  fields: [
    { key: "job", label: "Job", type: "select", options: ["Bathroom tile", "Roof leak", "Fence repair", "Deck repair"] },
    { key: "zip", label: "Zip code", type: "text" },
    { key: "budget", label: "Budget", type: "select", options: ["$500 to $1,500", "$1,500 to $5,000", "$5,000+"] },
  ],
  presets: [{ label: "Default", values: { job: "Bathroom tile", zip: "08830", budget: "$1,500 to $5,000" } }],
  run: (v) => {
    const r = rng(v.job + v.zip);
    const pros = ["Garden State Tile", "Iselin Pro Builders", "Raritan Home Fix", "Bright Line Contracting"].map((n) => ({ n, mi: (1 + r() * 9).toFixed(1), rating: (4.3 + r() * 0.7).toFixed(1) })).sort((a, b) => Number(a.mi) - Number(b.mi));
    const pick = pros[0];
    const quote = v.budget === "$500 to $1,500" ? 1180 : v.budget === "$1,500 to $5,000" ? 3400 : 7200;
    return {
      steps: [
        { t: "Mon 9:00", title: "Job post (sample)", tone: "blue", detail: `${v.job} · ${v.zip} · ${v.budget}` },
        { t: "Mon 9:00", title: "Near me search", tone: "violet", detail: `${pros.length} pros within 10 miles. Closest ${pick.mi} mi.` },
        { t: "Mon 9:01", title: "AI assistant suggests", tone: "violet", detail: `${pick.n}: closest, ${pick.rating} stars, does ${v.job.toLowerCase()}. Uses safe tools only, can't move money.` },
        { t: "Mon 11:40", title: "Quote received", tone: "green", detail: `$${quote.toLocaleString()} · start Thursday` },
        { t: "Mon 12:05", title: "Homeowner accepts", tone: "green" },
        { t: "Mon 12:05", title: "Deposit held", tone: "amber", detail: "Stripe holds the money until the job is marked done." },
        { t: "Thu 7:30", title: "Text written (not sent)", tone: "violet", detail: <Quote>{`${pick.n} is on the way. Arriving 8:00 to 8:30 AM.`}</Quote> },
        { t: "Fri 4:10", title: "Job done, payout (sample)", tone: "green", detail: "Photos uploaded. Contractor paid. Review request sent." },
      ],
      result: <Box title="Result">Homeowner found a pro in one click. The contractor got paid without chasing a check. Every message lives on the job card.</Box>,
    };
  },
};

/* ---------- 7. PM status engine ---------- */

const STATUS_OPTS = ["On track", "Due in 3 days, 60% done", "5 days late", "Blocked, no owner", "No update in 2 weeks"];
const status: DemoDef = {
  id: "pm-status-engine",
  title: "PM Status Engine",
  stack: "Apps Script or Power Automate + Claude or Copilot",
  intro: "Set what's going on with 4 projects in the tracker. See the Monday 7 AM email the owner gets.",
  fields: [
    { key: "a", label: "Website relaunch", type: "select", options: STATUS_OPTS },
    { key: "b", label: "Client onboarding v2", type: "select", options: STATUS_OPTS },
    { key: "c", label: "Q1 reporting", type: "select", options: STATUS_OPTS },
    { key: "d", label: "New hire training", type: "select", options: STATUS_OPTS },
  ],
  presets: [
    { label: "Rough week", values: { a: "No update in 2 weeks", b: "Blocked, no owner", c: "On track", d: "Due in 3 days, 60% done" } },
    { label: "Good week", values: { a: "On track", b: "On track", c: "On track", d: "Due in 3 days, 60% done" } },
  ],
  run: (v) => {
    const names: Record<string, string> = { a: "Website relaunch", b: "Client onboarding v2", c: "Q1 reporting", d: "New hire training" };
    const rag = (s: string) => (s === "On track" ? "green" : s.startsWith("Due") ? "amber" : "red") as "green" | "amber" | "red";
    const items = (["a", "b", "c", "d"] as const).map((k) => ({ name: names[k], s: v[k], c: rag(v[k]) }));
    const reds = items.filter((i) => i.c === "red");
    const ambers = items.filter((i) => i.c === "amber");
    const push = reds[0] ?? ambers[0];
    return {
      steps: [
        { t: "6:58 AM", title: "Tracker read", tone: "blue", detail: "4 projects, 37 tasks." },
        { t: "6:58 AM", title: "Code does the math", tone: "slate", detail: "Days late, blocked, stale, no owner. The AI never guesses numbers." },
        ...items.map((i) => ({ t: "6:59 AM", title: `${i.c === "green" ? "Green" : i.c === "amber" ? "Yellow" : "Red"}: ${i.name}`, tone: i.c, detail: i.s })),
        { t: "6:59 AM", title: "AI writes the words", tone: "violet", detail: "Plain summary plus one thing to push on per project." },
        { t: "7:00 AM", title: "Ready to send", tone: "green", detail: "In real life: email to the owner, post in Teams, copy saved to Docs. Here it stays on screen." },
      ] as Step[],
      result: (
        <Box title="Monday status · to: owner">
          <p>
            {reds.length} red, {ambers.length} yellow, {items.length - reds.length - ambers.length} green.
          </p>
          {push ? (
            <p className="mt-2">
              <b>Push on this week:</b> {push.name}. {push.s.startsWith("Blocked") ? "Nobody owns it. Pick an owner today." : push.s.startsWith("No update") ? "Ask for a 5 minute update before Tuesday." : push.s.startsWith("5 days") ? "Agree on a new date or cut scope." : "40% left in 3 days. Check if it needs help."}
            </p>
          ) : (
            <p className="mt-2">Nothing needs you this week. Enjoy it.</p>
          )}
          <p className="mt-2 text-xs text-muted">If the AI is down, a facts only version still goes out.</p>
        </Box>
      ),
    };
  },
};

/* ---------- 8. Quiz funnel ---------- */

const quiz: DemoDef = {
  id: "agency-questionnaire",
  title: "AI Readiness Quiz",
  stack: "n8n + Claude + GoHighLevel",
  intro: "Answer like a business owner would. See the score, the offer it routes to, and the follow up it starts.",
  fields: [
    { key: "hours", label: "Hours a week lost to repeat work", type: "select", options: ["Under 5", "5 to 10", "10 to 20", "20+"] },
    { key: "team", label: "Team size", type: "select", options: ["Just me", "2 to 4", "5 to 20", "21 to 50"] },
    { key: "budget", label: "Budget for a fix", type: "select", options: ["Under $2K", "$2K to $7K", "$7K+"] },
    { key: "tools", label: "Tools you use today", type: "select", options: ["Mostly email and paper", "Google or Microsoft 365", "A CRM plus 365"] },
  ],
  presets: [{ label: "Default", values: { hours: "10 to 20", team: "5 to 20", budget: "$2K to $7K", tools: "Google or Microsoft 365" } }],
  run: (v) => {
    const pts =
      ({ "Under 5": 2, "5 to 10": 6, "10 to 20": 10, "20+": 12 } as Record<string, number>)[v.hours] +
      ({ "Just me": 2, "2 to 4": 5, "5 to 20": 9, "21 to 50": 10 } as Record<string, number>)[v.team] +
      ({ "Under $2K": 2, "$2K to $7K": 7, "$7K+": 10 } as Record<string, number>)[v.budget] +
      ({ "Mostly email and paper": 2, "Google or Microsoft 365": 6, "A CRM plus 365": 8 } as Record<string, number>)[v.tools];
    let path = pts >= 30 ? "Complete System" : pts >= 18 ? "Business Workflow" : "Quick Win";
    let override = "";
    if (v.budget === "Under $2K" && path !== "Quick Win") {
      path = "Quick Win";
      override = "Budget rule moved it down to a Quick Win.";
    }
    if (v.hours === "Under 5") override = "Under 5 hours a week. Honest answer: maybe don't automate yet.";
    return {
      steps: [
        { t: "0:00", title: "Quiz submitted", tone: "blue", detail: `${v.hours} hrs · ${v.team} · ${v.budget} · ${v.tools}` },
        { t: "0:01", title: `Score ${pts} / 40`, tone: pts >= 18 ? "green" : "amber" },
        { t: "0:01", title: "Override rules checked", tone: "slate", detail: override || "No overrides needed." },
        { t: "0:02", title: `Routed: ${path}`, tone: "violet" },
        { t: "0:02", title: "Tagged in CRM", tone: "slate", detail: `quiz-${pts >= 30 ? "high" : pts >= 18 ? "mid" : "low"}, source: LinkedIn post link` },
        { t: "0:03", title: "Email track picked", tone: "green", detail: "Result email now. Matching case study on day 2. Call invite on day 4." },
      ],
      result: (
        <Box title="What the owner sees">
          You scored {pts} out of 40. Best next step: <b>{path}</b>. {override}
        </Box>
      ),
    };
  },
};

/* ---------- 9. Inbox triage ---------- */

const inbox: DemoDef = {
  id: "inbox-triage",
  title: "Shared Inbox Triage",
  stack: "Microsoft Foundry + Graph + Azure Functions + Teams",
  intro: "Pick an email that lands in info@ or write your own. See how it gets tagged, routed and drafted. It never hits send.",
  fields: [
    { key: "from", label: "From", type: "text" },
    { key: "subject", label: "Subject", type: "text" },
    { key: "body", label: "Email", type: "textarea" },
  ],
  presets: [
    { label: "New lead", values: { from: "Bright Dental", subject: "Quote for 3 offices", body: "Hi, we have 3 dental offices and want pricing on your service. Can we talk this week?" } },
    { label: "Angry customer", values: { from: "J. Moore", subject: "Second time asking", body: "This is the second time I'm asking for a refund. Nobody has replied. I want to cancel." } },
    { label: "Invoice", values: { from: "Vendor Co", subject: "Invoice #4471", body: "Please find attached invoice #4471 for November, due in 30 days." } },
    { label: "Spam", values: { from: "SEO Pros", subject: "Rank #1 on Google!!", body: "We guarantee page 1 rankings in 7 days. Unsubscribe anytime." } },
  ],
  run: (v) => {
    const t = `${v.subject} ${v.body}`;
    let type = "General",
      urgency = "normal",
      owner = "Office manager",
      tone: "blue" | "red" | "slate" | "amber" | "green" = "blue";
    if (has(t, /refund|cancel|angry|terrible|second time|unacceptable|complain/)) [type, urgency, owner, tone] = ["Complaint", "high", "Owner", "red"];
    else if (has(t, /guarantee|rank #?1|seo|unsubscribe|crypto|winner/)) [type, urgency, owner, tone] = ["Spam", "none", "Nobody", "slate"];
    else if (has(t, /quote|pricing|price|interested|demo|talk this week|proposal/)) [type, urgency, owner, tone] = ["Lead", "high", "Sales", "green"];
    else if (has(t, /invoice|payment|billing|receipt|due/)) [type, urgency, owner, tone] = ["Billing", "normal", "Bookkeeper", "amber"];
    const json = `{\n  "type": "${type}",\n  "urgency": "${urgency}",\n  "owner": "${owner}",\n  "summary": "${v.subject.replace(/"/g, "'")}"\n}`;
    const draft =
      type === "Complaint"
        ? `Hi ${first(v.from)}, I'm sorry you had to ask twice. That's on us. I'm looking at your refund personally and will reply by end of day.`
        : type === "Lead"
        ? `Hi, thanks for reaching out! Happy to help. Do Tuesday at 10 or Wednesday at 2 work for a 15 minute call?`
        : type === "Billing"
        ? `Thanks, received. We'll process this on our normal schedule.`
        : "";
    const steps: Step[] = [
      { t: "9:02", title: "New email in info@", tone: "blue", detail: `${v.from}: ${v.subject}` },
      { t: "9:05", title: "Picked up", tone: "slate", detail: "Checked every 5 minutes, so nothing waits longer than that." },
      { t: "9:05", title: "Agent output", tone: "violet", detail: <pre className="mt-1 overflow-x-auto rounded-lg bg-surface p-2 font-mono text-[11px] text-foreground">{json}</pre> },
      { t: "9:05", title: "Safety net check", tone: "slate", detail: "Code rules and keywords double check the AI. Refund and cancel words always go urgent." },
    ];
    if (type === "Spam") steps.push({ t: "9:05", title: "Skipped", tone: "slate", detail: "Logged as spam. No draft, no alert." });
    else {
      steps.push({ t: "9:06", title: "Reply drafted in Outlook", tone: "violet", detail: <Quote>{draft || "Thanks for your email. We'll get back to you shortly."}</Quote> });
      if (urgency === "high") steps.push({ t: "9:06", title: `Teams alert to ${owner}`, tone: tone === "red" ? "red" : "green", detail: "Card with the summary and a link to the draft." });
    }
    steps.push({ t: "9:06", title: "Logged in SharePoint", tone: "slate", detail: "Type, owner, time in, time handled." });
    return {
      steps,
      result: (
        <Box title="Result">
          Tagged <Pill tone={tone}>{type}</Pill> in about 4 minutes. {type === "Spam" ? "Nobody wasted a second on it." : `${owner} has a draft waiting. A human still presses send.`} AI cost: about half a cent.
        </Box>
      ),
    };
  },
};

/* ---------- 10. Content engine ---------- */

const content: DemoDef = {
  id: "content-engine",
  title: "Content Engine",
  stack: "Claude + n8n + Next.js + SocialBu",
  intro: "Give it the topic and the main point from a recording. See 5 channels of posts come out, ready for your review.",
  fields: [
    { key: "topic", label: "What the recording was about", type: "text" },
    { key: "point", label: "The one thing you want people to remember", type: "textarea" },
    { key: "who", label: "Who it's for", type: "select", options: ["Business owners", "Real estate agents", "Contractors", "Accountants"] },
  ],
  presets: [
    { label: "Default", values: { topic: "Why your info@ inbox loses leads", point: "Nobody owns the shared inbox, so leads wait all weekend. An AI can read every email in 5 minutes and draft the reply.", who: "Business owners" } },
  ],
  run: (v) => {
    const point = (v.point || "").trim().replace(/\.$/, "");
    const who = v.who.toLowerCase();
    const hook = `Most ${who} don't have a lead problem. They have a ${v.topic.toLowerCase().includes("inbox") ? "reply" : "follow up"} problem.`;
    return {
      steps: [
        { t: "0:00", title: "Recording added", tone: "blue", detail: `"${v.topic}" · 22 min` },
        { t: "0:40", title: "Transcript ready", tone: "slate", detail: "3,180 words. Filler words removed." },
        { t: "1:10", title: "LinkedIn post drafted", tone: "violet" },
        { t: "1:25", title: "Email drafted", tone: "violet" },
        { t: "1:35", title: "Community post drafted", tone: "violet" },
        { t: "1:45", title: "WhatsApp blurb drafted", tone: "violet" },
        { t: "1:55", title: "YouTube title + description", tone: "violet" },
        { t: "2:00", title: "Waiting for your review", tone: "green", detail: "Approve, edit or toss each one. Approved posts get scheduled." },
      ],
      result: (
        <div className="space-y-3">
          <Box title="LinkedIn">
            <Quote>{`${hook}\n\n${point}.\n\nThe fix isn't more people. It's a system that never sleeps.\n\nComment "INBOX" if you want one for your business.`}</Quote>
          </Box>
          <Box title="Email subject">
            <Quote>{`${v.topic} (and the 5 minute fix)`}</Quote>
          </Box>
          <Box title="YouTube title">
            <Quote>{`${v.topic}: the AI fix for ${who}`}</Quote>
          </Box>
          <p className="text-xs text-muted">Your time: reviewing, about 20 minutes a week. No blank page.</p>
        </div>
      ),
    };
  },
};

/* ---------- 11. Creator research ---------- */

const HOOKS: Record<string, string[]> = {
  "AI automation": ["I replaced my VA with 3 prompts", "Stop using ChatGPT like Google", "This n8n flow saves 10 hours a week", "The AI agent nobody talks about"],
  "Real estate": ["Why your listing isn't selling", "3 things buyers check first", "I called 50 expired listings", "The open house script that works"],
  "Small business finance": ["Your profit is hiding in this report", "Stop paying yourself last", "The 15 minute monthly close", "Why cash flow beats revenue"],
};
const research: DemoDef = {
  id: "creator-research-suite",
  title: "Creator Research Suite",
  stack: "Python + Next.js + Claude + YouTube Data API",
  intro: "Pick a niche and a platform. See what the tracker finds about what's working right now.",
  fields: [
    { key: "niche", label: "Niche", type: "select", options: Object.keys(HOOKS) },
    { key: "platform", label: "Platform", type: "select", options: ["YouTube", "Instagram", "TikTok"] },
  ],
  presets: [{ label: "Default", values: { niche: "AI automation", platform: "YouTube" } }],
  run: (v) => {
    const r = rng(v.niche + v.platform);
    const hooks = HOOKS[v.niche].map((h) => ({ h, x: (1.5 + r() * 6).toFixed(1) })).sort((a, b) => Number(b.x) - Number(a.x));
    return {
      steps: [
        { t: "0:00", title: "Tracking 12 competitors", tone: "blue", detail: `${v.niche} · ${v.platform}` },
        { t: "0:20", title: "214 posts pulled", tone: "slate", detail: "Views, likes, comments and post date." },
        { t: "0:55", title: "Transcripts read", tone: "slate", detail: "First 10 seconds of each video saved as the hook." },
        { t: "1:30", title: "Outliers found", tone: "green", detail: "Posts doing 3x+ the creator's own average." },
        { t: "1:50", title: "AI advisor", tone: "violet", detail: "Groups the winners by topic and format, then suggests what to post next." },
      ],
      result: (
        <div className="space-y-3">
          <Table head={["Hook (sample)", "vs creator avg"]} rows={hooks.map((h) => [h.h, <Pill key={h.h} tone={Number(h.x) >= 3 ? "green" : "amber"}>{h.x}x</Pill>])} />
          <Box title="Post next">
            1) A teardown of &quot;{hooks[0].h.toLowerCase()}&quot; with your own numbers. 2) A list post on the top 3 mistakes. 3) A behind the scenes build.
          </Box>
        </div>
      ),
    };
  },
};

/* ---------- 12. Medical billing ---------- */

const VISITS: Record<string, { icd: string; cpt: string; note: string }> = {
  "Annual physical, age 45": { icd: "Z00.00 · General adult exam", cpt: "99396 · Preventive visit, 40 to 64", note: "Preventive visit, no problems found." },
  "Sprained ankle, new injury": { icd: "S93.401A · Ankle sprain, initial", cpt: "99213 + 73610 · Visit + ankle X-ray", note: "Exam plus 3 view ankle X-ray." },
  "Diabetes follow up": { icd: "E11.9 · Type 2 diabetes", cpt: "99214 + 83036 · Visit + A1c test", note: "Medication review and A1c in office." },
};
const billing: DemoDef = {
  id: "medical-billing-agents",
  title: "AI Medical Billing System",
  stack: "Python + FastAPI + CrewAI + RAG",
  intro: "Pick a visit. Watch 8 agents take it from intake form to a clean claim.",
  fields: [
    { key: "visit", label: "Visit", type: "select", options: Object.keys(VISITS) },
    { key: "plan", label: "Insurance", type: "select", options: ["Commercial PPO", "Medicare", "Self pay"] },
  ],
  presets: [{ label: "Default", values: { visit: "Sprained ankle, new injury", plan: "Commercial PPO" } }],
  run: (v) => {
    const x = VISITS[v.visit];
    const self = v.plan === "Self pay";
    return {
      steps: [
        { t: "Agent 1", title: "Intake OCR", tone: "blue", detail: "Read the intake form and insurance card photo. 14 fields filled." },
        { t: "Agent 2", title: self ? "Self pay noted" : "Eligibility checked", tone: "green", detail: self ? "No claim needed. Goes to patient billing." : `${v.plan} active. Copay found.` },
        { t: "Agent 3", title: "Coding suggested", tone: "violet", detail: <>ICD-10: {x.icd}<br />CPT: {x.cpt}</> },
        { t: "Agent 4", title: "Notes check", tone: "slate", detail: `Visit note supports the codes: "${x.note}"` },
        { t: "Agent 5", title: "Claim scrubbed", tone: "green", detail: "Codes, modifiers and patient info checked before it goes out." },
        { t: "Agent 6", title: self ? "Statement sent" : "Claim submitted", tone: "green" },
        { t: "Agent 7", title: "Denial watch", tone: "amber", detail: "If denied, the reason is sorted and an appeal letter is drafted." },
        { t: "Agent 8", title: "Patient reminder", tone: "slate", detail: "Balance reminder scheduled for day 15 and day 30." },
      ],
      result: (
        <Box title="Result">
          Form to clean claim with no retyping. A human coder still approves every code. <span className="text-muted">Codes shown are examples for this demo, not billing advice.</span>
        </Box>
      ),
    };
  },
};

/* ---------- 13. Precinct gap finder ---------- */

const precinct: DemoDef = {
  id: "precinct-gap-finder",
  title: "NYC Precinct Gap Finder",
  stack: "Python + NYC Open Data + Claude",
  intro: "Pick a 311 complaint type. See how precincts get scored fairly and which ones get a written brief.",
  fields: [{ key: "type", label: "Complaint type", type: "select", options: ["Noise", "Illegal parking", "Blocked driveway", "Abandoned vehicle"] }],
  presets: [{ label: "Default", values: { type: "Illegal parking" } }],
  run: (v) => {
    const r = rng(v.type);
    const rows = ["A", "B", "C", "D"].map((p) => ({ p: `Precinct ${p}`, close: (1.4 + r() * 3).toFixed(1), nofix: Math.round(18 + r() * 30), grow: Math.round(r() * 40) })).sort((a, b) => Number(b.close) - Number(a.close));
    return {
      steps: [
        { t: "0:00", title: "311 data pulled", tone: "blue", detail: `${v.type} complaints, last 12 months, paged from NYC Open Data.` },
        { t: "0:45", title: "Matched to 77 precincts", tone: "slate" },
        { t: "1:10", title: "3 gaps scored", tone: "violet", detail: "Time to close, closed without a fix, and growth in volume." },
        { t: "1:15", title: "Compared fairly", tone: "slate", detail: `Each precinct vs the city average for ${v.type.toLowerCase()} only.` },
        { t: "1:40", title: "Briefs written", tone: "green", detail: "Plain English summary for the 5 worst." },
      ],
      result: (
        <div className="space-y-3">
          <Table head={["Precinct (sample)", "x city time to close", "% closed no fix", "Growth"]} rows={rows.map((x) => [x.p, `${x.close}x`, `${x.nofix}%`, `+${x.grow}%`])} />
          <Box title={`Brief · ${rows[0].p}`}>
            {v.type} complaints here take {rows[0].close} times longer to close than the city average, and {rows[0].nofix}% close without a fix. Worth a look first.
          </Box>
          <p className="text-xs text-muted">Sample numbers. The real run uses live city data.</p>
        </div>
      ),
    };
  },
};

/* ---------- 14. Local lead finder ---------- */

const scraper: DemoDef = {
  id: "local-lead-scraper",
  title: "Local Business Lead Finder",
  stack: "Python + Google Places API + OpenAI",
  intro: "Type a keyword and a zip code. Get a lead list with a personal opener for each one.",
  fields: [
    { key: "kw", label: "Keyword", type: "text" },
    { key: "zip", label: "Zip code", type: "text" },
  ],
  presets: [{ label: "Default", values: { kw: "dentist", zip: "07030" } }],
  run: (v) => {
    const r = rng(v.kw + v.zip);
    const kw = (v.kw || "business").toLowerCase();
    const cap = kw.replace(/^\w/, (c) => c.toUpperCase());
    const names = ["Hudson", "Riverside", "Main Street", "Park Avenue", "Washington", "Harbor"].map((n) => `${n} ${cap}`);
    const rows = names.slice(0, 5).map((n) => ({ n, rating: (3.8 + r() * 1.2).toFixed(1), site: r() > 0.25, email: r() > 0.35 }));
    return {
      steps: [
        { t: "0:00", title: "Search started", tone: "blue", detail: `"${kw}" near ${v.zip}` },
        { t: "0:06", title: `${18 + Math.floor(r() * 20)} places found`, tone: "slate", detail: "Name, phone, website, address, rating." },
        { t: "0:15", title: "Websites checked", tone: "slate", detail: "Emails pulled from contact pages where listed." },
        { t: "0:25", title: "AI openers written", tone: "violet", detail: "One line per lead, based on what's on their site." },
        { t: "0:26", title: "CSV ready", tone: "green" },
      ],
      result: (
        <div className="space-y-3">
          <Table head={["Business (sample)", "Rating", "Website", "Email"]} rows={rows.map((x) => [x.n, x.rating, x.site ? "yes" : "none", x.email ? "found" : "-"])} />
          <Box title="Opener for the first lead">
            <Quote>{`Saw ${rows[0].n} has ${rows[0].rating} stars but no online booking. Most people search for a ${kw} after 6 PM. Want to see how others catch those?`}</Quote>
          </Box>
        </div>
      ),
    };
  },
};

/* ---------- 15. FDNY gap finder ---------- */

const fdny: DemoDef = {
  id: "fdny-gap-finder",
  title: "NYC FDNY Gap Finder",
  stack: "Python + NYC Open Data + Claude",
  intro: "Pick a borough. See how its neighborhoods get ranked on FDNY response time and firehouse workload.",
  fields: [{ key: "boro", label: "Borough", type: "select", options: ["Bronx", "Brooklyn", "Manhattan", "Queens", "Staten Island"] }],
  presets: [{ label: "Default", values: { boro: "Bronx" } }],
  run: (v) => {
    const r = rng(v.boro);
    const rows = ["A", "B", "C", "D"]
      .map((d) => ({ d: `District ${d}`, fire: (3.4 + r() * 2.2).toFixed(1), med: (5 + r() * 2.6).toFixed(1), load: Math.round(2000 + r() * 7000) }))
      .sort((a, b) => Number(b.fire) + b.load / 2000 - (Number(a.fire) + a.load / 2000));
    return {
      steps: [
        { t: "0:00", title: "FDNY runs pulled", tone: "blue", detail: `Medians for ${v.boro} asked from NYC Open Data, no bulk download.` },
        { t: "0:30", title: "Firehouse list joined", tone: "slate", detail: "Each firehouse matched to its neighborhood." },
        { t: "0:50", title: "3 gaps scored", tone: "violet", detail: "Building fire response, medical call response, and runs per firehouse." },
        { t: "1:05", title: "Neighborhoods ranked", tone: "slate", detail: "Each one compared with all 59 in the city." },
        { t: "1:30", title: "Briefs written", tone: "green", detail: "Plain English summary for the worst ones, every number checked." },
      ],
      result: (
        <div className="space-y-3">
          <Table head={["Neighborhood (sample)", "Building fire (min)", "Medical (min)", "Runs per firehouse"]} rows={rows.map((x) => [x.d, x.fire, x.med, x.load.toLocaleString()])} />
          <Box title={`Brief · ${rows[0].d}`}>
            The first truck reaches a building fire here in {rows[0].fire} minutes, and each firehouse handles {rows[0].load.toLocaleString()} runs. Worth a look first.
          </Box>
          <p className="text-xs text-muted">Sample numbers. The real run uses live city data.</p>
        </div>
      ),
    };
  },
};

/* ---------- 16-22. NYC public sector projects ---------- */

const BOROS = ["Bronx", "Brooklyn", "Manhattan", "Queens", "Staten Island"];

type CityCfg = {
  id: string;
  title: string;
  intro: string;
  steps: [string, string][];
  head: string[];
  row: (r: () => number, i: number, boro: string) => ReactNode[];
  ai: (boro: string) => { title: string; text: string };
};

function cityDemo(c: CityCfg): DemoDef {
  const tones: Step["tone"][] = ["blue", "slate", "violet", "slate", "green"];
  return {
    id: c.id,
    title: c.title,
    stack: "Python + NYC Open Data + Claude",
    intro: c.intro,
    fields: [{ key: "boro", label: "Borough", type: "select", options: BOROS }],
    presets: [{ label: "Default", values: { boro: "Bronx" } }],
    run: (v) => {
      const r = rng(c.id + v.boro);
      const ai = c.ai(v.boro);
      return {
        steps: c.steps.map(([title, detail], i) => ({ t: `0:${String(i * 20).padStart(2, "0")}`, title, tone: tones[i % tones.length], detail })),
        result: (
          <div className="space-y-3">
            <Table head={c.head} rows={[0, 1, 2, 3].map((i) => c.row(r, i, v.boro))} />
            <Box title={ai.title}>{ai.text}</Box>
            <p className="text-xs text-muted">Sample numbers. The live dashboard uses real city data, and every AI number is checked against it.</p>
          </div>
        ),
      };
    },
  };
}

const c311 = cityDemo({
  id: "311-service-gap-finder",
  title: "NYC 311 Service Gap Finder",
  intro: "Pick a borough. See which neighborhoods have the most 311 requests still open, and what the closing messages really say.",
  steps: [["311 requests pulled", "Counts by neighborhood and agency from NYC Open Data."], ["Open share scored", "Each neighborhood compared with the city."], ["Closing messages read", "Claude sorts each message into a plain outcome."], ["Outcomes checked", "A person reviews the labels once."], ["Dashboard ready", "Ranked list with sources for every number."]],
  head: ["Neighborhood (sample)", "Requests", "Still open", "Top agency"],
  row: (r, i, b) => [`${b} ${i + 1}`, Math.round(4000 + r() * 9000).toLocaleString(), `${(4 + r() * 12).toFixed(1)}%`, ["HPD", "DOT", "Parks", "DEP"][i]],
  ai: () => ({ title: "AI outcome label", text: "\"The Department of Housing Preservation and Development was not able to gain access to your apartment.\" becomes: Could not get access." }),
});

const heat = cityDemo({
  id: "heat-season-tenant-watch",
  title: "NYC Heat Season Tenant Watch",
  intro: "Pick a borough. See which buildings get the most no-heat calls this season, and which did last year too.",
  steps: [["Heat complaints pulled", "This season and the same weeks last year."], ["Buildings matched", "Each address compared year over year."], ["Repeat buildings boosted", "1.5x priority if they were bad last year too."], ["Ranked", "Top buildings first."], ["Briefs written", "3 lines per building for inspectors."]],
  head: ["Building (sample)", "Calls this season", "Last year", "Priority"],
  row: (r, i, b) => { const n = Math.round(60 + r() * 200); const l = Math.round(r() * 120); return [`${b} building ${String.fromCharCode(65 + i)}`, n, l, l >= 20 ? Math.round(n * 1.5) : n]; },
  ai: (b) => ({ title: `Inspector brief · ${b} building A`, text: "Tenants here keep calling about no heat, this year and last. Visit first and check the boiler log." }),
});

const permits = cityDemo({
  id: "permit-wait-tracker",
  title: "NYC Permit Wait Tracker",
  intro: "Pick a borough. See how long housing jobs wait for a building permit, and what a stuck status means.",
  steps: [["DOB filings pulled", "First filings only, so each job counts once."], ["Waits measured", "Days to plan approval and to first permit."], ["Review types compared", "Self-certified vs full DOB review."], ["Statuses explained", "Claude writes the plain meaning and next step."], ["Dashboard ready", "All 59 neighborhoods, small samples flagged."]],
  head: ["Neighborhood (sample)", "Jobs", "Days to approval", "Days to permit"],
  row: (r, i, b) => { const a = Math.round(90 + r() * 180); return [`${b} ${i + 1}`, Math.round(20 + r() * 120), a, a + Math.round(40 + r() * 80)]; },
  ai: () => ({ title: "Status explainer · Objections", text: "The plan examiner found problems with your plans. Fix each objection and resubmit in DOB NOW." }),
});

const contracts = cityDemo({
  id: "city-contract-explainer",
  title: "NYC City Contract Explainer",
  intro: "Pick a borough. See a sample open bid turned into 4 plain lines a small business can act on.",
  steps: [["City Record pulled", "Awards and open bids."], ["Buying methods explained", "Each method gets a plain name."], ["Contacts removed", "Staff names, phones and emails stripped."], ["Bid summarized", "Claude writes what, who, how, and what not to miss."], ["Numbers checked", "Every date and ID must match the notice."]],
  head: ["Agency (sample)", "Awards", "Value", "Openly competed"],
  row: (r, i) => [["Homeless Services", "Youth and Community Development", "Transportation", "Parks"][i], Math.round(50 + r() * 500), `$${(0.3 + r() * 6).toFixed(1)}B`, `${Math.round(20 + r() * 70)}%`],
  ai: (b) => ({ title: "Open bid in 4 lines", text: `What: repair roll-up doors at city sites in ${b}. Who: door installers. How: lowest qualified bid, apply in PASSPort. Do not miss: read every addendum.` }),
});

const food = cityDemo({
  id: "restaurant-inspection-prioritizer",
  title: "NYC Restaurant Inspection Prioritizer",
  intro: "Pick a borough. See an open priority score for which kitchens to inspect first, and a fix-it line for owners.",
  steps: [["Inspections pulled", "Grades and violations from the Health Department."], ["Score built", "Last score, pests, temperature, no certified manager, time overdue."], ["Fairness check", "Cuisine and neighborhood are never inputs."], ["Fix-it lines written", "Claude drafts English, Spanish and Chinese."], ["Ranked list ready", "Every point in the score is explainable."]],
  head: ["Restaurant (sample)", "Last score", "Pests cited", "Priority"],
  row: (r, i, b) => { const sc = Math.round(10 + r() * 30); const p = r() > 0.5; return [`${b} kitchen ${i + 1}`, sc, p ? "Yes" : "No", sc + (p ? 10 : 0)]; },
  ai: () => ({ title: "Fix-it line · Cold food not cold enough", text: "Keep cold food at 41 F or colder. Check every fridge thermometer at open and at close." }),
});

const spikes = cityDemo({
  id: "consumer-complaint-spike-finder",
  title: "NYC Consumer Complaint Spike Finder",
  intro: "Pick a borough. See which business types have a sudden jump in consumer complaints, and the memo an analyst gets.",
  steps: [["Complaints pulled", "DCWP complaints by business type."], ["Shares compared", "Last 2 months vs the 12 before."], ["Spikes flagged", "1.5x or more."], ["Memo written", "Claude explains what changed, no business named."], ["Analyst decides", "Outreach, inspection or nothing."]],
  head: ["Business type (sample)", "Recent", "Usual per month", "Spike"],
  row: (r, i) => { const x = [4 + r() * 6, 1.5 + r(), 1 + r() * 0.4, 0.6 + r() * 0.3][i]; return [["Health spa", "Stoop line stand", "Tow truck", "Hotel"][i], Math.round(20 + r() * 80), Math.round(5 + r() * 40), `${x.toFixed(1)}x`]; },
  ai: (b) => ({ title: `Spike memo · ${b}`, text: "Gym complaints jumped, almost all about canceling a membership, and most came through the new Click to Cancel channel. Check the channel before any outreach." }),
});

const pulse = cityDemo({
  id: "small-business-pulse",
  title: "NYC Small Business Pulse",
  intro: "Pick a borough. See new business licenses this year vs last, with rule changes taken out.",
  steps: [["Licenses pulled", "New DCWP licenses by month."], ["Rule changes flagged", "New license types don't count as growth."], ["Like for like growth", "Same types, this year vs last."], ["License finder", "Claude answers which license an owner needs."], ["Dashboard ready", "By type and borough."]],
  head: ["License type (sample)", "This year", "Last year", "Change"],
  row: (r, i) => { const a = Math.round(40 + r() * 300); const b2 = Math.round(40 + r() * 300); return [["Home improvement contractor", "Secondhand dealer", "General vendor", "Locksmith"][i], a, b2, `${a >= b2 ? "+" : ""}${Math.round(((a - b2) / b2) * 100)}%`]; },
  ai: () => ({ title: "Which license do I need?", text: "\"I fix phones and sell used phones.\" You likely need two: Electronic & Home Appliance Service Dealer, and Secondhand Dealer - General. Confidence: high." }),
});

export const DEMOS: DemoDef[] = [speed, voice, realtor, scraper, scorer, field, crm, status, quiz, inbox, content, research, billing, precinct, fdny, c311, heat, permits, contracts, food, spikes, pulse];

export function getDemo(id: string) {
  return DEMOS.find((d) => d.id === id);
}

/** Which demo each homepage service opens. */
export const SERVICE_DEMO: Record<string, string> = {
  "speed-to-lead": "speed-to-lead",
  "voice-agents": "lead-qualification-voice",
  prospecting: "realtor-lead-engine",
  inbox: "inbox-triage",
  "ops-reporting": "pm-status-engine",
  "field-ops": "construction-field-reports",
  content: "content-engine",
};

export type { Values };
