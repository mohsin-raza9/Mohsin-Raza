/**
 * Your projects. Add, remove or reorder entries here; every page updates.
 *
 * `projects` holds real work only, and the numbers in the strip are counted from it.
 * `samples` holds design samples. They are always shown as samples, never counted.
 *
 * A new project needs an illustration: pick one from components/art/index.ts,
 * or set `image: "/renders/my-file.png"` to use your own screenshot (4:3 works best).
 */
import type { ArtName } from "@/components/art";

export type ProjectStatus = "Live" | "Completed" | "In progress";
export type Category = "Website Development" | "E-commerce" | "Web Applications" | "AI & Automation" | "Desktop Apps" | "SEO";

export interface Project {
  slug: string;
  name: string;
  /** Short tag shown floating around the hero. */
  handle: string;
  summary: string;
  category: Category;
  status: ProjectStatus;
  tags: string[];
  art: ArtName;
  image?: string;
  liveUrl?: string;
  codeUrl?: string;
  /** For example "Team project", shown beside the category. */
  note?: string;
  caseStudy: {
    problem: string;
    build: string[];
  };
}

/** A made-up product that shows what a kind of project could look like. */
export interface Sample {
  slug: string;
  name: string;
  summary: string;
  category: Category;
  tags: string[];
  art: ArtName;
}

