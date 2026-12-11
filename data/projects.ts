/**
 * Your projects. Add, remove or reorder entries here; every page updates.
 *
 * To use your own 3D render or screenshot instead of the drawn isometric scene,
 * put the file in /public/renders and set `image: "/renders/my-file.png"`.
 */
export type ProjectStatus = "Live" | "Completed" | "In progress";
export type SceneName = "spam" | "house" | "game" | "toolkit" | "telemetry" | "blocks";
export type Tone = "cobalt" | "marigold" | "mint" | "coral" | "ink";

export interface Project {
  slug: string;
  name: string;
  /** Short tag shown floating around the hero. */
  handle: string;
  summary: string;
  status: ProjectStatus;
  tags: string[];
  scene: SceneName;
  tone: Tone;
  image?: string;
  liveUrl?: string;
  codeUrl?: string;
  caseStudy: {
    problem: string;
    build: string[];
  };
}

export const projects: Project[] = [
  {
    slug: "spam-detection",
    name: "Email Spam Detection",
    handle: "@spam-filter",
    summary: "A scikit-learn model that tells spam from real mail, wrapped in a Streamlit app anyone can open.",
    status: "Live",
    tags: ["Python", "scikit-learn", "pandas", "Streamlit"],
    scene: "spam",
    tone: "cobalt",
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
    summary: "Enter a property's details and a trained regression model estimates what it could sell for.",
    status: "Live",
    tags: ["Python", "scikit-learn", "pandas", "Streamlit"],
    scene: "house",
    tone: "marigold",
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
    summary: "A browser game hub with featured picks, categories, carousels and a layout made for phones too.",
    status: "In progress",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    scene: "game",
    tone: "mint",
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
    slug: "python-tools",
    name: "Python Desktop Tools",
    handle: "@desktop-tools",
    summary: "A BMI tracker with history charts, a password generator and a multi-room chat app.",
    status: "Completed",
    tags: ["Python", "Tkinter", "SQLite", "Matplotlib"],
    scene: "toolkit",
    tone: "coral",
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
    status: "Completed",
    tags: ["Python", "JSON", "unittest"],
    scene: "telemetry",
    tone: "ink",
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
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
