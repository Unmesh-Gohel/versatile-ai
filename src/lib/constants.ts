export const SITE_CONFIG = {
  name: "Versatile AI",
  tagline: "Stop Hiring People to Do Robot Work",
  description:
    "Versatile AI is an AI automation agency for growing US businesses. We find the work that eats 5+ hours a week and build systems that do it for pennies. Fixed price, founder built.",
  /** Used for the <title> on the home page and in search results. */
  seoTitle: "Versatile AI | AI Automation Agency for Growing US Businesses",
  url: "https://www.versatileaisolutions.com",
  locale: "en_US",
  /** Business location. Used in schema.org markup and the footer. */
  address: { locality: "Woodbridge", region: "NJ", country: "US" },
  email: "unmesh.gohel@versatileaisolutions.com",
  phone: "+1 732 630-7838",
  linkedin: "https://www.linkedin.com/in/unmesh-gohel-496044a0",
} as const;

/** Headshot served from `public/founder.png`. */
export const FOUNDER = {
  name: "Unmesh Gohel",
  role: "Founder, Versatile AI",
  imageSrc: "/founder.png",
  imageAlt: "Unmesh Gohel, founder of Versatile AI",
  linkedin: "https://www.linkedin.com/in/unmesh-gohel-496044a0",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICES = [
  {
    id: "lead-generation",
    title: "Lead Generation and Qualification",
    description:
      "Every lead gets an answer fast, gets scored, and gets followed up. Your sales people only talk to people ready to buy.",
    icon: "Target",
  },
  {
    id: "email-automation",
    title: "Email Automation",
    description:
      "Follow up emails that go out on time, sound like you, and stop the second someone replies.",
    icon: "Mail",
  },
  {
    id: "content-generation",
    title: "Content Generation",
    description:
      "Record once. Get posts, emails and ad copy drafted in your voice. You edit and approve.",
    icon: "PenTool",
  },
  {
    id: "voice-agents",
    title: "Voice Agents",
    description:
      "An AI that answers your phone after hours, asks the right questions, and books the call.",
    icon: "Mic",
  },
  {
    id: "personal-agents",
    title: "AI Personal Agents",
    description:
      "An assistant that handles your inbox, calendar and research so you can do the work only you can do.",
    icon: "Bot",
  },
  {
    id: "workflow-automation",
    title: "Workflow & Process Automation",
    description:
      "Your CRM, email, calendar and sheets talk to each other. Nobody retypes the same thing twice.",
    icon: "Workflow",
  },
  {
    id: "custom-integration",
    title: "Custom AI Integration",
    description:
      "AI added to the tools you already pay for, like your CRM or database. No new software to learn.",
    icon: "Plug",
  },
  {
    id: "other",
    title: "Other",
    description:
      "Got a problem that isn't on this list? Tell us about it. If it's worth automating, we'll build it.",
    icon: "Sparkles",
  },
] as const;

