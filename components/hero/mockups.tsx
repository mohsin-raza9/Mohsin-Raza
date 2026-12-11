/**
 * Eight original website and app designs, drawn in code.
 * Five show Mohsin's own projects; three are concept sites for small businesses.
 * The names and figures inside the screens are sample content.
 */
import { Card, Pill, T } from "./kit";

/** Telemetry Data Unifier: a dark dashboard. */
function Telemetry() {
  return (
    <Card id="telemetry" frame="#2f6bff" screen="#10162f" chrome="#ffffff">
      <T x="18" y="47" size={15} weight={700} fill="#fff">Telemetry</T>
      <Pill x={142} y={36} w={36} h={14} fill="#123b2c" color="#4ade80" label="Live" size={7} />
      <rect x="18" y="58" width="76" height="40" rx="8" fill="#1c244a" />
      <rect x="100" y="58" width="78" height="40" rx="8" fill="#1c244a" />
      <T x="26" y="72" size={7} fill="#9aa5d6">Devices</T>
      <T x="26" y="90" size={15} weight={700} fill="#fff">248</T>
      <T x="108" y="72" size={7} fill="#9aa5d6">Formats</T>
      <T x="108" y="90" size={15} weight={700} fill="#fff">2 → 1</T>
      <rect x="18" y="104" width="160" height="72" rx="8" fill="#1c244a" />
      <path d="M26 158L46 142L64 149L84 124L102 134L122 118L142 128L170 112V168H26Z" fill="#2dd4bf" opacity=".18" />
      <path d="M26 158L46 142L64 149L84 124L102 134L122 118L142 128L170 112" fill="none" stroke="#2dd4bf" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="170" cy="112" r="3.4" fill="#fff" />
      <rect x="18" y="182" width="160" height="70" rx="8" fill="#1c244a" />
      {[26, 18, 34, 28, 42, 30, 46, 38].map((h, i) => (
        <rect key={i} x={28 + i * 18} y={236 - h} width="10" height={h} rx="3" fill={i % 2 ? "#6b4cff" : "#2f6bff"} />
      ))}
    </Card>
  );
}

/** Concept: a small beauty store. */
function Store() {
  return (
    <Card id="store" frame="#ff4f9a" screen="#fff1f6">
      <T x="18" y="44" size={12} weight={800} fill="#4a0e2a">petal.</T>
      <circle cx="170" cy="40" r="8" fill="#4a0e2a" />
      <T x="170" y="43" size={8} weight={700} fill="#fff" textAnchor="middle">2</T>
      <T x="18" y="68" size={18} weight={700} fill="#4a0e2a">Soft skin,</T>
      <T x="18" y="87" size={18} weight={700} fill="#4a0e2a">every day.</T>
      <Pill x={18} y={95} w={56} h={16} fill="#4a0e2a" color="#fff" label="Shop now" size={7.5} />
      <rect x="18" y="119" width="160" height="72" rx="12" fill="#ffc9de" />
      <circle cx="146" cy="142" r="30" fill="#ffe0ec" />
      <rect x="62" y="138" width="24" height="46" rx="6" fill="#ff4f9a" />
      <rect x="68" y="129" width="12" height="11" rx="2" fill="#4a0e2a" />
      <rect x="94" y="152" width="34" height="32" rx="8" fill="#fff" />
      <rect x="96" y="144" width="30" height="10" rx="3" fill="#ffc93c" />
      <rect x="134" y="132" width="16" height="52" rx="8" fill="#6b4cff" />
      <rect x="40" y="165" width="16" height="19" rx="7" fill="#fff" />
      {[18, 101].map((x, i) => (
        <g key={x}>
          <rect x={x} y="197" width="77" height="52" rx="10" fill="#fff" />
          <circle cx={x + 18} cy="215" r="10" fill={i ? "#ffc93c" : "#ff9cc2"} />
          <rect x={x + 34} y="208" width="32" height="4" rx="2" fill="#4a0e2a" opacity=".7" />
          <T x={x + 34} y="224" size={8} weight={700} fill="#4a0e2a">{i ? "Rs 1,850" : "Rs 2,400"}</T>
        </g>
      ))}
    </Card>
  );
}

/** House Price Predictor. */
function House() {
  return (
    <Card id="house" frame="#0ea5e9" screen="#e6f5ff">
      <T x="18" y="49" size={17} weight={700} fill="#082f49">What’s your</T>
      <T x="18" y="68" size={17} weight={700} fill="#082f49">home worth?</T>
      <circle cx="157" cy="90" r="14" fill="#ffc93c" />
      <ellipse cx="98" cy="164" rx="92" ry="20" fill="#86d989" />
      <rect x="54" y="112" width="76" height="52" fill="#fff" />
      <path d="M46 116L92 80L138 116Z" fill="#ff5a1f" />
      <rect x="82" y="134" width="20" height="30" rx="2" fill="#2f6bff" />
      <rect x="60" y="124" width="15" height="15" rx="2" fill="#ffc93c" />
      <rect x="109" y="124" width="15" height="15" rx="2" fill="#ffc93c" />
      <rect x="146" y="128" width="5" height="36" fill="#7c4a21" />
      <circle cx="148" cy="124" r="16" fill="#22a45a" />
      <rect x="18" y="172" width="160" height="64" rx="12" fill="#fff" />
      <T x="28" y="188" size={7.5} fill="#64748b">Estimated price</T>
      <T x="28" y="208" size={18} weight={700} fill="#082f49">Rs 1.45 Cr</T>
      <rect x="28" y="219" width="140" height="5" rx="2.5" fill="#e2e8f0" />
      <rect x="28" y="219" width="92" height="5" rx="2.5" fill="#0ea5e9" />
      <circle cx="120" cy="221.5" r="6" fill="#fff" stroke="#0ea5e9" strokeWidth="2.4" />
    </Card>
  );
}

