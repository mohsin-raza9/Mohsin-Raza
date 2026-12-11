/**
 * Tiny isometric drawing kit. World coordinates are (x, y, z):
 * x runs down to the right, y down to the left, z straight up.
 */
const COS = 0.866;
const SIN = 0.5;
const INK = "#141b41";

export const isoTones = {
  white: { top: "#ffffff", left: "#d9defa", right: "#b4bde6" },
  cobalt: { top: "#6b80f7", left: "#2d45e0", right: "#1f31ae" },
  marigold: { top: "#ffcb52", left: "#ffb000", right: "#d28f00" },
  mint: { top: "#78ebc7", left: "#3dd6a5", right: "#22a77d" },
  coral: { top: "#ff9a8a", left: "#ff6a55", right: "#d6462f" },
  ink: { top: "#38427a", left: "#232c60", right: "#171f4b" },
} as const;

export type IsoTone = keyof typeof isoTones;

type Point = [number, number, number];

export function points(list: Point[]) {
  return list.map(([x, y, z]) => `${((x - y) * COS).toFixed(2)},${((x + y) * SIN - z).toFixed(2)}`).join(" ");
}

interface BoxProps {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  tone?: IsoTone;
}

export function Box({ x, y, z = 0, w, d, h, tone = "white" }: BoxProps) {
  const color = isoTones[tone];
  const top = z + h;

  return (
    <g stroke={INK} strokeWidth={1.4} strokeLinejoin="round">
      <polygon fill={color.left} points={points([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, top], [x, y + d, top]])} />
      <polygon fill={color.right} points={points([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, top], [x + w, y, top]])} />
      <polygon fill={color.top} points={points([[x, y, top], [x + w, y, top], [x + w, y + d, top], [x, y + d, top]])} />
    </g>
  );
}

/** Paints flat shapes on a horizontal surface at height z. Children use (x, y). */
export function OnTop({ z, children }: { z: number; children: React.ReactNode }) {
  return <g transform={`matrix(${COS} ${SIN} ${-COS} ${SIN} 0 ${-z})`}>{children}</g>;
}

/** Paints on the front-left face at depth y. Children use (x, distance below zTop). */
export function OnLeft({ y, zTop, children }: { y: number; zTop: number; children: React.ReactNode }) {
  return <g transform={`matrix(${COS} ${SIN} 0 1 ${-y * COS} ${y * SIN - zTop})`}>{children}</g>;
}

/** Paints on the front-right face at x. Children use (distance from its left edge, distance below zTop). */
export function OnRight({ x, yMax, zTop, children }: { x: number; yMax: number; zTop: number; children: React.ReactNode }) {
  return (
    <g transform={`matrix(${COS} ${-SIN} 0 1 ${(x - yMax) * COS} ${(x + yMax) * SIN - zTop})`}>{children}</g>
  );
}
