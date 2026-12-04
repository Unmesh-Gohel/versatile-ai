/**
 * Coded "screenshots": small, realistic app screens drawn in JSX so they stay sharp,
 * load instantly and match the theme. Swap any of them for a real screenshot later
 * by passing `imageSrc` to <MockupFrame>.
 */
import Image from "next/image";
import { cn } from "@/lib/utils";

export type MockupKind =
  | "leads"
  | "scorer"
  | "dailylog"
  | "crm"
  | "status"
  | "quiz"
  | "inbox"
  | "voice"
  | "content"
  | "dashboard"
  | "agents"
  | "speed"
  | "hooks"
  | "localleads";

export function MockupFrame({
  title,
  children,
  imageSrc,
  className,
}: {
  title: string;
  children?: React.ReactNode;
  imageSrc?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "min-w-0 max-w-full rounded-xl border border-border-light/60 bg-white shadow-xl shadow-slate-900/10 overflow-hidden text-left",
        className
      )}
    >
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-surface">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
        <span className="ml-2 truncate text-[11px] text-muted font-mono">{title}</span>
      </div>
      {imageSrc ? (
        <Image src={imageSrc} alt={title} width={1200} height={750} className="w-full h-auto" />
      ) : (
        <div className="p-3 sm:p-4 text-[11px] sm:text-xs leading-snug">{children}</div>
      )}
    </div>
  );
}

const Pill = ({ c, children }: { c: string; children: React.ReactNode }) => (
  <span className={cn("inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold", c)}>{children}</span>
);
const green = "bg-emerald-500/15 text-emerald-700";
const yellow = "bg-amber-500/20 text-amber-800";
const red = "bg-rose-500/15 text-rose-700";
const blue = "bg-primary/15 text-primary-light";
const violet = "bg-accent/15 text-violet-700";

