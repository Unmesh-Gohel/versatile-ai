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
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
