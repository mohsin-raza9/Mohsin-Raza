import type { SceneName, Tone } from "./projects";

export type ServiceScene = SceneName | "web" | "model" | "server";

export interface Service {
  title: string;
  description: string;
  tags: string[];
  scene: ServiceScene;
  tone: Tone;
}

export const services: Service[] = [
  {
    title: "Websites",
    description: "Fast, responsive sites that explain what you do and make it easy to get in touch.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    scene: "web",
    tone: "cobalt",
  },
  {
    title: "Machine learning features",
    description: "Classifiers and prediction models, shipped as something your team can click on.",
    tags: ["scikit-learn", "pandas", "Streamlit"],
    scene: "model",
    tone: "marigold",
  },
  {
    title: "Backends and admin panels",
    description: "Django apps with a database, logins and the screens you need to manage them.",
    tags: ["Django", "Python", "SQLite"],
    scene: "server",
    tone: "mint",
  },
  {
    title: "Tools and automation",
    description: "Small programs that take a repetitive job off your hands: data cleaning, converters, desktop tools.",
    tags: ["Python", "Tkinter", "Matplotlib"],
    scene: "toolkit",
    tone: "coral",
  },
];

export const processSteps = [
  { title: "Talk", description: "A short call or email about the problem, who it is for and what done looks like." },
  { title: "Scope", description: "A written list of features, the data needed, the timeline and the tools." },
  { title: "Build", description: "Work in small pieces, with something you can open and try as it grows." },
  { title: "Ship", description: "Testing on phone and desktop, then the live link goes to you." },
  { title: "Support", description: "Fixes after launch and a walkthrough so you know what you own." },
];

export type ToolGroup = "Languages" | "Web" | "Data and ML" | "Workflow";

export const toolGroups: ToolGroup[] = ["Languages", "Web", "Data and ML", "Workflow"];

export const toolkit: { name: string; group: ToolGroup }[] = [
  { name: "Python", group: "Languages" },
  { name: "TypeScript", group: "Languages" },
  { name: "JavaScript", group: "Languages" },
  { name: "Django", group: "Web" },
  { name: "Next.js", group: "Web" },
  { name: "React", group: "Web" },
  { name: "Tailwind CSS", group: "Web" },
  { name: "scikit-learn", group: "Data and ML" },
  { name: "pandas", group: "Data and ML" },
  { name: "NumPy", group: "Data and ML" },
  { name: "Seaborn", group: "Data and ML" },
  { name: "Matplotlib", group: "Data and ML" },
  { name: "Streamlit", group: "Data and ML" },
  { name: "SQLite", group: "Workflow" },
  { name: "Git", group: "Workflow" },
  { name: "Linux", group: "Workflow" },
  { name: "Docker", group: "Workflow" },
  { name: "Postman", group: "Workflow" },
  { name: "Figma", group: "Workflow" },
];

/** Organisations you have worked or studied with, shown in the moving strip. */
export const marqueeItems = [
  "Pakistan Artificial Intelligence Lab",
  "Virtual University of Pakistan",
  "Oasis Infobyte",
  "Systems Limited",
  "Email Spam Detection",
  "House Price Predictor",
  "GameVerse",
];

export const experience = [
  {
    role: "Junior Software Engineer",
    company: "Pakistan Artificial Intelligence Lab",
    period: "July 2025 to now",
    points: [
      "Python work focused on machine learning and data processing.",
      "Web development instructor and lab assistant at seminars.",
    ],
  },
  {
    role: "Document processing (DPE)",
    company: "Systems Limited",
    period: "Earlier, in Lahore",
    points: ["Accurate document processing and data management for operations teams."],
  },
];

export const education = {
  degree: "BS Software Engineering",
  school: "Virtual University of Pakistan",
};

export const learning = ["Machine learning", "Deep learning", "Advanced Python", "Feature engineering"];
