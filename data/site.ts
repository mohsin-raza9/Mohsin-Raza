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
  role: string;
  headline: string;
  intro: string;
  quote: string;
  location: string;
  /** Path under /public, e.g. "/me.jpg". Leave empty to show a drawing. */
  photo: string;
  available: boolean;
  availabilityText: string;
  email: string;
  /** Calendly, Cal.com or similar. Leave empty and "Book a call" uses email instead. */
  bookingUrl: string;
  /** First month of your first software job, as YYYY-MM. */
  careerStart: string;
  socials: SocialLink[];
}

export const site: SiteConfig = {
  name: "Mohsin Raza",
  role: "Python developer",
  headline: "Models and web apps that do real work.",
  intro:
    "I'm Mohsin, a software engineer at Pakistan AI Lab. I build with Python, Django and Next.js, from the first dataset to the page people use.",
  quote: "A model is only finished when someone can open it in a browser and use it.",
  location: "Pakistan",
  photo: "",
  available: true,
  availabilityText: "Available for new projects",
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
  { label: "Projects", href: "/projects" },
  { label: "Case studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
