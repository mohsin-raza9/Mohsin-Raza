/* Illustrations for the calculators and the members app: heart-rate zones, tax, dashboard. */
import { Canvas, layer } from "./Canvas";
import { Block, Disc, Star, T, Tick } from "./kit";

/** A heart-rate zones card with the second zone picked out, and a VO2 max bar. */
export function Fitness({ bg }: { bg: string }) {
  const zones = [
    { h: 26, fill: "#e4e3df" },
    { h: 44, fill: "#16a34a" },
    { h: 62, fill: "#ffc93c" },
    { h: 78, fill: "#ff7a2f" },
    { h: 94, fill: "#e5484d" },
  ];

  return (
    <Canvas bg={bg}>
      <g className={layer.back}>
        <circle cx="344" cy="64" r="118" fill="#fff" opacity=".1" />
        <circle cx="48" cy="346" r="130" fill="#0b0b0b" opacity=".1" />
        <path d="M20 196H96l12-30 18 62 16-44 10 12H392" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" opacity=".55" />
        <Star x={62} y={96} s={12} />
        <Star x={350} y={252} s={9} fill="#ffc93c" />
      </g>

      <g className={layer.mid}>
        <g transform="rotate(-4 200 170)">
          <Block x={70} y={84} w={252} h={170} r={16} />
          <T x={90} y={114} size={15} fill="#0b0b0b">Heart rate zones</T>
          {zones.map((zone, i) => (
            <rect key={i} x={92 + i * 44} y={236 - zone.h} width="32" height={zone.h} rx="8" fill={zone.fill} />
          ))}
          {zones.map((_, i) => (
            <T key={i} x={108 + i * 44} y={250} size={10} weight={500} textAnchor="middle" fill="#0b0b0b" opacity=".55">{`Z${i + 1}`}</T>
          ))}
        </g>
      </g>

      <g className={layer.front}>
        <Disc x={298} y={96} r={28} />
        <path
          transform="translate(298 97)"
          d="M0 14C-18 4 -22 -6 -22 -12C-22 -20 -12 -22 -6 -18C-3 -16 -1 -13 0 -10C1 -13 3 -16 6 -18C12 -22 22 -20 22 -12C22 -6 18 4 0 14Z"
          fill="#e5484d"
        />
        <Block x={98} y={272} w={206} h={52} r={26} fill="#0b0b0b" />
        <T x={122} y={304} size={15} fill="#fff">VO2 max</T>
        <rect x="206" y="294" width="78" height="11" rx="5.5" fill="#fff" opacity=".25" />
        <rect x="206" y="294" width="50" height="11" rx="5.5" fill="#3ddc84" />
        <Tick x={310} y={274} r={15} />
      </g>
    </Canvas>
  );
}

/** A calculator beside a tax-versus-take-home ring. */
export function TaxCalculator({ bg }: { bg: string }) {
  const keys = [0, 1, 2, 3].flatMap((row) => [0, 1, 2].map((col) => ({ row, col })));
  const ring = 2 * Math.PI * 34;

  return (
    <Canvas bg={bg}>
      <g className={layer.back}>
        <circle cx="332" cy="70" r="118" fill="#fff" opacity=".12" />
        <circle cx="56" cy="350" r="126" fill="#0b0b0b" opacity=".08" />
        <path d="M24 120C96 84 150 136 214 100S330 70 392 112" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="1 12" strokeLinecap="round" opacity=".75" />
        <Star x={62} y={86} s={12} />
        <Star x={352} y={306} s={9} fill="#ffc93c" />
      </g>

      <g className={layer.mid}>
        <g transform="rotate(-7 139 199)">
          <Block x={64} y={88} w={150} h={222} r={18} fill="#0b0b0b" />
          <rect x="78" y="102" width="122" height="46" rx="9" fill="#fff" />
          <T x={88} y={120} size={11} weight={500} fill="#0b0b0b" opacity=".55">Monthly salary</T>
          <rect x="88" y="128" width="74" height="10" rx="5" fill="#0b0b0b" />
          {keys.map(({ row, col }) => {
            const equals = row === 3 && col === 2;
            const accent = col === 2 && row < 3;
            return (
              <rect
                key={`${row}-${col}`}
                x={78 + col * 42}
                y={160 + row * 38}
                width="38"
                height="30"
                rx="8"
                fill={equals ? "#ffc93c" : accent ? "#ff4f9a" : "#2c2c2c"}
              />
            );
          })}
        </g>
      </g>

      <g className={layer.front}>
        <g transform="rotate(6 266 205)">
          <Block x={196} y={128} w={140} h={154} r={16} />
          <circle cx="266" cy="198" r="34" fill="none" stroke="#2f6bff" strokeWidth="16" />
          <circle
            cx="266"
            cy="198"
            r="34"
            fill="none"
            stroke="#ffc93c"
            strokeWidth="16"
            strokeDasharray={`${(ring * 0.26).toFixed(1)} ${ring.toFixed(1)}`}
            transform="rotate(-90 266 198)"
          />
          <T x={266} y={262} size={12} weight={500} textAnchor="middle" fill="#0b0b0b">Tax vs take-home</T>
        </g>
        <Tick x={326} y={134} r={16} />
      </g>
    </Canvas>
  );
}

/** A member list with roles, and a sign-in bar with a padlock. */
export function Members({ bg }: { bg: string }) {
  const rows = [
    { y: 128, pill: "#ff4f9a", w: 58 },
    { y: 162, pill: "#ffc93c", w: 46 },
    { y: 196, pill: "#3ddc84", w: 52 },
  ];

  return (
    <Canvas bg={bg}>
      <g className={layer.back}>
        <circle cx="336" cy="72" r="116" fill="#fff" opacity=".12" />
        <circle cx="52" cy="348" r="128" fill="#0b0b0b" opacity=".1" />
        <path d="M30 312C100 268 150 322 214 290S330 262 392 298" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="1 12" strokeLinecap="round" opacity=".75" />
        <Star x={60} y={92} s={12} />
        <Star x={354} y={250} s={9} fill="#ffc93c" />
      </g>

      <g className={layer.mid}>
        <Block x={70} y={90} w={256} h={150} r={16} />
        <T x={90} y={116} size={15} fill="#0b0b0b">Members</T>
        {rows.map((row, i) => (
          <g key={row.y}>
            <circle cx="98" cy={row.y + 12} r="11" fill={["#6b4cff", "#0fb3a3", "#ff7a2f"][i]} />
            <rect x="118" y={row.y + 4} width="96" height="8" rx="4" fill="#0b0b0b" opacity=".75" />
            <rect x="118" y={row.y + 18} width="62" height="7" rx="3.5" fill="#d6d5d1" />
            <rect x={300 - row.w} y={row.y + 3} width={row.w} height="18" rx="9" fill={row.pill} />
          </g>
        ))}
      </g>

      <g className={layer.front}>
        <Block x={96} y={262} w={172} h={56} r={14} fill="#0b0b0b" />
        <T x={116} y={296} size={15} fill="#fff">Sign in</T>
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={200 + i * 16} cy="290" r="4.5" fill="#fff" opacity={0.9 - i * 0.12} />
        ))}
        <Disc x={306} y={268} r={30} />
        <rect x="294" y="268" width="24" height="19" rx="5" fill="#0b0b0b" />
        <path d="M298 268v-7a8 8 0 0 1 16 0v7" fill="none" stroke="#0b0b0b" strokeWidth="4.5" strokeLinecap="round" />
        <Tick x={252} y={264} r={14} />
      </g>
    </Canvas>
  );
}
