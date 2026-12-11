/** Shapes shared by every illustration on the site. Flat art with one soft offset shadow. */

interface TProps extends React.SVGProps<SVGTextElement> {
  size: number;
  weight?: number;
}

/** Text in the site font with slightly tight spacing. */
export function T({ size, weight = 600, children, ...rest }: TProps) {
  return (
    <text fontSize={size} fontWeight={weight} letterSpacing={size >= 18 ? "-0.035em" : "-0.01em"} {...rest}>
      {children}
    </text>
  );
}

export function Block({ x, y, w, h, r = 14, fill = "#fff" }: { x: number; y: number; w: number; h: number; r?: number; fill?: string }) {
  return (
    <>
      <rect x={x} y={y + 9} width={w} height={h} rx={r} fill="#0b0b0b" opacity=".18" />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
    </>
  );
}

/** Round badge with the same shadow as a block. */
export function Disc({ x, y, r, fill = "#fff" }: { x: number; y: number; r: number; fill?: string }) {
  return (
    <>
      <circle cx={x} cy={y + 7} r={r} fill="#0b0b0b" opacity=".18" />
      <circle cx={x} cy={y} r={r} fill={fill} />
    </>
  );
}

export function Star({ x, y, s, fill = "#fff" }: { x: number; y: number; s: number; fill?: string }) {
  return <path d={`M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`} fill={fill} />;
}

export function Tick({ x, y, r = 12, fill = "#16a34a", stroke = "#fff" }: { x: number; y: number; r?: number; fill?: string; stroke?: string }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={fill} />
      <path
        d={`M${x - r * 0.45} ${y}l${r * 0.32} ${r * 0.32}l${r * 0.6} ${-r * 0.65}`}
        fill="none"
        stroke={stroke}
        strokeWidth={r * 0.24}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

export function Pointer({ x, y }: { x: number; y: number }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M0 0V38L10 29L17 46L27 42L20 26L33 25Z"
      fill="#0b0b0b"
      stroke="#fff"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
  );
}
