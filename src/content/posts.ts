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
      "80% of sales need 5 or more touches. 44% of people quit after one. Here is the 12 touch machine that never forgets.",
    date: "2026-08-31",
    category: "Sales",
    keyword: "FOLLOW",
    body: [
      { type: "p", text: "80% of sales need 5 or more touches. 44% of people quit after one." },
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
      { type: "list", items: ["Tools: n8n, GoHighLevel, Claude for the personal line", "Build time: 2 days", "Run cost: pennies per lead"] },
      { type: "h2", text: "The stop rule matters most" },
      { type: "p", text: "Bad sequences keep texting people who already replied. One check kills the sequence the second someone answers." },
      { type: "quote", text: "Most sales problems are not skill problems. They are memory problems. Machines remember better than you do." },
    ],
    sources: [{ label: "80% of sales need 5+ follow ups, 44% quit after one: widely cited follow up research" }],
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
      { type: "p", text: "A call with the wrong person costs you 45 minutes. Two a day and you burn 7 hours a week. Nobody pays you for those hours." },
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
      { type: "list", items: ["Tools: n8n, a CRM, the Claude API", "Build time: one weekend"] },
      { type: "h2", text: "Two numbers move fast" },
      { type: "p", text: "Show rate goes up, because the people booking care. Close rate goes up for the same reason." },
      { type: "quote", text: "Chasing everyone is how you stay busy and broke." },
    ],
  },
  {
    slug: "post-call-admin-killer",
    title: "Your 30 minute sales call costs you 75 minutes",
    excerpt:
      "Sales people spend 71% of the week not selling. I automated the whole tail end of a call: notes, CRM, recap, proposal.",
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
    sources: [{ label: "Reps spend about 29% of time selling, 71% on other work: 2026 sales productivity reporting" }],
  },
  {
    slug: "after-hours-phone-agent",
    title: "62% of calls to small businesses go unanswered",
    excerpt:
      "Not the bad businesses. The average ones. Here is the after hours phone agent that answers, qualifies and books.",
    date: "2026-09-08",
    category: "Voice Agents",
    keyword: "PHONE",
    body: [
      { type: "p", text: "A customer calls at 7pm. The phone rings four times and drops to voicemail. Only 6% of callers leave a message. The rest dial the next name." },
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
      { type: "list", items: ["Tools: n8n, GoHighLevel, a voice agent, the Claude API", "Build time: about a week", "Run cost: pennies per minute of talk time"] },
      { type: "h2", text: "The one thing most people get wrong" },
      { type: "p", text: "They make the agent sell. Wrong job. The agent books and routes. Humans close." },
      { type: "quote", text: "Your phone is the front door of your business. Right now yours is locked half the day." },
    ],
    sources: [
      { label: "62% unanswered: 411 Locals study, via OnCrew", url: "https://oncrew.ai/resources/missed-call-statistics" },
      { label: "6% leave a voicemail: YouGov survey, via Quo", url: "https://quo.com/blog/small-business-callback-statistics" },
    ],
  },
  {
    slug: "business-hours-are-the-leak",
    title: "Closed at 5pm is a choice. Your customers never agreed to it.",
    excerpt:
      "41% of online bookings happen after hours. Before you buy more ads, run this 5 line after hours audit.",
    date: "2026-09-09",
    category: "Voice Agents",
    keyword: "NIGHT",
    body: [
      { type: "p", text: "Most owners fix slow months with more ads. More calls come in. More calls hit voicemail. They bought more chances to miss." },
      { type: "p", text: "82% of callers who reach nobody call a competitor next. 69% of missed business calls never get a callback within 48 hours. So the leak sits at the phone, not the ad account." },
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
      { label: "82% call a competitor: CallRail survey, via OnCrew and Quo" },
      { label: "69% no callback in 48 hrs: Quo analysis of 16.7M calls", url: "https://quo.com/blog/small-business-callback-statistics" },
      { label: "41% of online bookings after hours: Jobber data via CallRail" },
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
      { type: "p", text: "Your phone rang more times than you know last week. The average small business misses 62% of its calls. Think yours is better? Prove it with the report." },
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
      { type: "list", items: ["Tools: n8n, the Claude API, GoHighLevel for email", "Build time: a weekend", "Run cost: under $20 a month"] },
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
      "46% of marketers say repurposing beats making new content. Here is the squeeze framework I run on every idea.",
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
      { type: "p", text: "94% of marketers repurpose content. 65% say it is their most cost effective play." },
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
    title: "Your project tracker isn't lying. It's just 11 days out of date.",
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
  {
    slug: "four-pillars-what-to-automate-first",
    title: "The 4 Pillars Test: what to automate first",
    excerpt:
      "Most founders know they should use AI. They just don't know where to start. Here is the 4 question test that picks your first automation.",
    date: "2026-11-27",
    category: "Operations",
    body: [
      { type: "p", text: "Most founders I talk to say the same thing: \"I know I should use AI. I just don't know where to start.\"" },
      { type: "p", text: "So they do one of two things. They buy 6 tools and use none of them. Or they do nothing and keep doing everything by hand." },
      { type: "p", text: "Both cost you money. Here is the simple test I use to pick the first thing to automate." },
      { type: "h2", text: "The 4 Pillars Test" },
      { type: "p", text: "A task is worth automating if it checks all 4 boxes:" },
      {
        type: "steps",
        items: [
          "Repetitive: you or your team do it the same way, over and over.",
          "Time suck: it eats 5+ hours a week.",
          "Error prone: people mess it up when they are tired or rushed.",
          "Scalable ROI: if you did 10x more of it, you would make more money.",
        ],
      },
      { type: "p", text: "If a task hits all 4, automate it first. If it hits 2 or less, leave it alone for now." },
      { type: "h2", text: "Let's run it on an example" },
      { type: "p", text: "Picture a 15 person agency. Every new client gets an onboarding packet. Someone copies info from the sales call into a doc, fills a project board, sends 3 emails, and books a kickoff call." },
      {
        type: "list",
        items: [
          "Repetitive? Yes. Same steps every time.",
          "Time suck? 2 hours per client. 4 new clients a week. That's 8 hours.",
          "Error prone? Yes. Wrong names, missed emails, forgotten kickoff calls.",
          "Scalable ROI? Yes. Faster onboarding means happier clients and room to sign more.",
        ],
      },
      { type: "p", text: "4 for 4. That is your first automation." },
      { type: "p", text: "Now compare that to \"write our brand strategy.\" Not repetitive. Not something you do every week. Keep a human on it." },
      { type: "h2", text: "Do this today" },
      { type: "p", text: "Grab a sheet of paper. Write down every task you or your team did last week that took more than 1 hour. Score each one on the 4 pillars. Circle anything that scores 4." },
      { type: "quote", text: "That list is worth more than any AI tool you could buy." },
    ],
  },
  {
    slug: "leads-going-cold-while-you-sleep",
    title: "Your leads are going cold while you sleep",
    excerpt:
      "Reply to a lead in 5 minutes and your odds of closing jump. Most businesses take hours. Here is the speed to lead system that plugs the leak.",
    date: "2026-11-30",
    category: "Lead Gen",
    body: [
      { type: "p", text: "Here is a number that should bug you. Companies that reply to a new lead within an hour are about 7 times more likely to qualify that lead than companies that wait even one hour longer." },
      { type: "p", text: "Now be honest. How fast does your business reply to a new lead right now?" },
      { type: "p", text: "For most founders I talk to, the answer is \"a few hours.\" Sometimes \"the next day.\" Sometimes \"uh, I'm not sure.\" That gap is money walking out the door." },
      { type: "h2", text: "Why this happens" },
      { type: "p", text: "It's not because your team is lazy. It's because the process is broken:" },
      {
        type: "list",
        items: [
          "The lead lands in a form tool nobody checks.",
          "Someone copies it into the CRM by hand.",
          "Then someone else decides who should call.",
          "Then they look the person up on LinkedIn.",
          "Then they finally write an email.",
        ],
      },
      { type: "p", text: "5 steps. 5 chances for it to sit and go cold." },
      { type: "h2", text: "The fix: a speed to lead system" },
      {
        type: "steps",
        items: [
          "Capture: the lead comes in from your form, ad, or website.",
          "Enrich: AI looks up the company, size, and role in seconds.",
          "Score: it sorts hot leads from tire kickers based on rules you set.",
          "Reply: a personal first email goes out in under 2 minutes, in your voice.",
          "Alert: your sales person gets a ping with a short summary and a link to book a call.",
        ],
      },
      { type: "p", text: "No one copies anything. No lead waits overnight. Your team only spends time on the leads worth calling." },
      { type: "h2", text: "Does it pass the 4 Pillars Test?" },
      { type: "p", text: "Repetitive? Every lead, same steps. Time suck? Easily 5+ hours a week for a busy team. Error prone? Leads get missed all the time. Scalable ROI? More leads in means more deals out, with no new hires. 4 for 4." },
      { type: "h2", text: "Your move" },
      { type: "p", text: "This week, fill out your own contact form like a customer would. Time how long it takes to hear back. If it's longer than 10 minutes, you have a leak." },
      { type: "quote", text: "Speed is the cheapest sales edge you will ever buy." },
    ],
    sources: [{ label: "7x more likely to qualify a lead when replying within an hour: Harvard Business Review, \"The Short Life of Online Sales Leads\" (2011)", url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" }],
  },
  {
    slug: "stop-paying-smart-people-to-copy-paste",
    title: "Stop paying smart people to copy and paste",
    excerpt:
      "PDF to spreadsheet. Email to CRM. Call to proposal. Here are 3 document jobs AI can take off your team's plate this month.",
    date: "2026-12-01",
    category: "Operations",
    body: [
      { type: "p", text: "Quick question. How many hours did your team spend last week copying info from one place to another?" },
      { type: "p", text: "From a PDF into a spreadsheet. From an email into a CRM. From a call recording into a proposal. From a client form into a contract." },
      { type: "p", text: "If you run a services business, I bet it's more than you think. Even 2 hours a day per person adds up to a whole extra hire on a 10 person team." },
      { type: "h2", text: "You hired smart people. Let them do smart work." },
      { type: "p", text: "Your best people should be talking to clients, solving problems, and growing the business. Not retyping invoice numbers." },
      { type: "p", text: "This is where AI is actually good right now. Not magic. Just very good at reading messy documents and putting the right info in the right place." },
      { type: "h2", text: "3 document jobs AI can take off your plate" },
      {
        type: "steps",
        items: [
          "Proposals: feed in your sales call notes. AI drafts the proposal in your format with the right scope and price. Your team reviews and sends. 2 hours becomes 15 minutes.",
          "Intake and onboarding: a client sends documents. AI reads them, pulls the key details, and fills your systems. No more \"can you resend that?\" emails.",
          "Reports: weekly client reports pull from 4 tools and take a whole afternoon. AI pulls the numbers, writes the summary, and drops it in a doc for a quick check.",
        ],
      },
      { type: "h2", text: "The rule I follow" },
      { type: "quote", text: "AI does the first 80%. A human checks the last 20%." },
      { type: "p", text: "That's how you get the speed without the mistakes. You still own the quality. You just stop paying for the boring part." },
      { type: "h2", text: "Try this" },
      { type: "p", text: "Ask your team one question at your next meeting: \"What do you copy and paste the most?\" Write down every answer. Pick the one that eats the most hours. Run it through the 4 Pillars Test: repetitive, 5+ hours a week, error prone, scalable ROI." },
      { type: "p", text: "If it passes, that's your next automation." },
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
