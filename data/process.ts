/** "A clear process, no surprises." Edit the steps here; the cards follow. */
import { ClipboardList, LifeBuoy, PenTool, Rocket, Search, type LucideIcon } from "lucide-react";

export interface Step {
  title: string;
  text: string;
  icon: LucideIcon;
  /** Accent used when the card is hovered. */
  accent: string;
}

export const steps: Step[] = [
  {
    title: "Discover",
    text: "We talk through your idea, who will use it and what it needs to do.",
    icon: Search,
    accent: "var(--color-blue)",
  },
  {
    title: "Plan",
    text: "You get a short written scope: pages, features, tech and the order of work.",
    icon: ClipboardList,
    accent: "var(--color-purple)",
  },
  {
    title: "Design",
    text: "Layouts and key screens for you to react to before the build starts.",
    icon: PenTool,
    accent: "var(--color-pink)",
  },
  {
    title: "Build & Launch",
    text: "Built in small steps you can preview, then tested and put online.",
    icon: Rocket,
    accent: "var(--color-orange)",
  },
  {
    title: "Support",
    text: "Fixes and small updates after launch, and a walkthrough of what you own.",
    icon: LifeBuoy,
    accent: "var(--color-green)",
  },
];