export const projects: Project[] = [
  {
    slug: "spam-detection",
    name: "Email Spam Detection",
    handle: "@spam-filter",
    summary: "A scikit-learn model that sorts spam from real mail, in a Streamlit app.",
    category: "AI & Automation",
    // The demo failed to start on 11 Dec 2026. Set back to "Live" once it runs again.
    status: "Completed",
    tags: ["Python", "scikit-learn", "pandas", "Streamlit"],
    art: "spam",
    liveUrl: "https://email-classifier-1-n48kyj4vgqmhrxmedx8zrb.streamlit.app/",
    caseStudy: {
      problem: "Spam and real mail can look alike at a glance. A trained model can sort a message in a moment.",
      build: [
        "Prepared the text data with pandas.",
        "Trained a classifier with scikit-learn.",
        "Put the model behind a Streamlit app so it runs in the browser.",
      ],
    },
  },
  {
    slug: "house-price",
    name: "House Price Predictor",
    handle: "@house-price",
    summary: "Enter a property's details and a regression model estimates its price.",
    category: "AI & Automation",
    // The demo failed to start on 11 Dec 2026. Set back to "Live" once it runs again.
    status: "Completed",
    tags: ["Python", "scikit-learn", "pandas", "Streamlit"],
    art: "house",
    liveUrl: "https://house-price-predictor-manknshbx9uja9jagw8s5a.streamlit.app/",
    caseStudy: {
      problem: "A first price estimate usually means asking around. A model trained on past data gives a starting point.",
      build: [
        "Trained a regression model with scikit-learn.",
        "Built a Streamlit form that sends the inputs to the model and shows the estimate.",
        "Part of my 100 Machine Learning projects series.",
      ],
    },
  },
  {
    slug: "gameverse",
    name: "GameVerse",
    handle: "@gameverse",
    summary: "A browser game hub with featured picks and categories, built for phones too.",
    category: "Web Applications",
    status: "In progress",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    art: "game",
    codeUrl: "https://github.com/mohsin-raza9/GameVerse",
    caseStudy: {
      problem: "A game library gets hard to browse quickly. Players need to find something to play in a few taps.",
      build: [
        "Home sections for featured, top pick, action and racing games, plus continue playing.",
        "Header, sidebar and mobile navigation.",
        "Game data kept in one typed file, so adding a game is one entry.",
      ],
    },
  },
  {
    slug: "mugisub",
    name: "MugiSub",
    handle: "@mugisub",
    summary: "An anime subtitle library with accounts, downloads and an admin panel.",
    category: "Web Applications",
    status: "In progress",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    art: "subtitles",
    codeUrl: "https://github.com/mohsin-raza9/MugiSub",
    note: "Team project",
    caseStudy: {
      problem: "Subtitles are easier to find when they are filed by show, season and episode.",
      build: [
        "Started the front end and built the sidebar and responsive layout.",
        "Built the admin panel for adding shows and news.",
        "Team project: accounts and the database layer were built together in the same repository.",
      ],
    },
  },
  {
    slug: "python-tools",
    name: "Python Desktop Tools",
    handle: "@desktop-tools",
    summary: "A BMI tracker with history charts, a password generator and a multi-room chat app.",
    category: "Desktop Apps",
    status: "Completed",
    tags: ["Python", "Tkinter", "SQLite", "Matplotlib"],
    art: "toolkit",
    codeUrl: "https://github.com/mohsin-raza9/OIBSIP",
    caseStudy: {
      problem: "The Oasis Infobyte Python internship asked for working tools with a real interface and stored data.",
      build: [
        "BMI calculator with input checks, multiple users, SQLite history and trend charts.",
        "Password generator with strength options, clipboard copy and history.",
        "Client and server chat app using sockets, with separate rooms and saved messages.",
      ],
    },
  },
  {
    slug: "telemetry",
    name: "Telemetry Data Unifier",
    handle: "@telemetry",
    summary: "Turns two different device data formats into one clean shape, checked with unit tests.",
    category: "AI & Automation",
    status: "Completed",
    tags: ["Python", "JSON", "unittest"],
    art: "telemetry",
    codeUrl: "https://github.com/mohsin-raza9/Standardizing-Telemetry-Data",
    caseStudy: {
      problem: "Two kinds of devices sent the same readings in different shapes, so they could not be compared.",
      build: [
        "One converter for each source format, both producing the same output.",
        "ISO 8601 times converted to milliseconds, and location strings split into parts.",
        "Unit tests that compare the output with the expected result.",
      ],
    },
  },
  {
    slug: "fitness-calculator",
    name: "Fitness Calculator",
    handle: "@fitness-calc",
    summary: "Free heart-rate zone and VO2 max calculators with long-form guides, found through search.",
    category: "SEO",
    status: "Live",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SEO"],
    art: "fitness",
    liveUrl: "https://fitcalculato.com/",
    codeUrl: "https://github.com/mohsin-raza9/fitcalculato",
    note: "Team project",
    caseStudy: {
      problem: "People search for a Zone 2 or VO2 max calculator and want the tool and a clear explanation on the same page.",
      build: [
        "Set canonical URLs across the pages and corrected the sitemap entry for the Zone 2 calculator.",
        "Moved the calculators under their own /calculators route.",
        "Built out the long-form guide and images under the VO2 max calculator.",
        "Fixes to the FAQ and category pages.",
      ],
    },
  },
  {
    slug: "tax-calculator",
    name: "Tax Calculator",
    handle: "@tax-calc",
    summary: "A Pakistan salary and income tax calculator for one year or several, with charts and a PDF report.",
    category: "Web Applications",
    // Not confirmed live from here. Set to "Live" and add liveUrl once the site is up.
    status: "In progress",
    tags: ["Next.js", "React", "TypeScript", "Recharts"],
    art: "tax",
    codeUrl: "https://github.com/mohsin-raza9/TaxCaclculator",
    note: "Team project",
    caseStudy: {
      problem: "Working out take-home pay means applying each fiscal year's tax bands by hand, and a raise or a new job part-way through a year makes it harder.",
      build: [
        "Rebuilt the calculator screen in a new design, as a single-year and a multi-year version.",
        "Added the multi-year calculator page with its own FAQ.",
        "Fixed the income tax calculation.",
        "Added unit tests for the tax engine and the number formatting.",
      ],
    },
  },
  {
    slug: "appna",
    name: "APPNA",
    handle: "@appna",
    summary: "A members app with a FastAPI back end and a Next.js dashboard for members, committees and meetings.",
    category: "Web Applications",
    status: "In progress",
    tags: ["Next.js", "Python", "FastAPI", "PostgreSQL"],
    art: "members",
    codeUrl: "https://github.com/mohsin-raza9/APPNA",
    note: "Team project",
    caseStudy: {
      problem: "An organisation needs one place for its members, roles, committees and meetings, and only the right people should get in.",
      build: [
        "Built the sign-in system on the FastAPI side: registration, login, refresh tokens and logout.",
        "Email verification, password reset and change password, with emails sent from the back end.",
        "A token blacklist so a logged-out session cannot be reused, and account status checks.",
        "Team project: the member, committee and meeting features and the dashboard were built by the team.",
      ],
    },
  },
  {
    /*
     * From the repository's own README (github.com/mohsin-raza9/transport-hub1). What Mohsin built in it,
     * and whether it is finished, is not written down: add it below and change `status` when it is.
     * `art` is a stand-in the type needs; the About page draws its own picture in components/about/TransportArt.
     */
    slug: "transport-hub",
    name: "Transport Hub",
    handle: "@transport-hub",
    summary: "A transportation platform with Google Maps routes, secure sign-in and separate dashboards for users, drivers and admins.",
    category: "Web Applications",
    status: "In progress",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Google Maps"],
    art: "members",
    codeUrl: "https://github.com/mohsin-raza9/transport-hub1",
    note: "Team project",
    caseStudy: {
      problem: "A transportation hub needs route maps, sign-in and the right dashboard for each kind of user in one place.",
      build: ["Team project: built as a Final Year Project."],
    },
  },
];

export const samples: Sample[] = [
  {
    slug: "sample-store",
    name: "Petal skincare store",
    summary: "A sample shop with product pages, a cart and checkout.",
    category: "E-commerce",
    tags: ["Next.js", "Payments", "Product pages"],
    art: "store",
  },
  {
    slug: "sample-cafe",
    name: "Kettle & Co café site",
    summary: "A sample café website with menu, opening hours and directions.",
    category: "Website Development",
    tags: ["Next.js", "SEO", "Responsive"],
    art: "cafe",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
