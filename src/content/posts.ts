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
  /** AEO: <title> phrased the way people search. Falls back to `title`. */
  seoTitle?: string;
  /** AEO: the question this post answers, shown as the "Short answer" heading. */
  question?: string;
  /** AEO: 40 to 60 word direct answer, shown at the top and quotable on its own. */
  answer?: string;
  /** AEO: short Q and A at the end, also marked up as FAQPage schema. */
  faqs?: { q: string; a: string }[];
  /** Date of the last real content change (YYYY-MM-DD). */
  updated?: string;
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
    slug: "what-to-automate-first",
    seoTitle: "What Should I Automate First? The 4 Pillars Starter Guide",
    question: "What should a small business automate first?",
    answer:
      "Automate the task that costs you the most, not the one that annoys you most. Run every task through the 4 Pillars Test: repetitive, 5 or more hours a week, error prone, and grows with your business. The task with 4 yeses and the most hours is your first automation.",
    faqs: [
      { q: "How do I know what a task costs me?", a: "Multiply the hours it takes each week by 52, then by $50. 10 hours a week comes to about $26,000 a year. Your real hourly number may be higher." },
      { q: "What if a task only passes 2 or 3 of the 4 Pillars?", a: "Leave it alone for now. Write the process down and come back to it when it grows." },
      { q: "Do I need to write down my process before I automate it?", a: "Yes. You cannot automate a process that lives in your head. Write it in 5 lines: trigger, input, steps, output, and who checks it." },
      { q: "What do I need for the starter builds?", a: "A free Google account and a paid Claude plan. Each build takes about an afternoon." },
    ],
    updated: "2026-12-17",
    title: "What to automate first: the 4 Pillars starter guide",
    excerpt:
      "Most owners automate what annoys them, not what costs them. Find your first automation, see what it costs you each year, and build a fix with Claude this week.",
    date: "2026-12-17",
    category: "Operations",
    keyword: "PILLARS",
    body: [
      { type: "h2", text: "The mistake: fixing what annoys you" },
      { type: "p", text: "Most business owners automate the wrong thing first. They pick the task that annoys them most. Not the task that costs them the most." },
      { type: "p", text: "Spending $3K to save 20 minutes a week is the most common automation mistake." },
      { type: "p", text: "Here is why it happens. The annoying task is loud. You feel it every time. The costly task is quiet. It hides inside a normal day. Copying leads from a form into a spreadsheet. Chasing the same follow-up emails. Typing the same answers to the same questions." },
      { type: "p", text: "Nobody sees that time as wasted. It shows up as \"we need to hire.\" So change the question. Stop asking \"what do I hate doing?\" Start asking \"what costs me the most?\"" },
      { type: "h2", text: "The 4 Pillars test" },
      { type: "p", text: "This is the test I run before I build any automation. It takes 2 minutes. Grab a pen." },
      {
        type: "steps",
        items: [
          "Write down every task your team did last week that felt like groundhog day.",
          "Next to each one, write how many hours it took. Be honest.",
          "Cross off anything under 5 hours a week. Not worth it yet.",
          "Circle anything where a mistake costs you a customer or money.",
          "Ask: if we doubled sales, would this task double too?",
        ],
      },
      { type: "p", text: "Now score each task against the 4 Pillars:" },
      {
        type: "list",
        items: [
          "Repetitive: same steps, every single time.",
          "Time-suck: it eats 5+ hours a week across your team.",
          "Error-prone: it breaks when a human gets tired, and mistakes cost you.",
          "Scalable ROI: it grows as you grow. Fix it once and it pays you back at more volume.",
        ],
      },
      { type: "p", text: "4 yeses = automate it now. Fewer = leave it alone for now. Your first automation is the task with 4 yeses and the most hours. If two tie, pick the one where mistakes cost more." },
      { type: "quote", text: "Most teams find 1 or 2 tasks that pass all 4. Those 1 or 2 tasks are usually worth more than every other tool you pay for." },
      { type: "h2", text: "The hours math" },
      { type: "p", text: "10 hours a week does not sound like much. Do the math: hours a week x 52 x $50 = what the task costs you a year." },
      {
        type: "list",
        items: [
          "5 hours a week: about $1,083 a month, $13,000 a year.",
          "10 hours a week: about $2,167 a month, $26,000 a year.",
          "15 hours a week: about $3,250 a month, $39,000 a year.",
          "20 hours a week: about $4,333 a month, $52,000 a year.",
        ],
      },
      { type: "p", text: "Why $50 an hour? It is a safe, low number. Your real number may be higher. Now you know what doing nothing costs. Any fix that costs less than that number pays you back inside a year." },
      { type: "h2", text: "Write it down first" },
      { type: "p", text: "Most businesses do not have an AI problem. They have a \"nobody wrote it down\" problem. You cannot automate a process that lives in your head. So write the task down in 5 lines." },
      {
        type: "steps",
        items: [
          "Trigger: what starts it? Example: someone fills out the contact form on your website.",
          "Input: what information comes in, and from where? Example: name, email, phone, and what they need.",
          "Steps: what do you do with it, in order? Example: copy it into the lead sheet, send a reply, tell the owner.",
          "Output: what is the finished result, and where does it go? Example: a new row in the sheet, a reply in their inbox, an alert to the owner.",
          "Owner and check: who does it now, and how do you know it worked? Example: the owner does it by hand and checks the sheet each morning.",
        ],
      },
      { type: "p", text: "If you cannot fill in all 5 lines, you are not ready to automate that task yet. Fill in the lines first. That alone fixes half the mess." },
      { type: "h2", text: "Build 1: Claude sorts your new leads" },
      { type: "p", text: "These are small versions of systems I built for my own business. Each one runs on Claude. You need a free Google account and a paid Claude plan (Pro or higher). Each one takes about an afternoon, and each one builds on the last." },
      {
        type: "steps",
        items: [
          "Make a Google Form. Ask for name, email, phone, and \"What do you need help with?\"",
          "Open the Responses tab and click Link to Sheets. Name the sheet Leads. Every answer now lands in a new row by itself.",
          "In Claude, connect Google Drive (Customize, then Connectors). That lets Claude read your Leads sheet.",
          "In Claude Cowork, click Scheduled, then New task, then Set up manually. Name it \"New lead check\" and set it to run hourly. Paste this prompt: \"Open my Google Sheet called Leads. Find the rows added since your last run. For each new lead, give me their name, what they need in one line, and a score: hot, warm, or cold. Hot means they named a clear need and a timeline. List hot leads first.\"",
          "Test it. Fill out the form yourself, then run the task once by hand. Check that Claude found your test lead.",
        ],
      },
      { type: "p", text: "What you get back: no more copying. Every new lead gets read and sorted for you, hot ones on top." },
      { type: "h2", text: "Build 2: Claude writes your lead replies" },
      { type: "p", text: "Slow replies lose leads. The first business to answer usually wins the job, and most businesses take hours. This build adds a reply to the task from Build 1." },
      {
        type: "steps",
        items: [
          "In Claude, connect Gmail (Customize, then Connectors).",
          "Open your \"New lead check\" task and add this to the end of the prompt: \"Then, for each new lead, write a short, friendly reply from me. Use their first name and mention what they asked for. Say I will reach out within one business day. Save each reply as a draft in my Gmail. Do not send it.\"",
          "Run the task once by hand. Open your Gmail drafts and read the reply to your test lead.",
          "After each run, open your drafts, read each reply, and hit send.",
        ],
      },
      { type: "p", text: "Claude checks once an hour, so most leads hear from you within the hour. That still beats the hours most businesses take. What you get back: every lead gets a personal reply written just for them. You read it and hit send." },
      { type: "h2", text: "Build 3: Claude runs your follow-ups" },
      { type: "p", text: "Most deals take more than one touch. Most people stop after one or two. Nobody quits on purpose. They get busy and forget." },
      {
        type: "steps",
        items: [
          "Add 2 columns to your Leads sheet: Last contact and Status. Fill in Last contact each time you email a lead. Set Status to Replied when they answer.",
          "In Claude Cowork, make a second scheduled task. Name it \"Follow-up check\" and set it to run on weekdays. Paste this prompt: \"Open my Google Sheet called Leads. Find every lead where Status is not Replied and Last contact was 3 or more days ago. Search my Gmail for a reply from each one. If they replied, tell me so I can update the sheet. If not, write a short follow-up from me that adds one helpful new point, and save it as a draft in my Gmail. Do not send it. Then give me the list.\"",
          "Run it once by hand. Check the list and the drafts.",
          "Each morning, read the drafts, send them, and update Last contact.",
        ],
      },
      { type: "p", text: "What you get back: no lead falls through the cracks because someone forgot." },
      { type: "h2", text: "When to get help" },
      { type: "p", text: "Do it yourself when the task is small, the steps are simple, and a mistake will not cost you a customer. Get help when the task touches money or customers, when your tools need to talk to each other, or when your time is worth more than the build." },
      {
        type: "list",
        items: [
          "First automation: one done-for-you automation that kills your worst repetitive task, a simple walkthrough so you understand it, and a short list of what to automate next. Fits when one task passes all 4 Pillars. At 5 hours a week, that is about $13,000 a year of time.",
          "Business workflow: a full workflow built around your biggest bottleneck, your tools wired together so they finally talk to each other, and handoff and training so your team owns it. Fits when your tools are messy or do not connect. At 10 hours a week, that is about $26,000 a year of time.",
          "Complete system: a complete automation system across your core workflows, with every tool connected into one flow you can see and control. Fits when manual work is a tax on growth across leads, delivery and operations. At 20 hours a week, that is about $52,000 a year of time.",
        ],
      },
      { type: "p", text: "These are not promises. They are the math at $50 an hour. Your real hours decide your real number." },
      { type: "h2", text: "Want help with your first build?" },
      { type: "p", text: "Got a question, or want to talk through which build fits your business? Reach out at unmesh.gohel@versatileaisolutions.com or book a call below. I read every message." },
    ],
  },
  {
    slug: "follow-up-machine",
    seoTitle: "How Many Times Should You Follow Up With a Lead? The 5 Touch System",
    question: "How many times should you follow up with a sales lead?",
    answer:
      "Plan on 5 touches over 14 days: day 0, 2, 5, 9 and 14. Most people stop after one or two because they forget, not because the lead said no. Automate the sequence in your CRM so it never forgets, and stop it the moment the lead replies on any channel.",
    faqs: [
      { q: "What is the best follow up schedule for leads?", a: "Day 0 with a text in under 60 seconds and an email, then day 2, 5, 9 and 14. No reply by day 14 moves the lead to a 90 day nurture track." },
      { q: "How do I stop automated follow ups from annoying people?", a: "Add one stop rule: a reply on any channel ends the sequence right away. Bad sequences keep texting people who already answered." },
      { q: "What tools do I need to automate follow up?", a: "A CRM like GoHighLevel, an automation tool like n8n, and an AI model like Claude to write the personal line. Run cost is pennies per lead." },
    ],
    updated: "2026-12-07",
    title: "Sales dies at follow up number two",
    excerpt:
      "Most deals need more than one follow up. Most people stop after one or two. Here is the 5 touch machine that never forgets.",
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
      { type: "p", text: "Write once. Runs forever. 5 touches. Zero reminders. Zero sticky notes." },
      { type: "list", items: ["Tools: n8n, GoHighLevel, Claude for the personal line", "Run cost: pennies per lead"] },
      { type: "h2", text: "The stop rule matters most" },
      { type: "p", text: "Bad sequences keep texting people who already replied. One check kills the sequence the second someone answers." },
      { type: "quote", text: "Most sales problems are not skill problems. They are memory problems. Machines remember better than you do." },
    ],
  },
  {
    slug: "qualify-before-the-call",
    seoTitle: "How to Qualify Leads Before a Sales Call With AI Lead Scoring",
    question: "How do you qualify leads before they book a sales call?",
    answer:
      "Put a scoring step in front of your calendar. AI reads each form or email and scores company size, role, budget signal and urgency from 0 to 10. Leads that score 7 or higher get a booking link. Lower scores get a useful resource and a nurture track, so no lead is thrown away.",
    faqs: [
      { q: "What should an AI lead score look at?", a: "Company size, the person's role, any budget signal and how urgent the need is. Each one scores 0 to 10, and the reason behind every score is logged." },
      { q: "What happens to leads that score low?", a: "They get a resource and go to a slower nurture track instead of your calendar. Nobody gets thrown away." },
      { q: "Does lead scoring improve show rates?", a: "It tends to, because the people who book are the ones who care. Close rate usually moves for the same reason." },
    ],
    updated: "2026-12-07",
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
    seoTitle: "How to Automate Sales Call Notes, CRM Updates and Follow Up Emails",
    question: "How do you automate the admin after a sales call?",
    answer:
      "Send the call recording to AI the moment the meeting ends. It writes the summary, pain points and next steps, updates the CRM, drafts a recap email in your voice and starts a proposal from what was said. You review and hit send. 45 minutes of typing becomes about 4 minutes of review.",
    faqs: [
      { q: "How much time do sales reps spend on admin?", a: "Salesforce's 2024 State of Sales report found reps spend about 70% of their time on work that is not selling." },
      { q: "Does the AI send the recap email for me?", a: "No. It drafts the recap and the proposal. Nothing goes out without your eyes on it." },
      { q: "How many hours can this save?", a: "At 20 calls a month with 45 minutes of admin each, that is 15 hours. Automation takes back about 13 of them." },
    ],
    updated: "2026-12-07",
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
    seoTitle: "AI Answering Service for Small Business: Stop Losing After Hours Calls",
    question: "How can a small business answer calls after hours?",
    answer:
      "Use an AI voice agent. When a call rings out or comes in after hours, it picks up, asks for the name, job, address and urgency, books a slot on your calendar and logs a summary in your CRM. The caller gets a confirmation text before hanging up. It books. Your people close.",
    faqs: [
      { q: "How many small business calls go unanswered?", a: "In one study of 85 small businesses, 62% of calls went unanswered (411 Locals, 2016)." },
      { q: "What do callers do when nobody answers?", a: "In a 2025 CallRail survey of 1,000 US consumers, 58% said they hang up without leaving a voicemail, and 82% said they call a competitor." },
      { q: "Should the AI voice agent try to sell?", a: "No. Its job is to answer, collect details and book. Humans close." },
    ],
    updated: "2026-12-07",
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
    seoTitle: "After Hours Call Audit: Find the Leads You Lose After 5pm",
    question: "How do you find out how many leads you lose after hours?",
    answer:
      "Run a 5 line audit. Pull last month's call log, count the calls outside business hours, count how many reached a person or an agent, multiply the missed ones by your average job value, and put that total next to your monthly ad spend. Fix the bigger number first.",
    faqs: [
      { q: "Should I buy more ads or fix missed calls first?", a: "Fix missed calls first if the after hours number is bigger. More ads into a phone that does not answer just buys more chances to miss." },
      { q: "How many missed calls get a callback?", a: "A Quo analysis of 16.7 million calls found 69% of missed business calls never got a callback within 48 hours." },
    ],
    updated: "2026-12-07",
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
    seoTitle: "How to Fix Missed Calls in One Week: A 5 Step Plan",
    question: "How do you stop missing business calls?",
    answer:
      "Do it in this order. Pull your missed call report, then turn on missed call text back (about 30 minutes in GoHighLevel). Next add an AI voice agent for after hours, push every call into your CRM with an AI summary, and read the transcripts every Friday for 10 minutes.",
    faqs: [
      { q: "What is missed call text back?", a: "An automation that texts the caller right after a missed call so the lead does not go cold. It takes about 30 minutes to set up in GoHighLevel." },
      { q: "Should I set up text back or a voice agent first?", a: "Text back first. It saves leads the same day. Most people wait on the fancy agent while calls ring out all week." },
    ],
    updated: "2026-12-07",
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
    seoTitle: "How to Repurpose One Recording Into a Week of Content With AI",
    question: "How do you turn one recording into a week of content?",
    answer:
      "Record one 20 minute talk a week on your phone. An automation picks up the file, sends the transcript to AI with one prompt per format, and returns a LinkedIn post, an email and 3 short clip scripts. Every draft lands in one review doc. You edit for 20 minutes and schedule the week.",
    faqs: [
      { q: "How long does it take to write a blog post?", a: "About 3 hours and 20 minutes on average, according to Orbit Media's blogger survey." },
      { q: "Does the content post automatically?", a: "No. Drafts land in one review doc and nothing posts without your OK." },
      { q: "What does a content engine cost to run?", a: "Under $20 a month using n8n, the Claude API and GoHighLevel for email." },
    ],
    updated: "2026-12-07",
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
    seoTitle: "Content Repurposing Strategy: Why Making Less Content Grows Faster",
    question: "Is repurposing content better than creating new content?",
    answer:
      "For most owners, yes. In a ReferralRock survey, 46% of marketers said repurposing gets better results than making new content, versus 33% for new. Turn one idea into one long recording, cut it into a post, an email and clips, and rebuild your best performers in a new format after 60 days.",
    faqs: [
      { q: "How many marketers repurpose content?", a: "94% of marketers repurpose content, and 65% say it is their most cost effective play (ReferralRock survey)." },
      { q: "When should I repost old content?", a: "Anything that got strong comments can be rebuilt in a new format after about 60 days. Most of your audience missed it the first time." },
    ],
    updated: "2026-12-07",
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
    seoTitle: "AI Construction Daily Logs: Catch Change Orders From a Voice Note",
    question: "How can contractors use AI for daily logs?",
    answer:
      "The foreman records a 2 minute voice note at the end of the day. AI turns it into a structured daily log in Google Sheets and flags change orders, RFIs, safety issues and delays. Any flag emails the PM right away, and a draft owner report is ready each Friday. AI cost is about 1.6 cents per log.",
    faqs: [
      { q: "What does AI catch in a foreman's notes?", a: "Change orders, RFIs, safety issues and delays. A note like \"owner asked us to move the wall\" becomes a flag instead of getting buried." },
      { q: "Does the owner report send itself?", a: "No. AI drafts it Friday at 2pm and the PM reviews it before it goes anywhere." },
      { q: "How much does AI daily logging cost?", a: "About $0.016 per log. Five crews for a year comes to about $21." },
    ],
    updated: "2026-12-07",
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
    seoTitle: "How to Automate Weekly Project Status Reports (Red, Yellow, Green)",
    question: "How do you automate weekly project status reports?",
    answer:
      "Have a script read your project tracker every Monday before anyone logs in. Code does the date math and sets each project to Red, Yellow or Green. AI writes the summary: the top 3 things to know, plus what is late, stuck or quiet. One email lands by 7am. If the AI is down, a facts only report still goes out.",
    faqs: [
      { q: "Why should code, not AI, do the date math?", a: "So the report is never wrong about dates. AI writes the words, code does the math, and a task is never called 3 days late when it is 7." },
      { q: "Does it work on Microsoft 365?", a: "Yes. Same rules with Excel, an Office Script, Power Automate and Copilot. On Google it runs on Sheets, Apps Script and Claude." },
      { q: "What does it cost to run?", a: "Under $2 a year in AI cost on the Claude version and about $10 a year on the Copilot version." },
    ],
    updated: "2026-12-07",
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
    seoTitle: "AI Email Triage for a Shared info@ Inbox: Tag, Draft and Log Every Email",
    question: "How do you stop leads getting lost in a shared inbox?",
    answer:
      "Put an AI agent on the inbox. Every 5 minutes it pulls new mail, tags each email as a lead, support, billing or spam, drafts a reply for a human to send, and logs who wrote, what they want, the deadline and the owner. Urgent or unclear emails get flagged in Teams right away.",
    faqs: [
      { q: "Does the AI reply to emails on its own?", a: "No. It drafts the reply and a human sends it." },
      { q: "What does AI email triage cost?", a: "About half a cent per email in our tested build." },
      { q: "What if the AI is down?", a: "The email still gets logged and flagged for a human. Nothing is dropped." },
    ],
    updated: "2026-12-07",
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
    seoTitle: "Should I Hire or Automate? The 4 Pillars Test",
    question: "Should you hire someone or automate the task?",
    answer:
      "Run the 4 Pillars Test. If a task repeats the same steps, eats 5 or more hours a week, breaks when people get busy, and would grow revenue or cut cost as you scale, automate it first. Then hire for work that needs a human brain, like sales calls, strategy and relationships.",
    faqs: [
      { q: "What tasks should a small business automate first?", a: "Ones that pass all 4 pillars: repetitive, a time suck, error prone and scalable. Lead follow up, missed calls, inbox triage, status reports and content repurposing usually pass." },
      { q: "What should I still hire people for?", a: "Work that needs judgment and relationships: sales calls, strategy, and taking care of key clients." },
    ],
    updated: "2026-12-07",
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
