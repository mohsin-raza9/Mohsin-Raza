/**
 * Words and facts for the About page. Edit this file to change the page.
 * Personal details that already exist in data/site.ts are read from there,
 * so they can never disagree with the rest of the site.
 */
import type { ArtName } from "@/components/art";
import { getProject, type ProjectStatus } from "@/data/projects";
import { showcase } from "@/data/showcase";
import type { ToolIconName } from "@/data/tool-icons";
import { site } from "@/data/site";

export const aboutHero = {
  /** The small pill above the heading. */
  label: "About Mohsin",
  heading: "I build websites that rank on Google and bring you",
  /** Grey second half of the heading. */
  faint: "orders.",
  text: "I'm Mohsin, a Full-Stack & AI Developer and Software Engineering student. I build modern websites, web applications and intelligent solutions with a focus on clean design and useful functionality.",
  primary: { label: "Explore My Work", href: "/work" },
  secondary: { label: "Let's Talk", href: "/contact" },
} as const;

/** Floating labels around the cards. Colours are the site's accents. */
export const aboutTags = [
  { text: "@Lahore", color: "var(--color-blue)" },
  { text: "AI-Powered Solutions", color: "var(--color-purple)" },
  { text: "SEO", color: "var(--color-green)" },
  { text: "Software Engineer", color: "var(--color-orange)" },
] as const;

/** The two tilted project cards behind the profile card (pictures from components/art). */
export const aboutCards: { left: ArtName; right: ArtName } = { left: "game", right: "toolkit" };

/** The dark profile card in the middle. Only facts that are true and on record. */
export const aboutProfile = {
  name: ["Mohsin", "Raza"],
  role: "Full-Stack & AI Developer",
  status: "Available",
  facts: [
    { label: "Based in", value: site.location.split(",")[0] },
    { label: "Studying", value: "Software Engineering" },
    { label: "Working since", value: site.careerStart.slice(0, 4) },
    { label: "Focus", value: "Web · SEO · AI" },
  ],
} as const;

/* ---------- Introduction ---------- */

export const aboutIntro = {
  /** The solid part wraps onto two lines; the grey part always takes the third. */
  heading: "Your idea deserves more",
  faint: "than just code.",
  /**
   * Three problems a client brings and what I do about each: the website, the
   * automation and the search side. Each opens with a short bold lead-in. No
   * numbers or promises, only what the projects on this site actually show.
   */
  points: [
    {
      lead: "A good-looking site that nobody contacts?",
      rest: "I build fast, clear pages with the call, booking or order step exactly where visitors look for it.",
    },
    {
      lead: "Hours lost on the same repetitive tasks?",
      rest: "I build custom AI tools and automation for the sorting, data clean-up and reporting that eat your week.",
    },
    {
      lead: "Customers can't find you on Google?",
      rest: "I set up clean structure, fast pages and helpful content, so the right people find you when they search.",
    },
  ],
} as const;

/**
 * Three real projects shown under the introduction, one for each point above:
 * a website, a web application and an AI tool. They are the same cards the home
 * page uses (data/showcase.ts), so a name, stack or link changed there changes here too.
 */
const introSlugs = ["fitness-calculator", "gameverse", "spam-detection"] as const;

export const aboutIntroProjects = introSlugs.map((slug) => {
  const card = showcase.find((item) => item.slug === slug);
  if (!card) throw new Error(`data/about.ts: no showcase card called "${slug}"`);
  return card;
});

/* ---------- Development journey ---------- */

export const aboutJourney = {
  heading: "Learning, building",
  faint: "and moving forward.",
  stages: [
    {
      number: "01",
      title: "Building Foundations",
      text: "Developing my understanding of software engineering, programming and modern web technologies.",
      accent: "var(--color-blue)",
    },
    {
      number: "02",
      title: "Turning Ideas Into Projects",
      text: "Applying what I learn through websites, applications and practical development projects.",
      accent: "var(--color-orange)",
    },
    {
      number: "03",
      title: "Exploring What's Next",
      text: "Continuously improving my skills in full-stack development, AI and emerging technologies.",
      accent: "var(--color-green)",
    },
  ],
} as const;

/* ---------- Development process ---------- */

export const aboutProcess = {
  heading: "How I get you results:",
  faint: "my 30/60-day plan",
  /** `unit` is the small word above the big `number`: Week 1, Weeks 2-4, Days 31-60. */
  stages: [
    {
      unit: "Week",
      number: "1",
      title: "Free audit",
      text: "Speed, SEO, mobile, and what stops people contacting you.",
    },
    {
      unit: "Weeks",
      number: "2–4",
      title: "Build or fix",
      text: "Fast, clear pages with on-page SEO done properly; booking, WhatsApp, call and checkout where they belong.",
    },
    {
      unit: "Days",
      number: "31–60",
      title: "Grow",
      text: "Google Search Console, SEO blog content, conversion tweaks, monthly report in plain English.",
    },
  ],
  /** The line under the three steps. */
  closing: {
    text: "The audit comes first, and it's free.",
    link: { label: "Start with the audit", href: "/contact" },
  },
} as const;

