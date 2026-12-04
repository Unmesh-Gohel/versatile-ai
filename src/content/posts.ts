/**
 * Blog posts. Source: Unmesh's LinkedIn post batches (Google Drive, "Linkedin Posts" folder)
 * and the "Automation Idea" build write-ups in Notion. Rewritten as short articles.
 * Rule kept from the source docs: no client claims. Stats are cited in `sources`.
 *
 * To add a post: copy one object, give it a unique slug, and fill the blocks.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: Category;
  keyword?: string;
  body: Block[];
  sources?: { label: string; url?: string }[];
};

export const CATEGORIES = [
  "Sales",
  "Voice Agents",
  "Content",
  "Operations",
  "Lead Gen",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const POSTS: Post[] = [
  {
    slug: "follow-up-machine",
    title: "Sales dies at follow up number two",
    excerpt:
      "Most deals need more than one follow up. Most people stop after one or two. Here is the 12 touch machine that never forgets.",
    date: "2026-08-31",
    category: "Sales",
    keyword: "FOLLOW",
    body: [
      { type: "p", text: "Most deals take more than one touch. Most people stop after one or two." },
      { type: "p", text: "Nobody quits on purpose. They get busy. The lead goes cold in a CRM tab nobody opens." },
      { type: "p", text: "So I stopped trusting memory. I built the follow up as a machine." },
      { type: "h2", text: "How the build works" },
      {
        type: "steps",
        items: [
          "A new lead lands in the CRM with a stage and a timer.",
          "Day 0: a text in under 60 seconds, then an email.",
          "Day 2, 5, 9 and 14: pre written touches fire on their own.",
          "A reply on any channel stops the sequence cold.",
          "No reply by day 14? The lead moves to a 90 day nurture.",
        ],
      },
      { type: "p", text: "Write once. Runs forever. 12 touches. Zero reminders. Zero sticky notes." },
      { type: "list", items: ["Tools: n8n, GoHighLevel, Claude for the personal line", "Run cost: pennies per lead"] },
      { type: "h2", text: "The stop rule matters most" },
      { type: "p", text: "Bad sequences keep texting people who already replied. One check kills the sequence the second someone answers." },
      { type: "quote", text: "Most sales problems are not skill problems. They are memory problems. Machines remember better than you do." },
    ],
  },
  {
    slug: "qualify-before-the-call",
    title: "Your calendar is full and your bank account is not",
    excerpt:
      "Booked calls are a vanity metric. Here is the scoring step I put in front of my calendar so bad fits never land on it.",
    date: "2026-09-02",
    category: "Sales",
    keyword: "SCORE",
    body: [
      { type: "p", text: "A call with the wrong person costs you 45 minutes. Two a day and you burn 7.5 hours a week. Nobody pays you for those hours." },
      { type: "p", text: "So I built a scoring step before anything reaches my calendar." },
      { type: "h2", text: "How the build works" },
      {
        type: "steps",
        items: [
          "Forms and inbound email feed into one place.",
          "Claude reads the message and pulls company size, role, budget signal and urgency.",
          "Each signal scores 0 to 10.",
          "7 and up books a call with me.",
          "Under 7 gets a resource and a nurture track.",
          "Every score is logged with the reason behind the number.",
        ],
      },
      { type: "p", text: "No lead gets thrown away. Weak fits go to a slower track instead of your calendar." },
      { type: "list", items: ["Tools: n8n, a CRM, the Claude API"] },
      { type: "h2", text: "Two numbers move fast" },
      { type: "p", text: "Show rate goes up, because the people booking care. Close rate goes up for the same reason." },
      { type: "quote", text: "Chasing everyone is how you stay busy and broke." },
    ],
  },
  {
    slug: "post-call-admin-killer",
    title: "Your 30 minute sales call costs you 75 minutes",
    excerpt:
      "Sales reps say 70% of their time goes to work that is not selling. I automated the whole tail end of a call: notes, CRM, recap, proposal.",
    date: "2026-09-04",
    category: "Sales",
    keyword: "CLOSER",
    body: [
      { type: "p", text: "Think about what happens after a good call. You write notes. You update the CRM. Then the recap email, then the proposal, then a reminder to follow up." },
      { type: "p", text: "45 minutes of typing for a 30 minute call." },
      { type: "h2", text: "How the build works" },
      {
        type: "steps",
        items: [
          "The recording drops in when the meeting ends.",
          "Claude writes a summary, the pain points and next steps.",
          "The CRM record updates with stage, notes and deal value.",
          "A recap email drafts in your voice, ready to send.",
          "A proposal draft builds from the pains named on the call.",
          "Follow up tasks schedule themselves.",
        ],
      },
      { type: "p", text: "You review and hit send. Total time: 4 minutes. Nothing goes out without your eyes on the draft. The system writes. You keep the judgment." },
      { type: "h2", text: "The math" },
      { type: "p", text: "20 calls a month at 45 minutes of admin is 15 hours. Take 13 of those hours back and you run more calls. More calls with the same effort is how one person beats a team." },
    ],
    sources: [
      { label: "70% of rep time on non-selling tasks: Salesforce State of Sales, 6th edition (2024), 5,500 sales pros", url: "https://www.salesforce.com/news/stories/sales-ai-statistics-2024/" },
    ],
  },
  {
    slug: "after-hours-phone-agent",
    title: "In one study, 62% of calls to small businesses went unanswered",
    excerpt:
      "Not the bad businesses. The average ones. Here is the after hours phone agent that answers, qualifies and books.",
    date: "2026-09-08",
    category: "Voice Agents",
    keyword: "PHONE",
    body: [
      { type: "p", text: "A customer calls at 7pm. The phone rings four times and drops to voicemail. In a 2025 CallRail survey, 58% of callers said they hang up without leaving a voicemail, and 82% said they call a competitor." },
      { type: "p", text: "You paid for the ad. You paid for the website. Then the phone lost the sale for free." },
      { type: "h2", text: "How the build works" },
      {
        type: "steps",
        items: [
          "A call rings out or comes in after hours.",
          "A voice agent picks up and sounds like a helpful front desk.",
          "It asks for the name, the job, the address and the urgency.",
          "It books a slot straight onto the calendar.",
          "Claude writes the summary and logs the call in the CRM.",
          "The caller gets a confirmation text before the call ends.",
        ],
      },
      { type: "list", items: ["Tools: n8n, GoHighLevel, a voice agent, the Claude API", "Run cost: pennies per minute of talk time"] },
      { type: "h2", text: "The one thing most people get wrong" },
      { type: "p", text: "They make the agent sell. Wrong job. The agent books and routes. Humans close." },
      { type: "quote", text: "Your phone is the front door of your business. Right now yours is locked half the day." },
    ],
    sources: [
      { label: "62% unanswered: 411 Locals study of 85 small businesses (2016), via OnCrew", url: "https://oncrew.ai/resources/missed-call-statistics" },
      { label: "58% leave no voicemail, 82% call a competitor: CallRail survey of 1,000 US consumers (2025), via OnCrew", url: "https://oncrew.ai/resources/missed-call-statistics" },
    ],
  },
  {
    slug: "business-hours-are-the-leak",
    title: "Closed at 5pm is a choice. Your customers never agreed to it.",
    excerpt:
      "A lot of your demand shows up after 5pm. Before you buy more ads, run this 5 line after hours audit.",
    date: "2026-09-09",
    category: "Voice Agents",
    keyword: "NIGHT",
    body: [
      { type: "p", text: "Most owners fix slow months with more ads. More calls come in. More calls hit voicemail. They bought more chances to miss." },
      { type: "p", text: "82% of callers say they will call a competitor if nobody answers. 69% of missed business calls never get a callback within 48 hours. So the leak sits at the phone, not the ad account." },
      { type: "h2", text: "The after hours audit I run before any build" },
      {
        type: "steps",
        items: [
          "Pull last month's call log and count calls outside business hours.",
          "Count how many of those reached a human or an agent.",
          "Multiply the missed ones by your average job value.",
          "Put the total next to your monthly ad spend.",
          "Fix the bigger number first.",
        ],
      },
      { type: "p", text: "I ran my own numbers through this before I built anything. Coverage won. It usually does." },
      { type: "quote", text: "More leads into a leaky phone is a faster way to lose money." },
    ],
    sources: [
      { label: "82% call a competitor: CallRail survey of 1,000 US consumers (2025), via OnCrew", url: "https://oncrew.ai/resources/missed-call-statistics" },
      { label: "69% no callback in 48 hrs: Quo analysis of 16.7M calls", url: "https://quo.com/blog/small-business-callback-statistics" },
    ],
  },
  {
    slug: "fix-missed-calls-in-one-week",
    title: "Fix missed calls in one week, in the right order",
    excerpt:
      "A missed call text back takes 30 minutes to set up. Most owners never do it. Here is the 5 step plan.",
    date: "2026-09-10",
    category: "Voice Agents",
    keyword: "ANSWER",
    body: [
      { type: "p", text: "Your phone rang more times than you know last week. One study of small businesses found 62% of calls went unanswered. Think yours is better? Prove it with the report." },
      { type: "h2", text: "The 5 steps" },
      {
        type: "steps",
        items: [
          "Pull your missed call report. Look at nights and weekends first.",
          "Turn on missed call text back. One automation in GoHighLevel. Setup takes 30 minutes.",
          "Add a voice agent for after hours. It answers, collects the details and books the slot.",
          "Push every call into the CRM. Claude writes the summary. The lead lands with a name, a need and a next step.",
          "Read the transcripts every Friday. Ten minutes. You will find questions your website never answers.",
        ],
      },
      { type: "h2", text: "The order rule" },
      { type: "p", text: "Do step 2 before step 3. Text back takes 30 minutes and saves leads today. Most people wait on the fancy agent while calls ring out all week." },
      { type: "p", text: "This week: pull the missed call report today. The number will bug you enough to finish the rest." },
    ],
    sources: [{ label: "62% unanswered: 411 Locals study of 85 small businesses (2016), via OnCrew", url: "https://oncrew.ai/resources/missed-call-statistics" }],
  },
  {
    slug: "one-recording-content-week",
    title: "One 20 minute recording runs my entire content week",
    excerpt:
      "A post, an email and 3 short clips from one take. Here is the content engine built on n8n and Claude.",
    date: "2026-09-15",
    category: "Content",
    keyword: "ENGINE",
    body: [
      { type: "p", text: "The typical blog post takes 3 hours and 20 minutes to write. Most owners don't have 3 spare hours. So the posting stops for weeks at a time." },
      { type: "p", text: "Here is the part nobody tells you. You already create content all day. Sales calls, meetings, voice notes. Then it all evaporates." },
      { type: "h2", text: "How the build works" },
      {
        type: "steps",
        items: [
          "Record one 20 minute talk on your phone, once a week.",
          "The file drops in a folder and n8n picks it up.",
          "The transcript goes to Claude with one prompt per format.",
          "Out comes a LinkedIn post, an email and 3 clip scripts.",
          "Every draft lands in one review doc. Nothing posts itself.",
          "You edit for 20 minutes and schedule the week.",
        ],
      },
      { type: "list", items: ["Tools: n8n, the Claude API, GoHighLevel for email", "Run cost: under $20 a month"] },
      { type: "quote", text: "Content is not a writing problem. It is a packaging problem. Record once. Package five times." },
    ],
    sources: [
      { label: "3 hrs 20 min per post: Orbit Media blogger survey", url: "https://www.orbitmedia.com/blog/blogging-statistics/" },
      { label: "94% of marketers repurpose: ReferralRock survey", url: "https://referralrock.com/blog/content-repurposing-tips-from-experts/" },
    ],
  },
  {
    slug: "make-less-squeeze-more",
    title: "Making more content is the slowest way to grow",
    excerpt:
      "46% of marketers say repurposing gets better results than making new content. Here is the squeeze framework I run on every idea.",
    date: "2026-09-16",
    category: "Content",
    keyword: "REMIX",
    body: [
      { type: "p", text: "Most owners chase volume. A new post every day, from a blank page. They burn out by week three and go quiet." },
      { type: "p", text: "Most of your audience missed your best post. Posting it again in a new format is not lazy. It is smart." },
      { type: "h2", text: "The squeeze framework" },
      {
        type: "list",
        items: [
          "One idea becomes one long recording.",
          "The recording becomes a post, an email and 3 clips.",
          "The best line becomes a standalone one liner post.",
          "Anything with strong comments gets rebuilt in a new format after 60 days.",
          "Nothing gets made once and buried.",
        ],
      },
      { type: "p", text: "94% of marketers repurpose content. 46% say it gets them the best results, more than making new content (33%). 65% say it is their most cost effective play." },
      { type: "quote", text: "Make less. Squeeze more." },
    ],
    sources: [{ label: "46% / 33% / 65%: ReferralRock content repurposing survey", url: "https://referralrock.com/blog/content-repurposing-tips-from-experts/" }],
  },
  {
    slug: "foreman-change-order",
    title: "Your foreman already told you about the change order",
    excerpt:
      "He just told you in a text you never read. A 2 minute voice note becomes a clean daily log and a money alert for about 2 cents.",
    date: "2026-10-12",
    category: "Operations",
    keyword: "LOG",
    body: [
      { type: "p", text: "Your foreman talks into his phone for two minutes at the end of the day. \"Four framers, eight hours. Owner asked us to move the kitchen wall two feet. Still waiting on the electrical inspector.\"" },
      { type: "p", text: "Ten seconds later a clean daily log lands in your sheet. Your PM gets an email: possible change order, and a delay. Every Friday a draft owner report for each job hits the PM's inbox." },
      { type: "h2", text: "Where the manual version breaks" },
      {
        type: "list",
        items: [
          "Logs get written late or not at all.",
          "Money leaks in the notes. \"Owner asked for X\" gets buried and nobody writes the change order.",
          "RFIs get asked out loud and forgotten.",
          "The Friday report eats the PM's afternoon.",
          "No paper trail when there is a dispute.",
        ],
      },
      { type: "h2", text: "The build" },
      {
        type: "steps",
        items: [
          "Foreman submits a phone form with dictation.",
          "Code checks the input before it costs a token.",
          "Claude turns the notes into a structured log with flags: change order, RFI, safety, delay.",
          "The row goes into Google Sheets. Raw notes are always kept.",
          "Any flag or failure emails the PM right away.",
          "Friday at 2pm Claude drafts the owner report. The PM reviews it. It never auto sends.",
        ],
      },
      { type: "p", text: "Claude cost is about $0.016 per log. Five crews for a year comes to about $21." },
    ],
  },
  {
    slug: "tracker-out-of-date",
    title: "Your project tracker isn't lying. It's just out of date.",
    excerpt:
      "A Monday 7am status email with Red, Yellow, Green for every project. Code does the math. Claude does the words.",
    date: "2026-10-13",
    category: "Operations",
    keyword: "STATUS",
    body: [
      { type: "p", text: "Monday, 7am. Before you open Slack you get one email. Top 3 things you need to know. Every project in Red, Yellow or Green. What's late, what's stuck, what went quiet." },
      { type: "p", text: "You didn't chase anyone." },
      { type: "h2", text: "The trick" },
      { type: "p", text: "Code does all the date math. Claude only writes the words. That's why it never says a task is 3 days late when it's 7. If the AI is down, a facts only report still goes out." },
      { type: "h2", text: "Two ways to run it" },
      {
        type: "list",
        items: [
          "Hands on: a Claude Skill the PM runs on a tracker export or meeting notes.",
          "Hands off: a Google Apps Script on the tracker that runs every Monday, saves a Doc and emails it.",
          "Microsoft shop? Same rules with Excel, an Office Script, Power Automate and Copilot.",
        ],
      },
      { type: "p", text: "AI cost: under $2 a year on the Claude version. About $10 a year on the Copilot version." },
    ],
  },
  {
    slug: "info-inbox-where-leads-die",
    title: "Your info@ inbox is where leads go to die",
    excerpt:
      "An AI that reads every email within 5 minutes, tags it, drafts the reply and logs it. It never hits send.",
    date: "2026-10-14",
    category: "Lead Gen",
    keyword: "INBOX",
    body: [
      { type: "p", text: "Three people can see the shared inbox. Each thinks someone else got it. A quote request lands Friday at 4:55pm and gets read Monday. The angry email is buried between a vendor invoice and three SEO pitches." },
      { type: "h2", text: "What the agent does" },
      {
        type: "steps",
        items: [
          "Every 5 minutes it pulls new mail from the shared inbox.",
          "It tags the email: lead, support, billing, spam.",
          "A reply draft lands in Drafts. A human sends it.",
          "A row goes into a log: who, what they want, deadline, owner.",
          "Angry customer, refund, safety issue or low confidence? A card pops up in Teams.",
        ],
      },
      { type: "h2", text: "Code checks the AI" },
      { type: "p", text: "Strict JSON, hard rules, and a keyword safety net that can only raise urgency. If the AI is down, the email still gets logged and flagged for a human. Nothing is dropped." },
      { type: "p", text: "Cost: about half a cent per email." },
    ],
  },
  {
    slug: "automate-before-you-hire",
    title: "Stop hiring people to do robot work",
    excerpt:
      "Before you hire for a task, run the 4 Pillars Test. If it passes all four, automate it first.",
    date: "2026-06-10",
    category: "Operations",
    keyword: "BLUEPRINT",
    body: [
      { type: "p", text: "Most founders do it backwards. They hire people to do robot work, then wonder why margins are tight." },
      { type: "p", text: "People get sick. People go on vacation. People forget steps when they're tired. A machine does the same steps every time." },
      { type: "h2", text: "The 4 Pillars Test" },
      {
        type: "list",
        items: [
          "Repetitive: is it the same steps every time?",
          "Time suck: does it eat 5+ hours a week?",
          "Error prone: does it break when people get busy?",
          "Scalable ROI: would fixing it grow revenue or cut cost as you grow?",
        ],
      },
      { type: "p", text: "Yes to all 4? Automate it first. Then hire for the stuff that needs a human brain: sales calls, strategy, relationships." },
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}

export function sortedPosts() {
  return [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function readTime(post: Post) {
  const words = post.body
    .map((b) => ("text" in b ? b.text : b.items.join(" ")))
    .join(" ")
    .split(/\s+/).length;
  return `${Math.max(2, Math.round(words / 200))} min read`;
}
