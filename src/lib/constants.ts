export const SITE_CONFIG = {
  name: "Versatile AI",
  tagline: "Intelligent Automation for Modern Business",
  description:
    "Versatile AI builds custom AI agents, automation workflows, and intelligent systems that save you time, reduce costs, and scale your business.",
  url: "https://www.versatileaisolutions.com",
  email: "unmesh.gohel@versatileaisolutions.com",
  phone: "+1 732 630-7838",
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
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
] as const;

export const STATS = [
  { value: "10+", label: "Years combined experience" },
  { value: "50+", label: "Workflows automated" },
  { value: "24/7", label: "AI systems that never sleep" },
  { value: "100%", label: "Founder-led delivery" },
] as const;

export const TESTIMONIALS = [
  {
    name: "Alex Rivera",
    role: "Operations Director",
    avatar: "AR",
    content:
      "Versatile AI mapped our sales follow-up and cut manual work dramatically. The team was clear, fast, and focused on outcomes.",
  },
  {
    name: "Jordan Lee",
    role: "Founder, SaaS",
    avatar: "JL",
    content:
      "We finally have AI that fits our stack instead of a generic chatbot. Onboarding was straightforward and the automations keep improving.",
  },
  {
    name: "Sam Patel",
    role: "VP Marketing",
    avatar: "SP",
    content:
      "Lead routing and email sequences now run without us babysitting the CRM. Exactly the kind of partner you want when you are scaling lean.",
  },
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


export const BLOG_POSTS = [
  {
    slug: "ai-agents-business-2026",
    title: "How AI Agents Are Revolutionizing Business in 2026",
    excerpt:
      "Discover how autonomous AI agents are transforming customer service, sales, and operations across industries.",
    date: "2026-04-01",
    readTime: "5 min read",
    category: "AI Trends",
  },
  {
    slug: "automation-roi-guide",
    title: "The Complete Guide to Measuring Automation ROI",
    excerpt:
      "Learn the frameworks and metrics that matter when evaluating the return on your automation investments.",
    date: "2026-03-22",
    readTime: "8 min read",
    category: "Strategy",
  },
  {
    slug: "gohighlevel-ai-integration",
    title: "Supercharging GoHighLevel with Custom AI Agents",
    excerpt:
      "Step-by-step guide to integrating AI-powered lead qualification and follow-up into your GHL workflows.",
    date: "2026-03-15",
    readTime: "6 min read",
    category: "Tutorials",
  },
] as const;