function Leads() {
  const rows = [
    ["Harbor Realty", "Owner", 9, "PURSUE", "System"],
    ["Oak Street Team", "Founder", 9, "PURSUE", "System"],
    ["Northside Homes", "Broker", 8, "PURSUE", "Workflow"],
    ["Pine & Co", "Founder", 8, "LATER", "Workflow"],
    ["Metro Commercial", "Broker", 9, "PASS", "-"],
  ] as const;
  return (
    <div>
      <div className="flex gap-2 mb-3">
        <Stat label="Screened" value="55" />
        <Stat label="Kept" value="9" />
        <Stat label="Pursue" value="8" />
      </div>
      <table className="w-full">
        <thead className="text-muted">
          <tr className="text-left"><th className="font-medium pb-1">Company</th><th className="font-medium">Role</th><th className="font-medium">Score</th><th className="font-medium">Verdict</th><th className="font-medium hidden sm:table-cell">Tier</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-t border-border/70">
              <td className="py-1.5 text-foreground">{r[0]}</td>
              <td className="text-muted">{r[1]}</td>
              <td>{r[2]}/12</td>
              <td><Pill c={r[3] === "PURSUE" ? green : r[3] === "LATER" ? yellow : red}>{r[3]}</Pill></td>
              <td className="hidden sm:table-cell text-muted-light">{r[4]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex-1 rounded-lg border border-border bg-surface/80 px-2 py-1.5">
      <div className="text-muted text-[10px]">{label}</div>
      <div className="text-base font-bold text-foreground">{value}</div>
    </div>
  );
}

function Scorer() {
  const rows = [
    ["J. Alvarez", 92, "Hot", "12 days"],
    ["M. Chen", 78, "Hot", "24 days"],
    ["R. Patel", 61, "Warm", "55 days"],
    ["S. Brooks", 34, "Nurture", "120 days"],
  ] as const;
  return (
    <div className="space-y-2">
      {rows.map((r) => (
        <div key={r[0]} className="flex items-center gap-3">
          <span className="w-20 shrink-0 text-foreground">{r[0]}</span>
          <div className="flex-1 h-2 rounded-full bg-surface-light overflow-hidden">
            <div className={cn("h-full rounded-full", r[1] > 70 ? "bg-emerald-400" : r[1] > 50 ? "bg-amber-400" : "bg-slate-500")} style={{ width: `${r[1]}%` }} />
          </div>
          <span className="w-6 text-right">{r[1]}</span>
          <Pill c={r[2] === "Hot" ? red : r[2] === "Warm" ? yellow : blue}>{r[2]}</Pill>
          <span className="hidden sm:inline w-16 text-muted">{r[3]}</span>
        </div>
      ))}
      <div className="mt-3 rounded-lg border border-primary/30 bg-primary/10 p-2 text-muted-light">
        Commission at risk in Hot leads: <b className="text-foreground">$41,600</b>. Payback on follow up automation: <b className="text-foreground">5 weeks</b>.
      </div>
    </div>
  );
}

function DailyLog() {
  return (
    <div className="space-y-2">
      <div className="rounded-lg bg-surface/80 border border-border p-2 italic text-muted-light">
        &ldquo;Four framers, eight hours. Owner asked us to move the kitchen wall two feet. Still waiting on the electrical inspector.&rdquo;
      </div>
      <div className="text-center text-muted">&darr; 10 seconds later</div>
      <div className="rounded-lg border border-border p-2 space-y-1">
        <div className="flex justify-between"><b className="text-foreground">Job 14 · Daily log</b><span className="text-muted">Oct 12</span></div>
        <div className="text-muted-light">Framing, 4 crew x 8 hrs. Kitchen wall layout changed on site.</div>
        <div className="flex flex-wrap gap-1 pt-1">
          <Pill c={red}>Possible change order</Pill>
          <Pill c={yellow}>Delay: inspector</Pill>
        </div>
      </div>
      <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-2 text-rose-800">
        Email sent to PM: owner asked to move kitchen wall 2 ft. Write the change order.
      </div>
    </div>
  );
}

function Crm() {
  const cols = [
    { t: "New", items: ["Deck repair", "Roof leak"] },
    { t: "Quoted", items: ["Kitchen remodel"] },
    { t: "Booked", items: ["Bath tile", "Fence"] },
  ];
  return (
    <div className="grid grid-cols-3 gap-2">
      {cols.map((c) => (
        <div key={c.t} className="rounded-lg bg-surface/80 border border-border p-2 space-y-1.5">
          <div className="text-muted font-semibold">{c.t}</div>
          {c.items.map((i) => (
            <div key={i} className="rounded-md bg-surface-light px-2 py-1.5 text-foreground">{i}<div className="text-[10px] text-muted">2.4 mi away</div></div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Status() {
  const rows = [
    ["Website relaunch", "Red", "Copy 7 days late (Ana)"],
    ["Client onboarding v2", "Yellow", "Design blocked, no owner"],
    ["Q1 reporting", "Green", "On track"],
  ] as const;
  return (
    <div className="space-y-2">
      <div className="text-muted">Mon 7:00 AM · To: owner, PMs</div>
      <div className="font-semibold text-foreground">Top 3 things you need to know</div>
      {rows.map((r) => (
        <div key={r[0]} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
          <span className={cn("h-2.5 w-2.5 rounded-full", r[1] === "Red" ? "bg-rose-400" : r[1] === "Yellow" ? "bg-amber-400" : "bg-emerald-400")} />
          <span className="text-foreground w-28 sm:w-36 shrink-0 truncate">{r[0]}</span>
          <span className="text-muted truncate">{r[2]}</span>
        </div>
      ))}
      <div className="rounded-lg bg-surface/80 p-2 text-muted-light">Push on this week: who owns the logo?</div>
    </div>
  );
}

function Quiz() {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-muted"><span>Question 6 of 10</span><span>60%</span></div>
      <div className="h-1.5 rounded-full bg-surface-light"><div className="h-full w-3/5 rounded-full bg-gradient-to-r from-primary to-accent" /></div>
      <div className="font-semibold text-foreground pt-1">How many hours a week does your team spend on this task?</div>
      {["Under 2", "2 to 5", "5 to 10", "10+"].map((o, i) => (
        <div key={o} className={cn("rounded-lg border px-2 py-1.5", i === 2 ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-light")}>{o}</div>
      ))}
      <div className="flex justify-between pt-1"><Pill c={violet}>Score so far: 24 / 40</Pill><Pill c={blue}>Path: Business Workflow</Pill></div>
    </div>
  );
}

function Inbox() {
  const rows = [
    ["Bright Dental", "Quote request for 3 sites", "Lead", green, "Draft ready"],
    ["J. Moore", "Second time asking for a refund", "Urgent", red, "Teams alert"],
    ["Vendor Co", "Invoice #4471", "Billing", blue, "Logged"],
    ["SEO Pros", "Rank #1 on Google!!", "Spam", "bg-slate-500/15 text-slate-600", "Skipped"],
  ] as const;
  return (
    <div className="space-y-1.5">
      {rows.map((r) => (
        <div key={r[0]} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
          <div className="min-w-0 flex-1">
            <div className="text-foreground truncate">{r[0]}</div>
            <div className="text-muted truncate">{r[1]}</div>
          </div>
          <Pill c={r[3]}>{r[2]}</Pill>
          <span className="hidden sm:inline text-[10px] text-muted w-16 text-right">{r[4]}</span>
        </div>
      ))}
    </div>
  );
}

function Voice() {
  const lines = [
    ["AI", "Thanks for calling. Are you looking to book a visit?"],
    ["Caller", "Yes, my AC stopped working tonight."],
    ["AI", "Sorry about that. I have 8:30 tomorrow morning. Want it?"],
    ["Caller", "Perfect."],
  ];
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2 text-muted"><span className="h-2 w-2 rounded-full bg-rose-400 animate-pulse" /> Live call · 7:42 PM · 0:48</div>
      {lines.map(([who, t], i) => (
        <div key={i} className={cn("max-w-[85%] rounded-lg px-2 py-1.5", who === "AI" ? "bg-primary/15 text-foreground" : "ml-auto bg-surface-light text-muted-light")}>{t}</div>
      ))}
      <div className="flex flex-wrap gap-1 pt-1"><Pill c={green}>Booked: Tue 8:30 AM</Pill><Pill c={blue}>Logged to CRM</Pill><Pill c={violet}>SMS sent</Pill></div>
    </div>
  );
}

function Content() {
  const outs = [
    ["LinkedIn post", "Ready for review", green],
    ["Email", "Ready for review", green],
    ["3 clip scripts", "Ready for review", green],
    ["Community post", "Drafting", yellow],
  ] as const;
  return (
    <div className="space-y-2">
      <div className="rounded-lg border border-border bg-surface/80 p-2 flex items-center gap-2">
        <span className="h-7 w-7 rounded-md bg-accent/20 grid place-items-center text-violet-700">▶</span>
        <div><div className="text-foreground">weekly-talk.m4a</div><div className="text-muted text-[10px]">20:14 · transcribed</div></div>
      </div>
      {outs.map((o) => (
        <div key={o[0]} className="flex items-center justify-between rounded-lg border border-border px-2 py-1.5">
          <span className="text-foreground">{o[0]}</span><Pill c={o[2]}>{o[1]}</Pill>
        </div>
      ))}
    </div>
  );
}

function Dashboard() {
  const bars = [72, 45, 88, 30, 64, 52, 95, 40];
  return (
    <div className="space-y-3">
      <div className="flex gap-2"><Stat label="Tracked" value="77" /><Stat label="Flagged" value="9" /><Stat label="Briefs" value="5" /></div>
      <div className="flex items-end gap-1.5 h-20">
        {bars.map((b, i) => (
          <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-primary/40 to-secondary" style={{ height: `${b}%` }} />
        ))}
      </div>
      <div className="rounded-lg bg-surface/80 p-2 text-muted-light">Top insight: this group is 2.1x slower than the norm for the same item type.</div>
    </div>
  );
}

function Agents() {
  const a = ["Registration", "Coding", "Claims", "Denials", "Billing", "Payments", "Analytics", "Compliance"];
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
      {a.map((x, i) => (
        <div key={x} className="rounded-lg border border-border bg-surface/80 p-2">
          <div className="text-foreground">{x}</div>
          <div className="flex items-center gap-1 text-[10px] text-muted"><span className={cn("h-1.5 w-1.5 rounded-full", i === 3 ? "bg-amber-400" : "bg-emerald-400")} />{i === 3 ? "3 to review" : "Running"}</div>
        </div>
      ))}
    </div>
  );
}

function Speed() {
  const steps = [
    ["9:41:02", "New lead: website form", "Dana R. · Kitchen remodel", blue],
    ["9:41:31", "Text + email sent", "\"Hi Dana, got your request...\"", green],
    ["9:41:33", "AI score: 87 / 100", "Budget yes · timeline 30 days", violet],
    ["9:44:10", "Call booked", "Thu 10:00 AM with Mike", green],
    ["Day 2-14", "Follow ups queued", "Stops the second she replies", yellow],
  ] as const;
  return (
    <ol className="relative space-y-2 pl-4 before:absolute before:left-1 before:top-1 before:bottom-1 before:w-px before:bg-border-light">
      {steps.map((s) => (
        <li key={s[0]} className="relative">
          <span className="absolute -left-[13px] top-1.5 h-2 w-2 rounded-full bg-primary" />
          <div className="flex items-center gap-2"><span className="font-mono text-muted w-14 shrink-0">{s[0]}</span><Pill c={s[3]}>{s[1]}</Pill></div>
          <div className="ml-16 text-muted-light truncate">{s[2]}</div>
        </li>
      ))}
    </ol>
  );
}

function Hooks() {
  const rows = [
    ["\"I quit hiring for this\"", "Hook", "3.4x avg views"],
    ["Before / after of one workflow", "Format", "2.8x avg views"],
    ["Cost math in the first 5 sec", "Hook", "2.1x avg views"],
    ["Tool list carousels", "Topic", "0.6x avg views"],
  ] as const;
  return (
    <div className="space-y-3">
      <div className="flex gap-2"><Stat label="Channels" value="12" /><Stat label="Videos read" value="240" /><Stat label="Hooks saved" value="38" /></div>
      <div className="space-y-1.5">
        {rows.map((r) => (
          <div key={r[0]} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface/80 px-2 py-1.5">
            <span className="truncate text-foreground">{r[0]}</span>
            <span className="flex shrink-0 items-center gap-1.5"><Pill c={blue}>{r[1]}</Pill><span className={cn("font-semibold", r[2].startsWith("0") ? "text-rose-600" : "text-emerald-700")}>{r[2]}</span></span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LocalLeads() {
  const rows = [
    ["Main St Plumbing", "08830", "Phone, email", "Ready"],
    ["Edison Auto Care", "08817", "Phone", "Ready"],
    ["Clean Smile Dental", "08830", "Phone, email", "Ready"],
    ["Raritan HVAC Co", "08863", "Website only", "Enrich"],
  ] as const;
  return (
    <div>
      <div className="mb-3 rounded-lg border border-border bg-surface/80 px-2 py-1.5 text-muted-light">Search: <b className="text-foreground">plumber, dentist, hvac</b> near <b className="text-foreground">08830</b></div>
      <table className="w-full">
        <thead className="text-muted">
          <tr className="text-left"><th className="font-medium pb-1">Business</th><th className="font-medium hidden sm:table-cell">Zip</th><th className="font-medium">Contact</th><th className="font-medium">Status</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-t border-border/70">
              <td className="py-1.5 text-foreground">{r[0]}</td>
              <td className="hidden sm:table-cell text-muted">{r[1]}</td>
              <td className="text-muted-light">{r[2]}</td>
              <td><Pill c={r[3] === "Ready" ? green : yellow}>{r[3]}</Pill></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-muted-light">Export: leads.csv with a personal opener per row</p>
    </div>
  );
}

const MAP: Record<MockupKind, { title: string; C: () => React.ReactElement }> = {
  leads: { title: "lead-engine / weekly run", C: Leads },
  scorer: { title: "buyer-lead-scorer", C: Scorer },
  dailylog: { title: "field-reports / job-14", C: DailyLog },
  crm: { title: "contractor-crm / jobs", C: Crm },
  status: { title: "Inbox · Weekly project status", C: Status },
  quiz: { title: "ai-readiness-quiz", C: Quiz },
  inbox: { title: "info@ · AI triage log", C: Inbox },
  voice: { title: "voice-agent / live", C: Voice },
  content: { title: "content-engine / this week", C: Content },
  dashboard: { title: "insights / dashboard", C: Dashboard },
  agents: { title: "billing-agents / status", C: Agents },
  speed: { title: "speed-to-lead / timeline", C: Speed },
  hooks: { title: "creator-research / hooks", C: Hooks },
  localleads: { title: "lead-finder / results", C: LocalLeads },
};

/** Every coded screen uses made up names and numbers, so it is labeled "Sample data" unless the caller labels it. */
export default function Mockup({ kind, className, label = true }: { kind: MockupKind; className?: string; label?: boolean }) {
  const { title, C } = MAP[kind];
  return (
    <MockupFrame title={title} className={className}>
      <C />
      {label && <p className="mt-2 text-[10px] text-muted">Sample data</p>}
    </MockupFrame>
  );
}