/** Concept: a coffee shop with online ordering. */
function Cafe() {
  return (
    <Card id="cafe" frame="#ff5a1f" screen="#ffd37a" chrome="#3b1503">
      <T x="18" y="44" size={11} weight={800} fill="#3b1503">KETTLE &amp; CO</T>
      <rect x="160" y="37" width="18" height="2.4" rx="1.2" fill="#3b1503" />
      <rect x="164" y="43" width="14" height="2.4" rx="1.2" fill="#3b1503" />
      <T x="18" y="71" size={21} weight={800} fill="#3b1503">Coffee,</T>
      <T x="18" y="94" size={21} weight={800} fill="#3b1503">done slow.</T>
      <circle cx="80" cy="153" r="46" fill="#ffbe3d" />
      <g transform="translate(-18 0)">
        <path d="M85 122c-6-8 6-11 0-20M100 118c-6-8 6-11 0-20M115 122c-6-8 6-11 0-20" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M66 132h62v18a31 31 0 0 1-62 0Z" fill="#fff" />
        <path d="M128 137h5a11 11 0 0 1 0 22h-8" fill="none" stroke="#fff" strokeWidth="6" />
        <ellipse cx="97" cy="132" rx="31" ry="5" fill="#7a3b12" />
        <ellipse cx="97" cy="183" rx="46" ry="6" fill="#ff5a1f" />
      </g>
      <Pill x={18} y={196} w={80} h={20} fill="#3b1503" color="#fff" label="Order ahead" size={8.5} />
      {["Latte", "Mocha", "Cold brew"].map((name, i) => (
        <g key={name}>
          <rect x={18 + i * 54} y="224" width="50" height="24" rx="8" fill="#fff" opacity=".75" />
          <T x={43 + i * 54} y="237" size={7} weight={600} fill="#3b1503" textAnchor="middle">{name}</T>
        </g>
      ))}
    </Card>
  );
}

/** Email Spam Detection. */
function Spam() {
  return (
    <Card id="spam" frame="#6b4cff" screen="#f3f0ff">
      <T x="18" y="47" size={15} weight={700} fill="#1e1147">Spam check</T>
      <T x="18" y="60" size={7.5} fill="#6f6690">Paste an email. Get an answer.</T>
      <rect x="18" y="69" width="160" height="66" rx="10" fill="#fff" />
      <T x="28" y="85" size={8} weight={700} fill="#1e1147">Subject: You have WON!!</T>
      {[142, 128, 136, 84].map((w, i) => (
        <rect key={i} x="28" y={93 + i * 9} width={w - 8} height="3.6" rx="1.8" fill="#1e1147" opacity=".16" />
      ))}
      <rect x="18" y="141" width="160" height="62" rx="10" fill="#1e1147" />
      <Pill x={28} y={150} w={46} h={17} fill="#ff4f6d" color="#fff" label="Spam" size={8.5} />
      <T x="168" y="163" size={14} weight={700} fill="#fff" textAnchor="end">98%</T>
      <rect x="28" y="177" width="140" height="6" rx="3" fill="#fff" opacity=".14" />
      <rect x="28" y="177" width="136" height="6" rx="3" fill="#ff4f6d" />
      <T x="28" y="195" size={7} fill="#b9b2dd">Confidence that this is spam</T>
      <Pill x={18} y={211} w={160} h={22} fill="#6b4cff" color="#fff" label="Check message" size={9} />
    </Card>
  );
}

/** Concept: clinic appointments. */
function Booking() {
  return (
    <Card id="booking" frame="#16a34a" screen="#effaf2">
      <rect x="165" y="35" width="13" height="13" rx="4" fill="#16a34a" />
      <path d="M171.5 38v7M168 41.5h7" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <T x="160" y="45" size={10} weight={700} fill="#06351a" textAnchor="end">Leaf Clinic</T>
      <T x="178" y="72" size={18} weight={700} fill="#06351a" textAnchor="end">Book a visit</T>
      <T x="178" y="85" size={7.5} fill="#4d6b58" textAnchor="end">Pick a day. No phone calls.</T>
      <rect x="18" y="94" width="160" height="90" rx="10" fill="#fff" />
      {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
        <T key={i} x={32 + i * 22} y="108" size={7} weight={700} fill="#8aa495" textAnchor="middle">{day}</T>
      ))}
      {Array.from({ length: 21 }, (_, i) => {
        const x = 32 + (i % 7) * 22;
        const y = 124 + Math.floor(i / 7) * 22;
        const picked = i === 9;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="8.5" fill={picked ? "#16a34a" : "#eef7f0"} />
            <T x={x} y={y + 2.6} size={7.5} weight={600} fill={picked ? "#fff" : "#06351a"} textAnchor="middle">{i + 6}</T>
          </g>
        );
      })}
      {["10:00", "11:30", "2:15"].map((time, i) => (
        <g key={time}>
          <rect x={18 + i * 55} y="190" width="50" height="18" rx="6" fill={i === 1 ? "#06351a" : "#fff"} />
          <T x={43 + i * 55} y="202" size={8} weight={600} fill={i === 1 ? "#fff" : "#06351a"} textAnchor="middle">{time}</T>
        </g>
      ))}
      <Pill x={18} y={214} w={160} h={22} fill="#16a34a" color="#fff" label="Confirm booking" size={9} />
    </Card>
  );
}

