/**
 * Service pages (/services/[slug]). One page per service in SERVICES, written answer-first
 * for search engines and AI answer engines (ChatGPT, Perplexity, Google AI Overviews):
 * - `question` + `answer`: the question the page answers and a 40 to 60 word direct answer.
 * - `steps`: how it works, also marked up as HowTo schema.
 * - `faqs`: short Q and A, also marked up as FAQPage schema.
 *
 * Rules: plain words, no em-dashes, no client claims, stats only with a source,
 * follow ups are 5 touches (Day 0, 2, 5, 9, 14), no compliance claims (HIPAA etc).
 * Prices come from OFFERS in services.ts so they stay in one place.
 */
import type { Faq } from "@/content/faq";

export type TierId = "starter" | "workflow" | "system";

export type ServiceDetail = {
  /** Matches SERVICES[].id */
  id: string;
  /** What people call it, used in headings: "How {term} works". */
  term: string;
  /** <title> text. Leads with the term people search for. */
  seoTitle: string;
  metaDescription: string;
  /** The question this page answers, shown as the first H2. */
  question: string;
  /** 40 to 60 words. Quotable on its own. */
  answer: string;
  whoFor: string[];
  steps: string[];
  connects: string[];
  /** Usual build size, maps to OFFERS. */
  tier: TierId;
  /** One line on scope and when a smaller or bigger build fits. */
  scopeNote: string;
  /** Example payback math. Always labeled as an example on the page. */
  math: string;
  stats?: { text: string; source: string; url: string }[];
  faqs: Faq[];
  relatedPosts: string[];
};

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    id: "speed-to-lead",
    term: "speed to lead automation",
    seoTitle: "Speed to Lead Automation: Answer Every Lead in Under a Minute",
    metaDescription:
      "Speed to lead automation replies to every new lead by text and email in under a minute, scores them, books the call and follows up 5 times. Built on your CRM.",
    question: "What is speed to lead automation?",
    answer:
      "Speed to lead automation answers every new lead by text and email in under a minute, day or night. It scores the lead, books a call on your calendar, and follows up 5 times over 14 days until they reply. Versatile AI builds it on the CRM you already use, like GoHighLevel.",
    whoFor: [
      "You pay for leads from ads, forms or referrals, and some wait hours for a reply.",
      "Follow up depends on someone remembering to do it.",
      "Your calendar fills with calls that were never a fit.",
    ],
    steps: [
      "A new lead lands in your CRM from a form, ad, chat or email.",
      "Within 60 seconds they get a text, then an email, written for them.",
      "AI reads what they wrote and scores fit and urgency, with the reason logged.",
      "Good fits get a link to book a call. Weak fits go to a slower nurture track.",
      "If there is no reply, follow ups go out on day 2, 5, 9 and 14.",
      "A reply on any channel stops the sequence right away.",
    ],
    connects: ["GoHighLevel or your CRM", "Website forms and ad lead forms", "Your calendar", "Text and email", "Claude or ChatGPT"],
    tier: "workflow",
    scopeNote:
      "Most speed to lead systems are a Business Workflow build. Missed call text back on its own fits a Quick Win.",
    math:
      "Say you get 40 leads a month, close 1 in 10, and a job is worth $3,000. If faster replies and steady follow up win back just 1 extra deal a quarter, that is $12,000 a year.",
    faqs: [
      {
        q: "How fast should a business reply to a new lead?",
        a: "As fast as you can, ideally within minutes. A lead who waits often books with whoever answered first. A speed to lead system replies in under a minute, even at night and on weekends.",
      },
      {
        q: "How many times should you follow up with a lead?",
        a: "Our builds send 5 touches over 14 days: day 0, 2, 5, 9 and 14. Most people stop after one or two. If there is still no reply, the lead moves to a slower nurture track instead of being dropped.",
        link: { href: "/blog/follow-up-machine", label: "Read: the 5 touch follow up machine" },
      },
      {
        q: "Will it keep texting someone who already replied?",
        a: "No. A reply on any channel stops the sequence. That one check is what keeps automated follow up from feeling spammy.",
      },
      {
        q: "Is it OK to text leads automatically?",
        a: "Yes, when the lead opted in on your form and your number is registered for business texting (A2P 10DLC in the US). We set up the opt in wording and stop rules as part of the build.",
      },
    ],
    relatedPosts: ["follow-up-machine", "qualify-before-the-call", "post-call-admin-killer"],
  },
  {
    id: "voice-agents",
    term: "an AI voice agent",
    seoTitle: "AI Voice Agent for Small Business: Answer Calls 24/7",
    metaDescription:
      "An AI voice agent answers your business phone after hours or when lines are busy, asks your questions, books the job and logs the call in your CRM.",
    question: "What is an AI voice agent for a small business?",
    answer:
      "An AI voice agent answers your business phone when nobody else can. It picks up after hours or when lines are busy, asks the caller your questions, books the job on your calendar and logs a summary in your CRM. It books and routes. Your people still do the selling.",
    whoFor: [
      "Calls ring out after 5pm, on weekends or while your team is on a job.",
      "You spend on ads, but the phone is where leads get lost.",
      "Your front desk is swamped with the same questions every day.",
    ],
    steps: [
      "A call rings out or comes in after hours.",
      "The voice agent picks up like a helpful front desk.",
      "It asks for the name, the job, the address and how urgent it is.",
      "It books a slot straight onto your calendar.",
      "AI writes a summary and logs the call in your CRM.",
      "The caller gets a confirmation text before the call ends.",
    ],
    connects: ["Your business phone number", "Your calendar", "GoHighLevel or your CRM", "Text messaging", "Claude or ChatGPT"],
    tier: "workflow",
    scopeNote:
      "A full voice agent is usually a Business Workflow build. Missed call text back, the first step, fits a Quick Win.",
    math:
      "Say you miss 20 calls a month after hours and 1 in 5 would have booked a $500 job. That is $2,000 a month walking to a competitor, or $24,000 a year.",
    stats: [
      {
        text: "In one study of 85 small businesses, 62% of calls went unanswered.",
        source: "411 Locals (2016), via OnCrew",
        url: "https://oncrew.ai/resources/missed-call-statistics",
      },
      {
        text: "58% of callers hang up without leaving a voicemail, and 82% say they call a competitor.",
        source: "CallRail survey of 1,000 US consumers (2025), via OnCrew",
        url: "https://oncrew.ai/resources/missed-call-statistics",
      },
    ],
    faqs: [
      {
        q: "Can an AI really answer my business phone?",
        a: "Yes. It picks up, asks your qualifying questions, books the slot and logs a summary in your CRM. It works best for booking and routing. Closing the sale stays with your people.",
      },
      {
        q: "Should I start with a voice agent or missed call text back?",
        a: "Start with missed call text back. It takes about 30 minutes to set up and saves leads the same day. Add the voice agent after that.",
        link: { href: "/blog/fix-missed-calls-in-one-week", label: "Read: fix missed calls in one week" },
      },
      {
        q: "What does an AI voice agent cost to run?",
        a: "After the build, running cost is pennies per minute of talk time. You pay the voice and AI tools directly, in your own accounts.",
      },
      {
        q: "What is the most common mistake with AI phone agents?",
        a: "Making the agent sell. Its job is to answer, collect the details and book. Humans close.",
      },
    ],
    relatedPosts: ["after-hours-phone-agent", "business-hours-are-the-leak", "fix-missed-calls-in-one-week"],
  },
  {
    id: "prospecting",
    term: "an AI prospecting engine",
    seoTitle: "AI Prospecting Engine: A Fresh List of Buyers Every Week",
    metaDescription:
      "An AI prospecting engine finds companies that fit your buyer, filters out bad fits, says why, and drafts a personal first email for each one. You review and send.",
    question: "What is an AI prospecting engine?",
    answer:
      "An AI prospecting engine builds you a fresh list of companies that fit your buyer every week. It finds them, scores each one and says why, filters out bad fits, and drafts a personal first email for each good one. You review and send. It replaces the day a week spent building lists by hand.",
    whoFor: [
      "You sell B2B and outbound is part of how you grow.",
      "Someone spends a day a week building lead lists, and most of the list is junk.",
      "Your first emails are generic because there is no time to research each company.",
    ],
    steps: [
      "We write down your buyer: industry, size, location and buying signals.",
      "Every week the engine pulls companies that match from public business data.",
      "AI scores each company and writes the reason in one line.",
      "Bad fits get filtered out before you ever see them.",
      "A personal first email is drafted for each good fit.",
      "The list lands in your CRM or a sheet for you to review and send.",
    ],
    connects: ["Clay or Google business listings data", "Google Sheets or your CRM", "Gmail or Outlook", "Claude or ChatGPT"],
    tier: "workflow",
    scopeNote:
      "A weekly engine is usually a Business Workflow build. A one time list for a single market can fit a Quick Win.",
    math:
      "If list building takes 8 hours a week at $40 an hour, that is $16,640 a year of someone's time, before you count the junk leads.",
    faqs: [
      {
        q: "Is cold email legal in the US?",
        a: "Yes, B2B cold email is allowed under the CAN-SPAM Act if you use a real sender name, an honest subject line, your business address and an easy way to opt out. We build those into every template.",
      },
      {
        q: "Does the AI send the emails for me?",
        a: "By default, no. It drafts a personal first email for each company and you review and send. You can choose to automate sending later.",
      },
      {
        q: "How is this different from buying a lead list?",
        a: "A bought list is the same for everyone and goes stale. The engine finds companies that match your buyer each week, scores them, and tells you why each one made the list.",
      },
    ],
    relatedPosts: ["qualify-before-the-call", "follow-up-machine"],
  },
  {
    id: "inbox",
    term: "AI inbox triage",
    seoTitle: "AI Email Triage for Shared Inboxes: Tag, Draft and Log Every Email",
    metaDescription:
      "An AI inbox agent reads every email to info@ within 5 minutes, tags it, drafts the reply and logs it. A human hits send. Works on Microsoft 365 or Google.",
    question: "How can AI manage a shared inbox like info@?",
    answer:
      "An AI inbox agent reads every email that hits your shared inbox within 5 minutes. It tags each one as a lead, support, billing or spam, drafts a reply for a human to send, and logs who wrote, what they want and who owns it. Urgent emails get flagged right away.",
    whoFor: [
      "Several people can see info@ and each thinks someone else got it.",
      "Quote requests sit over the weekend.",
      "Your team reads paperwork to pull out dates, amounts and names by hand.",
    ],
    steps: [
      "Every 5 minutes the agent pulls new mail from the shared inbox.",
      "It tags the email: lead, support, billing or spam.",
      "A reply draft lands in Drafts. A human reviews and sends it.",
      "A row goes into a log: who, what they want, deadline and owner.",
      "Angry customers, refunds, safety issues or low confidence get flagged in Teams or Slack.",
      "If the AI is down, the email is still logged and flagged for a human.",
    ],
    connects: ["Microsoft 365 or Google Workspace", "Teams or Slack", "Your CRM or a log sheet", "Claude, ChatGPT or Microsoft Foundry"],
    tier: "workflow",
    scopeNote:
      "Inbox triage is usually a Business Workflow build. Adding document reading for invoices or forms can grow it into a Complete System.",
    math:
      "If two people spend 45 minutes a day each sorting the inbox, that is about 7.5 hours a week. At $35 an hour, about $13,650 a year.",
    faqs: [
      {
        q: "Will the AI send replies on its own?",
        a: "No. Our inbox agent drafts the reply and a human hits send. That is a hard rule in the build.",
      },
      {
        q: "What does AI email triage cost to run?",
        a: "In our tested build, AI cost is about half a cent per email.",
      },
      {
        q: "What happens if the AI gets it wrong?",
        a: "Code checks the AI. Answers must follow a strict format, and a keyword safety net can only raise urgency, never lower it. Anything the AI is unsure about goes to a human.",
      },
    ],
    relatedPosts: ["info-inbox-where-leads-die", "post-call-admin-killer"],
  },
  {
    id: "ops-reporting",
    term: "automated status reporting",
    seoTitle: "Automated Project Status Reports: Red, Yellow, Green Every Monday",
    metaDescription:
      "An automated status report emails you every project in Red, Yellow or Green by 7am Monday, with what is late, stuck or quiet. Works on Google or Microsoft 365.",
    question: "How do you automate project status reports?",
    answer:
      "You connect your project tracker to a script that runs every Monday morning. Code does the date math and marks each project Red, Yellow or Green. AI writes the plain English summary: what is late, what is stuck and what went quiet. One email lands by 7am, with no chasing.",
    whoFor: [
      "PMs lose hours every week building status reports.",
      "The tracker is always a little out of date.",
      "You find out a project is late when the client calls.",
    ],
    steps: [
      "Your tracker stays where it is: Google Sheets, Excel or your PM tool.",
      "Every Monday a script reads it before anyone logs in.",
      "Code checks due dates, owners and last updates and sets Red, Yellow or Green.",
      "AI writes the summary in plain English, with the top 3 things to know.",
      "One email with every project lands by 7am and a copy is saved as a Doc.",
      "If the AI is down, a facts only report still goes out.",
    ],
    connects: ["Google Sheets and Apps Script", "Excel, Office Scripts and Power Automate", "Gmail or Outlook", "Claude or Copilot"],
    tier: "workflow",
    scopeNote:
      "A Claude Skill your PM runs by hand fits a Quick Win. The hands off Monday email is a Business Workflow build.",
    math:
      "If 2 PMs spend 3 hours a week on status reports at $50 an hour, that is $15,600 a year. AI cost to run it is $2 to $10 a year.",
    faqs: [
      {
        q: "Can AI get dates wrong in a status report?",
        a: "It can, which is why code does all the date math and AI only writes the words. That way a task is never called 3 days late when it is 7.",
      },
      {
        q: "Does it work with Microsoft 365?",
        a: "Yes. The same rules run with Excel, an Office Script, Power Automate and Copilot. On Google it runs with Sheets, Apps Script and Claude.",
      },
      {
        q: "What does it cost to run?",
        a: "AI cost is under $2 a year on the Claude version and about $10 a year on the Copilot version, on top of the one time build.",
      },
    ],
    relatedPosts: ["tracker-out-of-date", "automate-before-you-hire"],
  },
  {
    id: "field-ops",
    term: "AI daily logging",
    seoTitle: "AI Daily Logs for Construction: Voice Note to Report in Seconds",
    metaDescription:
      "Foremen record a 2 minute voice note. AI turns it into a clean daily log, flags change orders, RFIs, safety and delays, and drafts the Friday owner report.",
    question: "How can AI write construction daily logs?",
    answer:
      "The foreman records a 2 minute voice note at the end of the day. AI turns it into a clean daily log in your sheet and flags change orders, RFIs, safety issues and delays. Any flag emails the PM right away, and a draft owner report is ready every Friday. AI cost is about 2 cents a log.",
    whoFor: [
      "Contractors and trades running several crews or jobs at once.",
      "Daily logs get written late or not at all.",
      "Change orders hide in text threads and you eat the cost.",
    ],
    steps: [
      "The foreman fills a short phone form and dictates the day.",
      "Code checks the input before any AI runs.",
      "AI turns the notes into a structured log with flags: change order, RFI, safety and delay.",
      "The log goes into Google Sheets. The raw notes are always kept.",
      "Any flag or failure emails the PM right away.",
      "Friday at 2pm AI drafts the owner report for each job. The PM reviews it before it goes out.",
    ],
    connects: ["A phone form with dictation", "Google Sheets", "Gmail", "n8n", "Claude"],
    tier: "workflow",
    scopeNote:
      "Daily logs with alerts are a Business Workflow build. Adding job costing or a client portal grows it into a Complete System.",
    math:
      "One missed change order on a remodel can cost more than the whole build. AI cost for 5 crews for a year comes to about $21.",
    faqs: [
      {
        q: "Do foremen need to learn new software?",
        a: "No. They talk into their phone for 2 minutes. That is the whole job on their side.",
      },
      {
        q: "Does the owner report send itself?",
        a: "No. AI drafts it every Friday and the PM reviews it before anything goes to the owner.",
      },
      {
        q: "What does it cost to run?",
        a: "About 1.6 cents of AI cost per daily log. Five crews for a year comes to about $21.",
      },
    ],
    relatedPosts: ["foreman-change-order", "tracker-out-of-date"],
  },
  {
    id: "content",
    term: "a content engine",
    seoTitle: "AI Content Repurposing: Record Once, Post All Week",
    metaDescription:
      "A content engine turns one 20 minute recording into a LinkedIn post, an email and short clip scripts in your voice. Nothing posts without your OK.",
    question: "How do you repurpose one video into a week of content?",
    answer:
      "Record one 20 minute talk a week. A content engine transcribes it and AI drafts a LinkedIn post, an email and 3 short clip scripts in your voice. Every draft lands in one review doc. You edit for about 20 minutes and schedule the week. Nothing posts without your OK.",
    whoFor: [
      "You know you should post more but writing from scratch takes hours.",
      "You already talk about your work all day on calls and in meetings.",
      "Your posting stops for weeks whenever things get busy.",
    ],
    steps: [
      "Record one 20 minute talk on your phone, once a week.",
      "The file drops in a folder and the engine picks it up.",
      "The transcript goes to AI with one prompt per format.",
      "Out comes a LinkedIn post, an email and 3 clip scripts.",
      "Every draft lands in one review doc. Nothing posts itself.",
      "You edit for about 20 minutes and schedule the week.",
    ],
    connects: ["Your phone or Zoom recordings", "n8n", "Claude", "GoHighLevel or your email tool", "Your social scheduler"],
    tier: "starter",
    scopeNote:
      "A single format pipeline with training fits a Quick Win. Five channels with scheduling is a Business Workflow build.",
    math:
      "A blog post takes about 3 hours and 20 minutes to write from scratch. Five pieces a week the old way is over 16 hours. Run cost for the engine is under $20 a month.",
    stats: [
      {
        text: "The average blog post takes 3 hours and 20 minutes to write.",
        source: "Orbit Media blogger survey",
        url: "https://www.orbitmedia.com/blog/blogging-statistics/",
      },
      {
        text: "94% of marketers repurpose content, and 46% say it gets better results than making new content.",
        source: "ReferralRock survey",
        url: "https://referralrock.com/blog/content-repurposing-tips-from-experts/",
      },
    ],
    faqs: [
      {
        q: "Will the posts sound like AI?",
        a: "They are drafted from your own words in the recording, so the ideas and stories are yours. You edit every draft before it goes out.",
      },
      {
        q: "Does it post automatically?",
        a: "No. Nothing posts without your OK. Drafts land in one review doc and you schedule them.",
      },
      {
        q: "What does it cost to run?",
        a: "Under $20 a month in tools and AI, on top of the one time build.",
      },
    ],
    relatedPosts: ["one-recording-content-week", "make-less-squeeze-more"],
  },
];

export function getServiceDetail(id: string) {
  return SERVICE_DETAILS.find((s) => s.id === id);
}
