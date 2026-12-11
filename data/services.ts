/** The four services on the home page. Edit the text here; the cards follow. */
export type ServiceArtName = "website" | "app" | "seo" | "ai";

export interface Service {
  title: string;
  description: string;
  tags: string[];
  /** Short line in the card footer. */
  note: string;
  art: ServiceArtName;
}

export const services: Service[] = [
  {
    title: "Website Development",
    description: "Fast, responsive business websites that look right on a phone, a laptop and everything between.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    note: "Phone to desktop",
    art: "website",
  },
  {
    title: "Web Applications",
    description: "Dashboards, hubs and tools with real screens, stored data and a flow people can follow.",
    tags: ["TypeScript", "Python", "SQLite"],
    note: "Built around your task",
    art: "app",
  },
  {
    title: "SEO",
    description: "Clear page structure, titles, sitemaps and speed work so search engines can read your site.",
    tags: ["Metadata", "Sitemaps", "Speed"],
    note: "Technical and on-page",
    art: "seo",
  },
  {
    title: "AI & Automation",
    description: "Machine learning models and Python scripts that sort, predict and take over repeat work.",
    tags: ["Python", "scikit-learn", "Streamlit"],
    note: "Starts from your data",
    art: "ai",
  },
];
