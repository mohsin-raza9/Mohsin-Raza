import type { ArtName } from "@/components/art";

export interface HeroCard {
  art: ArtName;
  title: string;
  /** Shown on hover. Samples say so. */
  kind: string;
}

/** Left to right across the fan. */
export const heroCards: HeroCard[] = [
  { art: "toolkit", title: "Desktop Tools", kind: "Python programs" },
  { art: "game", title: "GameVerse", kind: "Web app, in progress" },
  { art: "spam", title: "Spam Detection", kind: "Machine learning app" },
  { art: "cafe", title: "Kettle & Co", kind: "Sample café site" },
  { art: "house", title: "House Price Predictor", kind: "Machine learning app" },
  { art: "subtitles", title: "MugiSub", kind: "Web app, team project" },
  { art: "store", title: "Petal", kind: "Sample online store" },
  { art: "telemetry", title: "Telemetry Unifier", kind: "Data automation" },
];
