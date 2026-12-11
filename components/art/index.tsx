/**
 * The site's illustrations. One set serves the hero fan, the project cards and,
 * later, the case studies, so a project looks the same wherever it appears.
 */
import { Games, Houses, Spam, Telemetry } from "./apps";
import { Fitness, Members, TaxCalculator } from "./products";
import { Cafe, Store, Subtitles, Toolkit } from "./sites";

/** `bg` fills the drawing; `frame` is the slightly lighter mat around it on hero cards. */
export const artwork = {
  spam: { Art: Spam, bg: "#6b4cff", frame: "#8168ff" },
  house: { Art: Houses, bg: "#0fb3a3", frame: "#2ac6b6" },
  game: { Art: Games, bg: "#1f9d58", frame: "#35b36d" },
  subtitles: { Art: Subtitles, bg: "#e5484d", frame: "#ee6a6e" },
  toolkit: { Art: Toolkit, bg: "#ffc93c", frame: "#ffd662" },
  telemetry: { Art: Telemetry, bg: "#2f6bff", frame: "#5285ff" },
  store: { Art: Store, bg: "#ff7aac", frame: "#ff95bd" },
  cafe: { Art: Cafe, bg: "#ff7a2f", frame: "#ff9454" },
  fitness: { Art: Fitness, bg: "#ff7a2f", frame: "#ff9454" },
  tax: { Art: TaxCalculator, bg: "#ff7aac", frame: "#ff95bd" },
  members: { Art: Members, bg: "#00a7e1", frame: "#33b9e8" },
} as const;

export type ArtName = keyof typeof artwork;

export function Artwork({ name }: { name: ArtName }) {
  const { Art, bg } = artwork[name];
  return <Art bg={bg} />;
}
