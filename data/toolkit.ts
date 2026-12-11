/**
 * The icons in "Built with tools you can trust." Logos come from the
 * simple-icons package (CC0). `x` and `y` place each tile on a wide screen:
 * x from 0% (left edge) to 100% (right edge), y in rem from the top.
 */
import {
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
} from "simple-icons";

export interface Tool {
  name: string;
  /** SVG path on a 24 x 24 grid. */
  path: string;
  /** Tile colour, and the colour of the logo on it. */
  tile: string;
  glyph: string;
  /** The logo is itself a square, so it fills the whole tile. */
  full?: boolean;
  x: number;
  y: number;
}

export const toolkit: Tool[] = [
  { name: "Next.js", path: siNextdotjs.path, tile: "#0b0b0b", glyph: "#ffffff", x: 5, y: 3 },
  { name: "React", path: siReact.path, tile: "#61dafb", glyph: "#0b2733", x: 37.5, y: 1.75 },
  { name: "TypeScript", path: siTypescript.path, tile: "#ffffff", glyph: "#3178c6", full: true, x: 20.5, y: 0.5 },
  { name: "JavaScript", path: siJavascript.path, tile: "#17160f", glyph: "#f7df1e", full: true, x: 7, y: 28 },
  { name: "Node.js", path: siNodedotjs.path, tile: "#5fa04e", glyph: "#ffffff", x: 56, y: 0 },
  { name: "Tailwind CSS", path: siTailwindcss.path, tile: "#06b6d4", glyph: "#ffffff", x: 93, y: 1.25 },
  { name: "PostgreSQL", path: siPostgresql.path, tile: "#4169e1", glyph: "#ffffff", x: 22, y: 30.75 },
  { name: "MongoDB", path: siMongodb.path, tile: "#023430", glyph: "#00ed64", x: 39, y: 30.25 },
  { name: "Supabase", path: siSupabase.path, tile: "#1c1c1c", glyph: "#3ecf8e", x: 58, y: 31 },
  { name: "Python", path: siPython.path, tile: "#ffc93c", glyph: "#17395c", x: 75, y: 3.25 },
  { name: "Git", path: siGit.path, tile: "#f03c2e", glyph: "#ffffff", x: 76, y: 28.25 },
  { name: "GitHub", path: siGithub.path, tile: "#6b4cff", glyph: "#ffffff", x: 92, y: 29.5 },
  { name: "HTML5", path: siHtml5.path, tile: "#e34f26", glyph: "#ffffff", x: 0.5, y: 15.5 },
  { name: "CSS3", path: siCss.path, tile: "#ffffff", glyph: "#2965f1", full: true, x: 99.5, y: 14.75 },
];