/** GameVerse: a browser game hub. */
function GameVerse() {
  return (
    <Card id="game" frame="#ff2e88" screen="#1d0f45" chrome="#ffffff">
      <T x="178" y="45" size={13} weight={800} fill="#fff" textAnchor="end">GameVerse</T>
      <rect x="18" y="54" width="160" height="84" rx="12" fill="#4527a8" />
      <circle cx="62" cy="94" r="27" fill="#ff5a1f" />
      <ellipse cx="62" cy="94" rx="42" ry="10" fill="none" stroke="#ffc93c" strokeWidth="4" transform="rotate(-20 62 94)" />
      {[[34, 68], [100, 62], [92, 124], [168, 66], [40, 128]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#fff" />
      ))}
      <T x="168" y="96" size={14} weight={700} fill="#fff" textAnchor="end">Star Run</T>
      <Pill x={126} y={106} w={42} h={17} fill="#fff" color="#1d0f45" label="Play" size={8} />
      <T x="178" y="154" size={8.5} weight={700} fill="#fff" textAnchor="end">Popular now</T>
      {["#2dd4bf", "#ffc93c", "#2f6bff", "#ff4f9a"].map((color, i) => {
        const x = 18 + (i % 2) * 83;
        const y = 162 + Math.floor(i / 2) * 45;
        return <rect key={color} x={x} y={y} width="77" height="39" rx="9" fill={color} />;
      })}
      <path d="M48 191l8-17 8 17Z" fill="#1d0f45" />
      <circle cx="139" cy="181" r="9" fill="#1d0f45" />
      <rect x="48" y="219" width="17" height="17" rx="4" fill="#fff" />
      <path d="M132 218l14 8-14 8Z" fill="#fff" />
    </Card>
  );
}

/** Python Desktop Tools. */
function Tools() {
  return (
    <Card id="tools" frame="#ffc93c" screen="#fff8e1">
      <T x="178" y="49" size={16} weight={700} fill="#211a02" textAnchor="end">Python tools</T>
      <T x="178" y="62" size={7.5} fill="#7a6c35" textAnchor="end">Small apps for daily jobs</T>
      <rect x="18" y="71" width="160" height="88" rx="10" fill="#151515" />
      <g fontFamily="ui-monospace, monospace">
        <T x="74" y="88" size={7.5} fill="#7ee787">$ python bmi.py</T>
        <T x="74" y="101" size={7.5} fill="#fff">height 1.75 weight 70</T>
        <T x="74" y="114" size={7.5} fill="#ffc93c">BMI 22.9 saved</T>
        <T x="74" y="132" size={7.5} fill="#7ee787">$ python passgen.py</T>
        <T x="74" y="145" size={7.5} fill="#79c0ff">k9#Tq2!vLm8x</T>
      </g>
      {[
        ["BMI tracker", "#ff5a1f"],
        ["Password maker", "#2f6bff"],
        ["Chat rooms", "#16a34a"],
      ].map(([name, color], i) => (
        <g key={name}>
          <rect x="18" y={166 + i * 27} width="160" height="23" rx="8" fill="#fff" />
          <rect x="158" y={171 + i * 27} width="13" height="13" rx="4" fill={color} />
          <T x="150" y={180.5 + i * 27} size={8.5} weight={600} fill="#211a02" textAnchor="end">{name}</T>
        </g>
      ))}
    </Card>
  );
}

export interface Mockup {
  Art: () => React.JSX.Element;
  title: string;
  kind: string;
}

/** Left to right across the fan. The two in the middle are seen first. */
export const mockups: Mockup[] = [
  { Art: Telemetry, title: "Telemetry Unifier", kind: "Data tool" },
  { Art: Store, title: "Petal", kind: "Concept store" },
  { Art: House, title: "House Price Predictor", kind: "AI app" },
  { Art: Cafe, title: "Kettle & Co", kind: "Concept website" },
  { Art: Spam, title: "Spam Detection", kind: "AI app" },
  { Art: Booking, title: "Leaf Clinic", kind: "Concept booking site" },
  { Art: GameVerse, title: "GameVerse", kind: "Web app, in progress" },
  { Art: Tools, title: "Python Tools", kind: "Desktop apps" },
];