/* ---------- Featured projects ---------- */

/** Who a project was for. "Concept" is for design samples that were never real work. */
export type ProjectKind = "Personal project" | "Freelance project" | "Team project" | "Concept";

/** Dot colour for each kind, from the site's accents. */
export const projectKindColor: Record<ProjectKind, string> = {
  "Personal project": "var(--color-purple)",
  "Freelance project": "var(--color-orange)",
  "Team project": "var(--color-blue)",
  Concept: "var(--color-pink)",
};

/** One featured project, ready to show. Everything the page needs, whichever file it came from. */
export interface FeaturedProject {
  slug: string;
  name: string;
  summary: string;
  status: ProjectStatus;
  tags: string[];
  /** A name from components/art, or "transport" for the drawing in components/about/TransportArt. */
  art: ArtName | "transport";
  kind: ProjectKind;
  features: [string, string, string];
  /** What I did. Left empty, the row is hidden. */
  mine: string[];
  /** Who else built it, when it is a team project. */
  team?: string;
  /** One more line under the summary. */
  aside?: string;
  links: { label: string; href: string }[];
  /** A real screenshot (public/about/projects/, 4:3). Without one the illustration is shown. */
  screenshot?: { src: string; alt: string; caption: string };
}

/**
 * A project from data/projects.ts. Name, summary, stack, status, links and what
 * I did are read from there, so they cannot disagree with the Work page; only
 * the kind and the three features are written here.
 */
function fromProject(slug: string, kind: ProjectKind, features: [string, string, string]): FeaturedProject {
  const project = getProject(slug);
  if (!project) throw new Error(`data/about.ts: no project called "${slug}"`);
  const { name, summary, status, tags, art, caseStudy, liveUrl, codeUrl } = project;

  /* "Team project: ..." and "Part of ..." lines in the case study say who else built it, not what I did */
  const build = caseStudy.build;
  const mine = build.filter((line) => !/^(Team project:|Part of )/.test(line));
  const teamLine = build.find((line) => line.startsWith("Team project:"))?.replace(/^Team project:\s*/, "");
  const team = teamLine ? teamLine.charAt(0).toUpperCase() + teamLine.slice(1) : undefined;
  const aside = build.find((line) => line.startsWith("Part of "));

  /* a demo link only while the project is marked Live, the same rule the home page uses */
  const links: { label: string; href: string }[] = [];
  if (status === "Live" && liveUrl) links.push({ label: "Live site", href: liveUrl });
  if (codeUrl) links.push({ label: "Code on GitHub", href: codeUrl });

  return { slug, name, summary, status, tags, art, kind, features, mine, team, aside, links };
}

/**
 * Transport Hub is not in data/projects.ts yet, so it is described here, from the
 * repository's own README. What is left out is not on record: what I built in it,
 * and whether it is finished. Add a `mine` list once that is written down, and
 * change `status` if it is no longer in progress. Move the whole entry to
 * data/projects.ts when the Work page is built.
 */
const transportHub: FeaturedProject = {
  slug: "transport-hub",
  name: "Transport Hub",
  summary: "A transportation platform with Google Maps routes, secure sign-in and separate dashboards for users, drivers and admins.",
  status: "In progress",
  tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Google Maps"],
  art: "transport",
  kind: "Team project",
  features: ["Google Maps route and location views", "Sign-in with Google or email", "Separate dashboards for users, drivers and admins"],
  mine: [],
  aside: "Built as a Final Year Project.",
  links: [{ label: "Code on GitHub", href: "https://github.com/mohsin-raza9/transport-hub1" }],
};

/**
 * The projects to feature, in order.
 *
 * Kinds, and what each rests on:
 * - MugiSub, Tax Calculator: data/projects.ts marks them as team projects.
 * - Transport Hub: a Final Year Project in a shared organisation, with commits by another developer.
 *   Change it to "Freelance project" or "Personal project" here if that is wrong.
 */
export const aboutProjects = {
  heading: "Real projects.",
  faint: "Practical solutions.",
  items: [
    fromProject("mugisub", "Team project", ["Subtitles filed by show, season and episode", "Accounts and downloads", "Admin panel for shows and news"]),
    transportHub,
    fromProject("tax-calculator", "Team project", ["Single-year and multi-year calculators", "Charts and a PDF report", "Shareable link, and it keeps working offline"]),
  ] satisfies FeaturedProject[],
};

/* ---------- Websites I've built ---------- */

/**
 * Names that scroll across the page. Each one links where its project lives:
 * the live site while a project is marked Live, else its code, else the Work page
 * (the same rule the home page uses). Add a name here, or a project to
 * data/projects.ts and its slug to `websiteSlugs`.
 */
const websiteSlugs = [
  "fitness-calculator",
  "tax-calculator",
  "mugisub",
  "gameverse",
  "appna",
  "spam-detection",
  "house-price",
  "python-tools",
  "telemetry",
] as const;

