/**
 * Original artwork for the four service cards, drawn in code on 400 x 300.
 * Flat, busy, one strong background colour each. Text inside is sample content.
 */
import { T } from "@/components/hero/kit";
import type { ServiceArtName } from "@/data/services";
import styles from "./home.module.css";

function Art({ fill, children }: { fill: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="block size-full" aria-hidden focusable="false">
      <rect width="400" height="300" fill={fill} />
      {children}
    </svg>
  );
}

/** Soft offset shadow under a rounded block. */
function Block({ x, y, w, h, r = 12, fill = "#fff" }: { x: number; y: number; w: number; h: number; r?: number; fill?: string }) {
  return (
    <>
      <rect x={x} y={y + 9} width={w} height={h} rx={r} fill="#0b0b0b" opacity=".18" />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
    </>
  );
}

function Star({ x, y, s, fill = "#fff" }: { x: number; y: number; s: number; fill?: string }) {
  return <path d={`M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`} fill={fill} />;
}

function Pointer({ x, y }: { x: number; y: number }) {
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

/** A business site on a laptop and the same site on a phone. */
function Website() {
  return (
    <Art fill="#ffc93c">
      <circle cx="352" cy="42" r="86" fill="#ffdb70" />
      <circle cx="26" cy="288" r="70" fill="#ff9f1c" />
      <g transform="rotate(-4 170 150)">
        <Block x={38} y={42} w={264} h={204} r={14} />
        <circle cx="54" cy="58" r="4.5" fill="#ff5a1f" />
        <circle cx="68" cy="58" r="4.5" fill="#ffc93c" />
        <circle cx="82" cy="58" r="4.5" fill="#16a34a" />
        <rect x="110" y="52" width="120" height="12" rx="6" fill="#f0f0ec" />
        <rect x="52" y="74" width="236" height="96" rx="9" fill="#2f6bff" />
        <circle cx="252" cy="100" r="13" fill="#fff" />
        <path d="M52 170L118 120L160 150L204 112L288 170Z" fill="#16a34a" />
        <path d="M120 170L204 130L288 164V170Z" fill="#7ee0a1" />
        <T x="66" y="100" size={18} weight={700} fill="#fff">Fresh bread,</T>
        <T x="66" y="120" size={18} weight={700} fill="#fff">baked daily.</T>
        <rect x="66" y="132" width="68" height="22" rx="11" fill="#fff" />
        <T x="100" y="147" size={11} weight={700} fill="#0b0b0b" textAnchor="middle">Order now</T>
        {["#ffe3d3", "#fff0c2", "#dcf7e5"].map((tint, i) => (
          <g key={tint}>
            <rect x={52 + i * 81} y="180" width="74" height="54" rx="8" fill={tint} />
            <ellipse cx={89 + i * 81} cy="201" rx="21" ry="13" fill={["#ff5a1f", "#e39b2d", "#16a34a"][i]} />
            <rect x={66 + i * 81} y="221" width="46" height="5" rx="2.5" fill="#0b0b0b" opacity=".6" />
          </g>
        ))}
      </g>

      <g transform="rotate(8 312 198)">
        <Block x={272} y={112} w={86} h={170} r={18} fill="#0b0b0b" />
        <rect x="278" y="118" width="74" height="158" rx="13" fill="#fff" />
        <rect x="303" y="123" width="24" height="7" rx="3.5" fill="#0b0b0b" />
        <rect x="284" y="136" width="62" height="56" rx="7" fill="#2f6bff" />
        <path d="M284 192L304 166L318 180L330 170L346 192Z" fill="#16a34a" />
        <T x="290" y="153" size={9.5} weight={700} fill="#fff">Fresh bread</T>
        <rect x="284" y="199" width="62" height="18" rx="9" fill="#0b0b0b" />
        <rect x="284" y="223" width="29" height="30" rx="6" fill="#ffe3d3" />
        <rect x="317" y="223" width="29" height="30" rx="6" fill="#dcf7e5" />
        <rect x="284" y="258" width="62" height="5" rx="2.5" fill="#e6e5e2" />
      </g>

      <g transform="rotate(7 70 262)">
        <Block x={26} y={246} w={86} h={32} r={16} />
        {["#2f6bff", "#ff4f9a", "#16a34a", "#6b4cff"].map((c, i) => (
          <circle key={c} cx={44 + i * 17} cy="262" r="7" fill={c} />
        ))}
      </g>
      <Pointer x={128} y={142} />
      <Star x={370} y={96} s={13} />
      <Star x={22} y={40} s={11} />
    </Art>
  );
}

/** A dashboard with a couple of live cards popping out of it. */
function WebApp() {
  const bars = [30, 46, 38, 60, 52, 74, 66];
  return (
    <Art fill="#2f6bff">
      {Array.from({ length: 9 }, (_, i) => (
        <path key={`v${i}`} d={`M${i * 50} 0V300`} stroke="#fff" strokeOpacity=".12" />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <path key={`h${i}`} d={`M0 ${i * 50}H400`} stroke="#fff" strokeOpacity=".12" />
      ))}

      <g transform="rotate(3 200 168)">
        <Block x={42} y={58} w={304} h={226} r={16} />
        <path d="M58 58H108V284H58C49 284 42 277 42 268V74C42 65 49 58 58 58Z" fill="#121a3d" />
        <circle cx="75" cy="84" r="11" fill="#ffc93c" />
        {[114, 140, 166, 192].map((y, i) => (
          <rect key={y} x="56" y={y} width="38" height="10" rx="5" fill="#fff" opacity={i ? 0.22 : 0.95} />
        ))}
        <T x="122" y="86" size={15} weight={700} fill="#0b0b0b">Today</T>
        <rect x="266" y="73" width="66" height="19" rx="9.5" fill="#dcf7e5" />
        <circle cx="277" cy="82.5" r="3.5" fill="#16a34a" />
        <T x="286" y="86.5" size={10} weight={600} fill="#0f6b32">Synced</T>
        {["#eaf0ff", "#fff0c2", "#ffe6ef"].map((tint, i) => (
          <g key={tint}>
            <rect x={122 + i * 72} y="100" width="66" height="46" rx="9" fill={tint} />
            <T x={130 + i * 72} y="115" size={9} fill="#5a5a57">{["Orders", "Users", "Tasks"][i]}</T>
            <T x={130 + i * 72} y="137" size={18} weight={700} fill="#0b0b0b">{["128", "46", "9"][i]}</T>
          </g>
        ))}
        <rect x="122" y="154" width="210" height="76" rx="9" fill="#f5f5f3" />
        {bars.map((h, i) => (
          <rect key={i} x={134 + i * 28} y={222 - h * 0.82} width="16" height={h * 0.82} rx="4" fill={i === 5 ? "#ff5a1f" : "#2f6bff"} />
        ))}
        {[240, 262].map((y, i) => (
          <g key={y}>
            <circle cx="132" cy={y + 6} r="8" fill={i ? "#ff4f9a" : "#6b4cff"} />
            <rect x="148" y={y + 3} width={i ? 70 : 92} height="6" rx="3" fill="#0b0b0b" opacity=".55" />
            <rect x="286" y={y} width="46" height="13" rx="6.5" fill={i ? "#fff0c2" : "#dcf7e5"} />
          </g>
        ))}
      </g>

      <g transform="rotate(7 308 46)">
        <Block x={232} y={20} w={152} h={50} r={14} />
        <circle cx="258" cy="45" r="14" fill="#ffc93c" />
        <path d="M258 37C252 37 252 43 251 50H265C264 43 264 37 258 37ZM255 52a3 3 0 0 0 6 0Z" fill="#0b0b0b" />
        <T x="280" y="42" size={12} weight={700} fill="#0b0b0b">New order</T>
        <T x="280" y="58" size={10} fill="#6e6d6a">just now</T>
      </g>
      <g transform="rotate(-9 62 238)">
        <Block x={16} y={218} w={104} h={44} r={14} fill="#ffc93c" />
        <rect x="28" y="230" width="38" height="20" rx="10" fill="#0b0b0b" />
        <circle cx="56" cy="240" r="7.5" fill="#fff" />
        <T x="74" y="244" size={12} weight={700} fill="#0b0b0b">Auto</T>
      </g>
      <Star x={30} y={46} s={14} />
      <Star x={372} y={244} s={11} fill="#ffc93c" />
    </Art>
  );
}

/** A search result being tidied up. No rankings or scores are promised. */
function Seo() {
  return (
    <Art fill="#b8ee6a">
      <circle cx="48" cy="46" r="92" fill="#cdf58f" />
      <circle cx="378" cy="282" r="110" fill="#8fd63f" />

      <g transform="rotate(-3 190 54)">
        <Block x={38} y={30} w={304} h={48} r={24} />
        <circle cx="66" cy="53" r="8.5" fill="none" stroke="#0b0b0b" strokeWidth="3" />
        <path d="M72 59L79 66" stroke="#0b0b0b" strokeWidth="3" strokeLinecap="round" />
        <T x="92" y="59" size={16} fill="#0b0b0b">bakery near me</T>
        <rect x="278" y="40" width="52" height="28" rx="14" fill="#0b0b0b" />
        <path d="M296 54H312M306 48L312 54L306 60" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <g transform="rotate(2 170 170)">
        <Block x={26} y={104} w={272} h={110} r={16} />
        <circle cx="50" cy="130" r="10" fill="#ff5a1f" />
        <T x="68" y="128" size={11} weight={600} fill="#0b0b0b">Your Bakery</T>
        <T x="68" y="140" size={9.5} fill="#6e6d6a">yourbakery.pk</T>
        <T x="40" y="164" size={16} weight={700} fill="#1a47c9">Fresh bread, baked daily</T>
        <rect x="40" y="176" width="228" height="7" rx="3.5" fill="#d6d5d1" />
        <rect x="40" y="190" width="186" height="7" rx="3.5" fill="#d6d5d1" />
      </g>

      <g transform="rotate(7 318 208)">
        <Block x={262} y={150} w={116} h={128} r={14} fill="#0b0b0b" />
        {["Titles", "Sitemap", "Speed", "Mobile"].map((label, i) => (
          <g key={label}>
            <circle cx="282" cy={173 + i * 27} r="9" fill="#b8ee6a" />
            <path d={`M278 ${173 + i * 27}l3 3l6-6`} fill="none" stroke="#0b0b0b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <T x="298" y={177 + i * 27} size={12.5} weight={600} fill="#fff">{label}</T>
          </g>
        ))}
      </g>

      <g>
        <path d="M130 266L94 300" stroke="#0b0b0b" strokeWidth="18" strokeLinecap="round" />
        <circle cx="160" cy="240" r="39" fill="#fff" stroke="#0b0b0b" strokeWidth="9" />
        <T x="160" y="249" size={26} weight={700} fill="#0b0b0b" textAnchor="middle">{"</>"}</T>
        <path d="M138 228Q144 213 161 210" fill="none" stroke="#b8ee6a" strokeWidth="5" strokeLinecap="round" />
      </g>
      <Star x={366} y={104} s={14} />
      <Star x={28} y={252} s={9} fill="#0b0b0b" />
    </Art>
  );
}

/** Mail goes in, a model reads it, and it comes out sorted. */
function Automation() {
  const envelope = (x: number, y: number, turn: number, fill: string) => (
    <g key={y} transform={`rotate(${turn} ${x + 38} ${y + 26})`}>
      <Block x={x} y={y} w={76} h={52} r={9} fill={fill} />
      <path d={`M${x + 4} ${y + 6}L${x + 38} ${y + 30}L${x + 72} ${y + 6}`} fill="none" stroke="#0b0b0b" strokeWidth="3" strokeLinejoin="round" />
    </g>
  );

  return (
    <Art fill="#6b4cff">
      <circle cx="200" cy="150" r="128" fill="#7a5eff" />
      <circle cx="200" cy="150" r="92" fill="#8a72ff" />

      <g fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="7 5" strokeLinecap="round">
        <path className={styles.flow} d="M100 66C140 70 134 140 156 146" />
        <path className={styles.flow} d="M100 150H154" />
        <path className={styles.flow} d="M100 236C140 232 134 162 156 154" />
        <path className={styles.flow} d="M246 144C278 138 262 92 292 90" />
        <path className={styles.flow} d="M246 158C278 164 262 212 292 214" />
      </g>

      {envelope(24, 40, -9, "#fff")}
      {envelope(18, 124, 5, "#ffc93c")}
      {envelope(26, 210, -4, "#fff")}

      <g>
        {[0, 1, 2].map((i) => (
          <g key={i} fill="#fff">
            <rect x={174 + i * 22} y="90" width="9" height="16" rx="3" />
            <rect x={174 + i * 22} y="194" width="9" height="16" rx="3" />
            <rect x="140" y={124 + i * 22} width="16" height="9" rx="3" />
            <rect x="244" y={124 + i * 22} width="16" height="9" rx="3" />
          </g>
        ))}
        <Block x={152} y={102} w={96} h={96} r={24} />
        <path d="M200 118C204 140 210 146 232 150C210 154 204 160 200 182C196 160 190 154 168 150C190 146 196 140 200 118Z" fill="#6b4cff" />
      </g>

      <g transform="rotate(5 332 88)">
        <Block x={288} y={60} w={92} h={60} r={14} />
        <circle cx="310" cy="90" r="12" fill="#16a34a" />
        <path d="M304 90l4 4l8-9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <T x="328" y="95" size={14} weight={700} fill="#0b0b0b">Inbox</T>
      </g>
      <g transform="rotate(-6 332 214)">
        <Block x={288} y={184} w={92} h={60} r={14} fill="#ff5a1f" />
        <circle cx="310" cy="214" r="12" fill="#fff" />
        <path d="M305 209l10 10M315 209l-10 10" stroke="#ff5a1f" strokeWidth="3" strokeLinecap="round" />
        <T x="328" y="219" size={14} weight={700} fill="#fff">Spam</T>
      </g>

      <Star x={128} y={36} s={15} />
      <Star x={270} y={264} s={12} fill="#ffc93c" />
      <Star x={366} y={28} s={10} />
      <Star x={150} y={266} s={7} />
    </Art>
  );
}

export const serviceArt: Record<ServiceArtName, () => React.ReactNode> = {
  website: Website,
  app: WebApp,
  seo: Seo,
  ai: Automation,
};
