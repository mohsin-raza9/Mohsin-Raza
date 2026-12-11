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
  firstName: string;
  /** The line under the name in the logo. */
  tagline: string;
  role: string;
  description: string;
  /** Shown in the small pill above the hero headline. */
  availability: string;
  location: string;
  email: string;
  /** For example "+92 3xx xxxxxxx". */
  phone: string;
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
  firstName: "Mohsin",
  tagline: "Full-stack developer & AI developer",
  role: "Developer",
  description:
    "I'm Mohsin, a developer focused on creating modern websites, web applications and digital solutions.",
  availability: "Available for new projects",
  location: "Pakistan",
  email: "mohsin-raza91470@gmail.com",
  phone: "",
  showPlaceholders: true,
  bookingUrl: "",
  careerStart: "2025-07",
  socials: [
    { label: "GitHub", href: "https://github.com/mohsin-raza9" },
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
  ],
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export type NavHref = (typeof navLinks)[number]["href"];

/** The button on the right of the header. */
export const navAction = { label: "Let's Talk", href: "/contact" } as const;
