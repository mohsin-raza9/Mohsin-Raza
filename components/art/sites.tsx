/* Illustrations for sites and tools: shop, cafe, subtitle library, desktop tools. */
import { Canvas, layer } from "./Canvas";
import { Block, Disc, Pointer, Star, T, Tick } from "./kit";

/** A shop front with its products and a bag. */
export function Store({ bg }: { bg: string }) {
  return (
    <Canvas bg={bg}>
      <g className={layer.back}>
        <circle cx="344" cy="76" r="96" fill="#fff" opacity=".14" />
        <path d="M30 322C34 248 62 214 96 206C98 262 74 300 30 322Z" fill="#16a34a" />
        <path d="M36 316C52 282 66 254 90 214" stroke="#0b6b30" strokeWidth="4" fill="none" strokeLinecap="round" />
        <Star x={70} y={92} s={13} />
        <Star x={352} y={190} s={10} fill="#ffc93c" />
      </g>

      <g className={layer.mid}>
        <Block x={84} y={112} w={232} h={196} r={16} />
        <rect x="100" y="164" width="140" height="102" rx="10" fill="#ffe6ef" />
        <rect x="116" y="196" width="28" height="58" rx="9" fill="#6b4cff" />
        <rect x="123" y="182" width="14" height="16" rx="3" fill="#0b0b0b" />
        <rect x="154" y="212" width="36" height="42" rx="12" fill="#ffc93c" />
        <rect x="158" y="202" width="28" height="12" rx="4" fill="#fff" />
        <rect x="200" y="188" width="24" height="66" rx="12" fill="#16a34a" />
        <rect x="206" y="172" width="12" height="18" rx="4" fill="#0b0b0b" />
        <rect x="108" y="254" width="124" height="6" rx="3" fill="#c98aa6" />
        <rect x="252" y="164" width="48" height="130" rx="8" fill="#2f6bff" />
        <circle cx="262" cy="232" r="4" fill="#fff" />
        {/* striped awning */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${76 + i * 41.4} 94h41.4v46a20.7 20.7 0 0 1-41.4 0z`} fill={i % 2 ? "#fff" : "#ff3d6e"} />
        ))}
        <rect x="70" y="80" width="260" height="22" rx="11" fill="#0b0b0b" />
      </g>

      <g className={layer.front}>
        <path d="M268 238a22 24 0 0 1 44 0" fill="none" stroke="#0b0b0b" strokeWidth="7" />
        <Block x={252} y={236} w={76} h={80} r={12} fill="#ffc93c" />
        <circle cx="274" cy="254" r="4" fill="#0b0b0b" />
        <circle cx="306" cy="254" r="4" fill="#0b0b0b" />
        <Disc x={86} y={170} r={30} fill="#0b0b0b" />
        <T x={86} y={177} size={19} weight={700} fill="#fff" textAnchor="middle">$24</T>
        <Block x={106} y={272} w={118} h={42} r={21} fill="#0b0b0b" />
        <T x={165} y={299} size={16} fill="#fff" textAnchor="middle">Add to bag</T>
        <Pointer x={214} y={290} />
      </g>
    </Canvas>
  );
}

/** A cup of coffee, a pastry and the cafe's menu. */
export function Cafe({ bg }: { bg: string }) {
  return (
    <Canvas bg={bg}>
      <g className={layer.back}>
        <circle cx="62" cy="66" r="108" fill="#fff" opacity=".12" />
        <ellipse cx="200" cy="360" rx="260" ry="86" fill="#0b0b0b" opacity=".12" />
        {[
          [66, 126, -30], [336, 232, 24], [188, 82, 50], [352, 96, -16],
        ].map(([x, y, r]) => (
          <g key={`${x}-${y}`} transform={`rotate(${r} ${x} ${y})`}>
            <ellipse cx={x} cy={y} rx="11" ry="15" fill="#5a2a0c" />
            <path d={`M${x} ${y - 13}q-6 13 0 26`} stroke="#c98a55" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        ))}
      </g>

      <g className={layer.mid}>
        <g transform="rotate(6 274 150)">
          <Block x={216} y={80} w={116} h={152} />
          <T x={232} y={110} size={21} weight={700} fill="#0b0b0b">Menu</T>
          {["#ff5a1f", "#6b4cff", "#16a34a", "#2f6bff"].map((dot, i) => (
            <g key={dot}>
              <circle cx="238" cy={134 + i * 24} r="6" fill={dot} />
              <rect x="252" y={130 + i * 24} width={44 - (i % 2) * 8} height="8" rx="4" fill="#d6d5d1" />
              <rect x="304" y={130 + i * 24} width="14" height="8" rx="4" fill="#0b0b0b" />
            </g>
          ))}
        </g>
        <path d="M112 140c-14-18 14-26 0-46M146 136c-14-20 14-30 0-52M180 140c-14-18 14-26 0-46" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="146" cy="304" rx="102" ry="20" fill="#0b0b0b" opacity=".18" />
        <ellipse cx="146" cy="294" rx="102" ry="20" fill="#fff" />
        <path d="M208 182h18a32 32 0 0 1 0 64h-26" fill="none" stroke="#fff" strokeWidth="17" strokeLinecap="round" />
        <path d="M74 162h144v62c0 40-32 68-72 68s-72-28-72-68z" fill="#fff" />
        <ellipse cx="146" cy="162" rx="72" ry="17" fill="#fff" />
        <ellipse cx="146" cy="163" rx="58" ry="11" fill="#6b3410" />
        <path d="M130 164q16-10 32 0q-16 8-32 0z" fill="#e9c39b" />
        <path d="M76 204h140v36H80z" fill="#16a34a" />
        <circle cx="146" cy="222" r="13" fill="#fff" />
      </g>

      <g className={layer.front}>
        <path d="M200 304c6-34 34-52 62-48 30 4 50 26 52 54-14 6-22-4-30-12-4 16-18 22-30 16-10 8-26 6-30-8-6 6-14 8-24-2z" fill="#0b0b0b" opacity=".18" transform="translate(0 9)" />
        <path d="M200 304c6-34 34-52 62-48 30 4 50 26 52 54-14 6-22-4-30-12-4 16-18 22-30 16-10 8-26 6-30-8-6 6-14 8-24-2z" fill="#ffc15e" />
        <path d="M232 266q-6 22 0 40M262 258q4 26-6 50M290 274q-2 16-6 24" stroke="#c9761b" strokeWidth="6" fill="none" strokeLinecap="round" />
        <Block x={62} y={300} w={110} h={34} r={17} fill="#0b0b0b" />
        <circle cx="82" cy="317" r="6" fill="#3ddc84" />
        <T x={96} y={322} size={15} fill="#fff">Open now</T>
        <Star x={318} y={248} s={13} />
      </g>
    </Canvas>
  );
}

/** A video player with a subtitle on it, the episode list and a subtitle file. */
export function Subtitles({ bg }: { bg: string }) {
  return (
    <Canvas bg={bg}>
      <g className={layer.back}>
        <circle cx="352" cy="330" r="120" fill="#0b0b0b" opacity=".1" />
        <path d="M30 120a170 170 0 0 1 120-90" fill="none" stroke="#fff" strokeWidth="26" opacity=".14" strokeLinecap="round" />
        <Star x={330} y={76} s={14} fill="#ffc93c" />
        <Star x={48} y={252} s={10} />
      </g>

      <g className={layer.mid}>
        <Block x={58} y={86} w={284} h={176} r={18} fill="#0b0b0b" />
        <rect x="70" y="98" width="260" height="152" rx="9" fill="#2b2170" />
        <circle cx="278" cy="132" r="21" fill="#ffe9a8" />
        <circle cx="269" cy="125" r="18" fill="#2b2170" />
        <path d="M70 222L128 158L172 204L222 146L330 236V250H70Z" fill="#6b4cff" />
        <path d="M70 232C130 200 190 244 250 222S310 226 330 220V241a9 9 0 0 1-9 9H79a9 9 0 0 1-9-9Z" fill="#ff4f9a" />
        {[[96, 118], [142, 134], [200, 112], [316, 170]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="2.5" fill="#fff" />
        ))}
        <circle cx="200" cy="166" r="24" fill="#fff" />
        <path d="M193 154l20 12-20 12z" fill="#0b0b0b" />
        <rect x="94" y="208" width="212" height="30" rx="8" fill="#0b0b0b" />
        <T x={200} y={228} size={15} fill="#fff" textAnchor="middle">Where do we go now?</T>
      </g>

      <g className={layer.front}>
        {["Ep 1", "Ep 2", "Ep 3"].map((label, i) => (
          <g key={label}>
            <Block x={62 + i * 64} y={282} w={56} h={42} r={12} fill={i === 1 ? "#ffc93c" : "#fff"} />
            <T x={90 + i * 64} y={308} size={14} fill="#0b0b0b" textAnchor="middle">{label}</T>
          </g>
        ))}
        <g transform="rotate(8 303 290)">
          <Block x={270} y={246} w={70} h={88} r={12} />
          <T x={305} y={274} size={18} weight={700} fill="#e5484d" textAnchor="middle">SRT</T>
          <path d="M305 286v26M293 302l12 12 12-12" fill="none" stroke="#0b0b0b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </Canvas>
  );
}

/** Small desktop programs: a history chart, a password and a chat. */
export function Toolkit({ bg }: { bg: string }) {
  return (
    <Canvas bg={bg}>
      <g className={layer.back}>
        <circle cx="52" cy="336" r="112" fill="#fff" opacity=".25" />
        <path d="M296 40h96v96z" fill="#ff5a1f" opacity=".9" />
        <Star x={66} y={76} s={13} />
        <Star x={354} y={226} s={11} />
      </g>

      <g className={layer.mid}>
        <Block x={60} y={90} w={236} h={168} />
        <rect x="60" y="90" width="236" height="30" rx="14" fill="#0b0b0b" />
        <rect x="60" y="106" width="236" height="14" fill="#0b0b0b" />
        {["#ff5a1f", "#ffc93c", "#3ddc84"].map((dot, i) => (
          <circle key={dot} cx={78 + i * 15} cy="105" r="4.5" fill={dot} />
        ))}
        <T x={78} y={146} size={14} fill="#0b0b0b">History</T>
        {[44, 62, 50, 76, 64].map((h, i) => (
          <rect key={i} x={82 + i * 34} y={242 - h} width="20" height={h} rx="5" fill={i === 3 ? "#2f6bff" : "#dfe7ff"} />
        ))}
        <path d="M92 190L126 170L160 180L194 154L228 166" fill="none" stroke="#ff4f9a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="194" cy="154" r="7" fill="#fff" stroke="#ff4f9a" strokeWidth="4" />
      </g>

      <g className={layer.front}>
        <Block x={226} y={140} w={118} h={80} fill="#6b4cff" />
        <path d="M244 166v-7a10 10 0 0 1 20 0v7" fill="none" stroke="#fff" strokeWidth="5" />
        <rect x="240" y="165" width="28" height="22" rx="5" fill="#fff" />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={284 + i * 14} cy="176" r="4.5" fill="#fff" />
        ))}
        <rect x="242" y="198" width="86" height="8" rx="4" fill="#fff" opacity=".3" />
        <rect x="242" y="198" width="66" height="8" rx="4" fill="#3ddc84" />

        <Block x={70} y={276} w={134} h={40} r={20} fill="#2f6bff" />
        <T x={137} y={302} size={15} fill="#fff" textAnchor="middle">Join room 2?</T>
        <path d="M92 312l-2 18 18-15z" fill="#2f6bff" />
        <Block x={218} y={250} w={112} h={40} r={20} />
        <T x={274} y={276} size={15} fill="#0b0b0b" textAnchor="middle">On my way</T>
        <Tick x={330} y={250} r={12} />
      </g>
    </Canvas>
  );
}
