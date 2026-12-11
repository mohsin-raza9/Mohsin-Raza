import type { CSSProperties } from "react";
import { Box, OnTop } from "@/components/iso/primitives";

const INK = "#141b41";

/** One step along the x axis moves (0.866, 0.5) on screen. */
const step = (distance: number) =>
  ({ "--dx": `${(distance * 0.866).toFixed(1)}px`, "--dy": `${(distance * 0.5).toFixed(1)}px` }) as CSSProperties;

const label = "fill-white font-display text-[15px] font-bold";

/** Data goes in, a model sorts it, a web app shows the result. */
export function HeroScene() {
  return (
    <svg
      viewBox="-212 -196 476 372"
      className="h-auto w-full overflow-visible"
      role="img"
      aria-label="Isometric drawing of data moving into a machine learning model and out to a web app"
    >
      {/* Data */}
      {[0, 28, 56].map((z) => (
        <Box key={z} x={-190} y={-35} z={z} w={70} d={70} h={22} tone="marigold" />
      ))}

      {/* Conveyor into the model */}
      <Box x={-120} y={-14} w={80} d={28} h={8} tone="ink" />
      {[-120, -94, -68, -42].map((x) => (
        <g key={x} className="animate-travel" style={step(26)}>
          <Box x={x} y={-7} z={8} w={14} d={14} h={14} tone="mint" />
        </g>
      ))}

      {/* Model */}
      <Box x={-40} y={-48} w={90} d={90} h={78} />
      <Box x={-33} y={-41} z={78} w={76} d={76} h={8} />
      <OnTop z={86}>
        <path d="M-26 27 C -2 12, 6 -8, 36 -32" fill="none" stroke={INK} strokeWidth={2.5} strokeDasharray="6 5" />
        {[[-20, -24], [-2, -30], [-22, -4], [-6, -10], [12, -28]].map(([cx, cy]) => (
          <circle key={`a${cx}${cy}`} cx={cx} cy={cy} r={4.5} fill="#ff6a55" />
        ))}
        {[[14, 10], [28, -4], [4, 26], [24, 24], [34, 12]].map(([cx, cy]) => (
          <circle key={`b${cx}${cy}`} cx={cx} cy={cy} r={4.5} fill="#2d45e0" />
        ))}
      </OnTop>

      {/* Conveyor out to the app */}
      <Box x={50} y={-14} w={60} d={28} h={8} tone="ink" />
      {[52, 74].map((x) => (
        <g key={x} className="animate-travel" style={step(22)}>
          <Box x={x} y={-7} z={8} w={14} d={14} h={14} tone="coral" />
        </g>
      ))}

      {/* Web app */}
      <Box x={110} y={-65} w={120} d={130} h={14} />
      <OnTop z={14}>
        <rect x={110} y={-65} width={120} height={22} fill={INK} />
        {[120, 130, 140].map((cx) => (
          <circle key={cx} cx={cx} cy={-54} r={3.5} fill="#ffffff" />
        ))}
        <rect x={122} y={-30} width={72} height={10} rx={2} fill={INK} />
        <rect x={122} y={-13} width={54} height={6} rx={2} fill="#8b95c9" />
        <rect x={122} y={4} width={46} height={30} rx={5} fill="#3dd6a5" />
        <rect x={176} y={4} width={42} height={30} rx={5} fill="#d9defa" />
        <rect x={122} y={42} width={48} height={14} rx={7} fill="#ffb000" />
      </OnTop>
      <Box x={196} y={-50} z={34} w={22} d={22} h={22} tone="mint" />

      <text x={-196} y={-36} className={label}>
        Data
      </text>
      <text x={-82} y={36} className={label}>
        Model
      </text>
      <text x={24} y={136} className={label}>
        Web app
      </text>
    </svg>
  );
}
