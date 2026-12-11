/* Illustrations for the apps and models: telemetry, spam filter, house prices, games. */
import { Canvas, layer } from "./Canvas";
import { Block, Disc, Pointer, Star, T, Tick } from "./kit";

/** Two device formats going in, one clean shape coming out. */
export function Telemetry({ bg }: { bg: string }) {
  return (
    <Canvas bg={bg}>
      <g className={layer.back}>
        <circle cx="340" cy="60" r="120" fill="#fff" opacity=".1" />
        <circle cx="50" cy="340" r="130" fill="#0b0b0b" opacity=".1" />
        <path d="M20 232C90 190 130 260 200 232S330 180 392 214" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="1 12" strokeLinecap="round" opacity=".7" />
        <Star x={196} y={66} s={13} />
        <Star x={338} y={246} s={9} fill="#ffc93c" />
      </g>

      <g className={layer.mid}>
        <g transform="rotate(-6 122 128)">
          <Block x={60} y={80} w={124} h={100} />
          <circle cx="78" cy="100" r="6" fill="#ff5a1f" />
          <T x={91} y={105} size={14} fill="#0b0b0b">Device A</T>
          <rect x="76" y="120" width="72" height="9" rx="4.5" fill="#d6d5d1" />
          <rect x="88" y="137" width="80" height="9" rx="4.5" fill="#2f6bff" opacity=".5" />
          <rect x="88" y="154" width="52" height="9" rx="4.5" fill="#d6d5d1" />
        </g>
        <g transform="rotate(7 280 150)">
          <Block x={218} y={102} w={124} h={100} fill="#ffc93c" />
          <rect x="234" y="116" width="12" height="12" rx="3" fill="#0b0b0b" />
          <T x={253} y={127} size={14} fill="#0b0b0b">Device B</T>
          <rect x="234" y="142" width="90" height="9" rx="4.5" fill="#0b0b0b" opacity=".7" />
          <rect x="234" y="159" width="58" height="9" rx="4.5" fill="#0b0b0b" opacity=".25" />
          <rect x="234" y="176" width="74" height="9" rx="4.5" fill="#0b0b0b" opacity=".25" />
        </g>
        <path d="M122 186C124 214 160 210 178 224M278 208C272 226 244 218 222 226" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </g>

      <g className={layer.front}>
        <Disc x={200} y={228} r={27} />
        <path d="M188 218L200 230L212 218M200 230V242" fill="none" stroke="#2f6bff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <Block x={86} y={264} w={228} h={68} fill="#0b0b0b" />
        <T x={104} y={290} size={14} fill="#fff">One clean shape</T>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={104 + i * 50} y="304" width="40" height="13" rx="6.5" fill={["#3ddc84", "#2f6bff", "#ff4f9a", "#ffc93c"][i]} />
        ))}
        <Tick x={312} y={266} r={17} />
      </g>
    </Canvas>
  );
}

