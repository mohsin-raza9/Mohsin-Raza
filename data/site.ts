/**
 * Your personal details. Edit this file to change the name, text, email and links
 * across the whole site.
 */
export interface SocialLink {
  label: string;
  /** Leave empty until you have it: it shows as a placeholder, or not at all. */
  href: string;
}

export interface SiteConfig {
  name: string;
  /** The line under the name in the logo. */
  tagline: string;
  description: string;
  /** Shown in the small pill above the hero headline. */
  availability: string;
  location: string;
  email: string;
  /** WhatsApp number, for example "+92 3xx xxxxxxx". Shown in the footer and opens a chat. */
  whatsapp: string;
  /** Show "Add your ..." for missing details. Set to false before you share the site. */
  showPlaceholders: boolean;
  /** Calendly, Cal.com or similar. Leave empty to use email instead. */
  bookingUrl: string;
  /** First month of your first software job, as YYYY-MM. */
  careerStart: string;
  socials: SocialLink[];
}

export const site: SiteConfig = {
  name: "Mohsin Raza",
  tagline: "Full-stack, AI & SEO developer",
  description:
    "I'm Mohsin, a full-stack, AI and SEO developer in Lahore building modern websites and web apps.",
  availability: "Available for new projects",
  location: "Lahore, Punjab, Pakistan",
  email: "mohsinrazadeveloper7901@gmail.com",
  whatsapp: "+92 349 4052473",
  showPlaceholders: false,
  bookingUrl: "",
  careerStart: "2025-07",
  socials: [
    { label: "GitHub", href: "https://github.com/mohsin-raza9" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mohsin-raza-82583939a/" },
  ],
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Case studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export type NavHref = (typeof navLinks)[number]["href"];

/** The button on the right of the header. */
export const navAction = { label: "Let's Talk", href: "/contact" } as const;
