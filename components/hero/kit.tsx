/** Small drawing kit shared by the website mockups. Everything sits on a 196 x 250 card. */

interface CardProps {
  /** Unique within the page; used for the clip path. */
  id: string;
  frame: string;
  screen: string;
  /** Colour of the dots and address pill in the browser bar. */
  chrome?: string;
  children: React.ReactNode;
}

/** Coloured frame, rounded screen and a little browser bar. */
export function Card({ id, frame, screen, chrome = "#0b0b0b", children }: CardProps) {
  return (
    <svg viewBox="0 0 196 250" className="block size-full" aria-hidden focusable="false">
      <defs>
        <clipPath id={`screen-${id}`}>
          <rect x="8" y="8" width="180" height="234" rx="13" />
        </clipPath>
      </defs>
      <rect width="196" height="250" rx="20" fill={frame} />
      <g clipPath={`url(#screen-${id})`}>
        <rect x="8" y="8" width="180" height="234" fill={screen} />
        <g fill={chrome}>
          <circle cx="18" cy="19" r="2.2" opacity=".5" />
          <circle cx="25.5" cy="19" r="2.2" opacity=".35" />
          <circle cx="33" cy="19" r="2.2" opacity=".22" />
          <rect x="48" y="15" width="100" height="8" rx="4" opacity=".1" />
        </g>
        {children}
      </g>
    </svg>
  );
}

interface TProps extends React.SVGProps<SVGTextElement> {
  size: number;
  weight?: number;
}

/** Text in the site font with slightly tight spacing. */
export function T({ size, weight = 500, children, ...rest }: TProps) {
  return (
    <text fontSize={size} fontWeight={weight} letterSpacing={size >= 14 ? "-0.035em" : "-0.005em"} {...rest}>
      {children}
    </text>
  );
}

/** Pill button with a centred label. */
export function Pill({
  x,
  y,
  w,
  h = 18,
  fill,
  color,
  label,
  size = 8,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  fill: string;
  color: string;
  label: string;
  size?: number;
}) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />
      <T x={x + w / 2} y={y + h / 2 + size * 0.36} size={size} weight={600} fill={color} textAnchor="middle">
        {label}
      </T>
    </>
  );
}