function Envelope({ x, y, w = 74, rotate = 0, fill = "#fff", flap = "#6b4cff" }: { x: number; y: number; w?: number; rotate?: number; fill?: string; flap?: string }) {
  const h = w * 0.68;
  return (
    <g transform={`rotate(${rotate} ${x + w / 2} ${y + h / 2})`}>
      <Block x={x} y={y} w={w} h={h} r={9} fill={fill} />
      <path d={`M${x + 6} ${y + 7}L${x + w / 2} ${y + h * 0.56}L${x + w - 6} ${y + 7}`} fill="none" stroke={flap} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
}

/** Mail passing a shield and being sorted into inbox and spam. */
export function Spam({ bg }: { bg: string }) {
  return (
    <Canvas bg={bg}>
      <g className={layer.back}>
        <circle cx="200" cy="180" r="128" fill="#fff" opacity=".09" />
        <circle cx="200" cy="180" r="86" fill="#fff" opacity=".08" />
        <path d="M70 96C120 60 170 96 190 132M330 92C290 62 236 86 214 132" fill="none" stroke="#fff" strokeWidth="3.5" strokeDasharray="2 11" strokeLinecap="round" />
        <Star x={200} y={68} s={14} fill="#ffc93c" />
        <Star x={46} y={226} s={10} />
        <Star x={356} y={190} s={9} />
      </g>

      <g className={layer.mid}>
        <Envelope x={58} y={92} rotate={-14} />
        <Envelope x={270} y={88} rotate={13} fill="#ffc93c" flap="#0b0b0b" />
        <Envelope x={290} y={176} w={54} rotate={-9} fill="#ff4f9a" flap="#fff" />
        <Envelope x={52} y={182} w={52} rotate={10} />
        <path d="M200 114l62 22v44c0 40-26 66-62 82-36-16-62-42-62-82v-44z" fill="#0b0b0b" opacity=".18" transform="translate(0 10)" />
        <path d="M200 114l62 22v44c0 40-26 66-62 82-36-16-62-42-62-82v-44z" fill="#fff" />
        <path d="M200 130l47 17v33c0 30-19 50-47 64-28-14-47-34-47-64v-33z" fill="#16a34a" />
        <path d="M178 183l16 16 31-33" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <g className={layer.front}>
        <Block x={68} y={272} w={124} h={52} />
        <circle cx="94" cy="298" r="11" fill="#16a34a" />
        <T x={113} y={304} size={18} fill="#0b0b0b">Inbox</T>
        <Block x={208} y={272} w={124} h={52} fill="#0b0b0b" />
        <circle cx="234" cy="298" r="11" fill="#ff5a1f" />
        <path d="M229 293l10 10M239 293l-10 10" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <T x={253} y={304} size={18} fill="#fff">Spam</T>
      </g>
    </Canvas>
  );
}

function House({ x, y, w, h, wall, roof, door = "#0b0b0b" }: { x: number; y: number; w: number; h: number; wall: string; roof: string; door?: string }) {
  return (
    <>
      <rect x={x} y={y + 8} width={w} height={h} fill="#0b0b0b" opacity=".18" />
      <rect x={x} y={y} width={w} height={h} fill={wall} />
      <path d={`M${x - 10} ${y + 4}L${x + w / 2} ${y - w * 0.4}L${x + w + 10} ${y + 4}Z`} fill={roof} stroke={roof} strokeWidth="8" strokeLinejoin="round" />
      <rect x={x + w * 0.14} y={y + h * 0.18} width={w * 0.26} height={h * 0.24} rx="3" fill="#2f6bff" />
      <rect x={x + w * 0.6} y={y + h * 0.18} width={w * 0.26} height={h * 0.24} rx="3" fill="#2f6bff" />
      <path d={`M${x + w * 0.38} ${y + h}V${y + h * 0.66}a${w * 0.12} ${w * 0.12} 0 0 1 ${w * 0.24} 0V${y + h}Z`} fill={door} />
    </>
  );
}

/** A street of houses with a price estimate and a rising line. */
export function Houses({ bg }: { bg: string }) {
  return (
    <Canvas bg={bg}>
      <g className={layer.back}>
        <circle cx="312" cy="96" r="34" fill="#ffc93c" />
        <circle cx="312" cy="96" r="52" fill="#ffc93c" opacity=".25" />
        <path d="M-10 262C70 196 150 214 210 250S340 206 410 236V400H-10Z" fill="#fff" opacity=".14" />
        <path d="M62 112h58a15 15 0 0 0-3-30 22 22 0 0 0-40-6 18 18 0 0 0-15 36z" fill="#fff" />
        <Star x={214} y={84} s={11} />
      </g>

      <g className={layer.mid}>
        <House x={62} y={206} w={72} h={72} wall="#ffc93c" roof="#0b0b0b" />
        <House x={266} y={198} w={74} h={80} wall="#ff8a5b" roof="#7a2e12" door="#fff" />
        <House x={142} y={170} w={118} h={108} wall="#fff" roof="#ff5a1f" />
        <rect x="-10" y="278" width="420" height="130" fill="#0b6f66" />
        <path d="M-10 306H410" stroke="#fff" strokeWidth="4" strokeDasharray="20 18" opacity=".5" />
        <circle cx="48" cy="258" r="24" fill="#16a34a" />
        <rect x="45" y="272" width="6" height="16" fill="#7a4a12" />
      </g>

      <g className={layer.front}>
        <path d="M66 164L104 140L128 152L172 112" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M154 108L177 108L176 131" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <Block x={196} y={246} w={146} h={80} />
        <T x={212} y={272} size={14} weight={500} fill="#6e6d6a">Estimate</T>
        <T x={212} y={309} size={34} weight={700} fill="#0b0b0b">245k</T>
        <Tick x={318} y={272} r={13} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <ellipse cx="94" cy={322 - i * 13} rx="30" ry="11" fill="#b7791f" />
            <ellipse cx="94" cy={317 - i * 13} rx="30" ry="11" fill="#ffc93c" stroke="#e0a21a" strokeWidth="2" />
          </g>
        ))}
      </g>
    </Canvas>
  );
}

