/**
 * Your personal details. Edit this file to change the name, text, email and links
 * across the whole site.
 */
export interface SocialLink {
  label: string;
  /** Leave empty to hide the link. */
  href: string;
}

export interface SiteConfig {
  name: string;
  lastName: string;
  role: string;
  description: string;
  /** Shown in the small pill above the hero headline. */
  availability: string;
  location: string;
  email: string;
  /** Calendly, Cal.com or similar. Leave empty to use email instead. */
  bookingUrl: string;
  /** First month of your first software job, as YYYY-MM. */
  careerStart: string;
  socials: SocialLink[];
}

export const site: SiteConfig = {
  name: "Mohsin Raza",
  lastName: "Raza",
  role: "Developer",
  description:
    "I'm Mohsin, a developer focused on creating modern websites, web applications and digital solutions.",
  availability: "Available for new projects",
  location: "Pakistan",
  email: "mohsin-raza91470@gmail.com",
  bookingUrl: "",
  careerStart: "2025-07",
  socials: [
    { label: "GitHub", href: "https://github.com/mohsin-raza9" },
    { label: "LinkedIn", href: "" },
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
