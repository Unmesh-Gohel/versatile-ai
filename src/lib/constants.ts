export const SITE_CONFIG = {
  name: "Versatile AI",
  tagline: "Stop Hiring People to Do Robot Work",
  description:
    "Versatile AI builds AI automation systems for growing businesses. We find the work that eats 5+ hours a week and build systems that do it for pennies. Fixed price, founder built.",
  url: "https://www.versatileaisolutions.com",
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
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Demos", href: "/demos" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICES = [
  {
    id: "lead-generation",
    title: "Lead Generation and Qualification",
    description:
      "AI-powered lead capture, scoring, and qualification that identifies your best prospects and nurtures them automatically — so your sales team only talks to ready buyers.",
    icon: "Target",
  },
  {
    id: "email-automation",
    title: "Email Automation",
    description:
      "Intelligent email sequences that personalize messaging, optimize send times, and drive engagement — turning cold lists into warm conversations at scale.",
    icon: "Mail",
  },
  {
    id: "content-generation",
    title: "Content Generation",
    description:
      "AI-driven content creation for blogs, social media, ad copy, and more — producing on-brand, high-quality content in a fraction of the time.",
    icon: "PenTool",
  },
  {
    id: "voice-agents",
    title: "Voice Agents",
    description:
      "Conversational AI voice agents that handle inbound and outbound calls, answer questions, qualify leads, and book appointments — 24/7.",
    icon: "Mic",
  },
  {
    id: "personal-agents",
    title: "AI Personal Agents",
    description:
      "Custom AI assistants that manage your schedule, handle communications, research, and daily tasks — like having a tireless executive assistant.",
    icon: "Bot",
  },
  {
    id: "workflow-automation",
    title: "Workflow & Process Automation",
    description:
      "End-to-end business process automation connecting your CRM, email, calendar, and tools into seamless, intelligent workflows that run on autopilot.",
    icon: "Workflow",
  },
  {
    id: "custom-integration",
    title: "Custom AI Integration",
    description:
      "Seamlessly integrate AI capabilities into your existing systems — CRM, ERP, marketing platforms, and databases — for a unified intelligent tech stack.",
    icon: "Plug",
  },
  {
    id: "other",
    title: "Other",
    description:
      "Have a unique challenge or idea? We build bespoke AI solutions tailored to your specific business needs — no matter how niche or complex.",
    icon: "Sparkles",
  },
] as const;