/** A game controller in front of a hand of game cards. */
export function Games({ bg }: { bg: string }) {
  return (
    <Canvas bg={bg}>
      <g className={layer.back}>
        <circle cx="200" cy="210" r="140" fill="#fff" opacity=".1" />
        <Star x={72} y={88} s={15} fill="#ffc93c" />
        <Star x={338} y={216} s={11} />
        <Star x={58} y={232} s={9} />
        <path d="M30 330q18-22 36 0t36 0t36 0" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
      </g>

      <g className={layer.mid}>
        <g transform="rotate(-16 118 160)">
          <Block x={72} y={94} w={92} h={128} fill="#6b4cff" />
          <circle cx="118" cy="146" r="24" fill="#ffc93c" />
          <ellipse cx="118" cy="148" rx="40" ry="9" fill="none" stroke="#fff" strokeWidth="5" />
          <rect x="88" y="196" width="60" height="9" rx="4.5" fill="#fff" opacity=".8" />
        </g>
        <g transform="rotate(15 282 160)">
          <Block x={238} y={94} w={92} h={128} fill="#ff5a1f" />
          <path d="M252 178L276 132L292 160L304 144L318 178Z" fill="#fff" />
          <circle cx="308" cy="120" r="9" fill="#ffc93c" />
          <rect x="254" y="196" width="60" height="9" rx="4.5" fill="#fff" opacity=".8" />
        </g>
        <Block x={154} y={72} w={92} h={128} fill="#2f6bff" />
        <path d="M200 98l11 22 24 4-17 17 4 24-22-11-22 11 4-24-17-17 24-4z" fill="#ffc93c" />
        <rect x="170" y="176" width="60" height="9" rx="4.5" fill="#fff" opacity=".8" />
      </g>

      <g className={layer.front}>
        <path d="M130 208h140c40 0 62 38 70 82 6 34-8 48-26 46-22-2-34-36-56-38h-116c-22 2-34 36-56 38-18 2-32-12-26-46 8-44 30-82 70-82z" fill="#0b0b0b" opacity=".2" transform="translate(0 10)" />
        <path d="M130 208h140c40 0 62 38 70 82 6 34-8 48-26 46-22-2-34-36-56-38h-116c-22 2-34 36-56 38-18 2-32-12-26-46 8-44 30-82 70-82z" fill="#fff" />
        <path d="M118 234h18v17h17v18h-17v17h-18v-17h-17v-18h17z" fill="#0b0b0b" />
        <circle cx="281" cy="238" r="11" fill="#ffc93c" />
        <circle cx="260" cy="260" r="11" fill="#2f6bff" />
        <circle cx="302" cy="260" r="11" fill="#ff4f9a" />
        <circle cx="281" cy="282" r="11" fill="#16a34a" />
        <rect x="177" y="240" width="46" height="13" rx="6.5" fill="#d6d5d1" />
        <Pointer x={206} y={270} />
      </g>
    </Canvas>
  );
}