const fromData = websiteSlugs.map((slug) => {
  const project = getProject(slug);
  if (!project) throw new Error(`data/about.ts: no project called "${slug}"`);
  const { name, status, liveUrl, codeUrl } = project;
  return { name, href: (status === "Live" && liveUrl) || codeUrl || "/work" };
});

export const aboutWebsites = {
  heading: "Websites",
  faint: "I've built",
  /** Transport Hub goes in after the first four so the list mixes sites, apps and tools. */
  items: [...fromData.slice(0, 3), { name: transportHub.name, href: transportHub.links[0].href }, ...fromData.slice(3)],
  next: { text: "Want yours on this list?", link: { label: "Tell me about your business", href: "/contact" } },
};

/* ---------- Why business owners work with me ---------- */

export const aboutWhy = {
  heading: "Why business owners",
  faint: "work with me",
  reasons: [
    { title: "Clear English", text: "Updates you can read in a minute, no jargon." },
    { title: "Your time zone", text: "I work around UK, EU and Australian hours." },
    { title: "Results, not just code", text: "Every page is built to rank and convert." },
    { title: "I stay after launch", text: "Fixes, updates and advice when you need them." },
  ],
  next: { text: "Sound like what you need?", link: { label: "Get in touch", href: "/contact" } },
} as const;

/* ---------- The tools behind the work ---------- */

export interface ToolGroup {
  title: string;
  /** Four logos from data/tool-icons.ts, shown big above the names. */
  icons: [ToolIconName, ToolIconName, ToolIconName, ToolIconName];
  tools: string[];
}

export const aboutTools = {
  heading: "The tools",
  faint: "behind the work.",
  /** Under the heading, on the right. The second sentence follows the third stage of the journey. */
  note: "Chosen per project. Currently going deeper into AI and full-stack development.",
  /** Six groups, two per row. */
  groups: [
    {
      title: "Frontend",
      icons: ["typescript", "react", "nextdotjs", "tailwindcss"],
      tools: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML / CSS"],
    },
    {
      title: "Backend",
      icons: ["nodedotjs", "python", "fastapi", "django"],
      tools: ["Node.js", "Python", "FastAPI", "Django", "REST APIs", "Supabase"],
    },
    {
      title: "AI & LLMs",
      icons: ["googlegemini", "qwen", "tensorflow", "python"],
      tools: ["Gemini API", "Prompt engineering", "Embeddings", "RAG", "Chatbots", "LSTM", "ARIMA"],
    },
    {
      title: "Data & Cloud",
      icons: ["postgresql", "mongodb", "firebase", "vercel"],
      tools: ["PostgreSQL", "MongoDB", "Firebase", "Vercel", "Docker", "CI/CD"],
    },
    {
      /* the logos stand for Search Console, Lighthouse (Core Web Vitals), Analytics and AI search; Ahrefs has no logo in the set */
      title: "SEO & Tools",
      icons: ["googlesearchconsole", "lighthouse", "googleanalytics", "perplexity"],
      tools: ["Google Search Console", "Ahrefs", "Technical SEO", "On-Page SEO", "Core Web Vitals", "AI Search Visibility"],
    },
    {
      title: "Mobile & Tools",
      icons: ["flutter", "dart", "android", "apple"],
      tools: ["Flutter", "Dart", "iOS", "Android", "Git", "GitHub"],
    },
  ] satisfies ToolGroup[],
  next: { text: "Not sure what you need?", link: { label: "I'll recommend it in your audit", href: "/contact" } },
};

/* ---------- Education and certificates ---------- */

export const aboutEducation = {
  heading: "Education",
  faint: "and certificates",
  degree: {
    /** The small line above the degree. Only what the site already says: Mohsin is studying. */
    when: "Currently studying",
    title: "BS Software Engineering",
    school: "Virtual University of Pakistan",
  },
  certificates: [
    { name: "Python Programming", issuer: "Oasis Infobyte" },
    { name: "Technology Job Simulation", issuer: "Deloitte Australia" },
    { name: "McKinsey.org Forward Program", issuer: "McKinsey.org" },
  ],
  next: { text: "Have a question first?", link: { label: "Ask me directly", href: "/contact" } },
} as const;

/* ---------- Closing call to action (black band above the footer) ---------- */

export const aboutCta = {
  heading: "Is your website bringing you",
  faint: "orders?",
  text: "Get a free audit and a clear 30-day plan — no obligation.",
  primary: { label: "Book my free audit", href: site.bookingUrl || "/contact" },
  whatsapp: { label: "WhatsApp me", href: `https://wa.me/${site.whatsapp.replace(/\D/g, "")}` },
  email: { label: "Email", href: `mailto:${site.email}` },
  /** The small line of links under the buttons: phone, then the social links. */
  more: [
    { label: site.whatsapp, href: `tel:${site.whatsapp.replace(/[^\d+]/g, "")}` },
    /* LinkedIn first, then GitHub, as in the reference */
    ...site.socials
      .filter((link) => link.href)
      .sort((a, b) => Number(b.label === "LinkedIn") - Number(a.label === "LinkedIn"))
      .map((link) => ({ label: `${link.label} ↗`, href: link.href })),
  ],
};
