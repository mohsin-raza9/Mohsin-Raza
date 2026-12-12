import { Canvas, layer } from "@/components/art/Canvas";
import { Block, Star, T, Tick } from "@/components/art/kit";

/**
 * Transport Hub: a map with a route, a "next stop" label and a bus. Drawn like
 * the other project illustrations (components/art), which has none for it yet.
 */
export function TransportArt({ bg = "#2f6bff" }: { bg?: string }) {
  return (
    <Canvas bg={bg}>
      <g className={layer.back}>
        <circle cx="56" cy="352" r="120" fill="#0b0b0b" opacity=".1" />
        <path d="M356 150a170 170 0 0 1-70 120" fill="none" stroke="#fff" strokeWidth="26" opacity=".14" strokeLinecap="round" />
        <Star x={338} y={70} s={14} fill="#ffc93c" />
        <Star x={46} y={262} s={10} />
      </g>

      <g className={layer.mid}>
        {/* the map: light ground, white streets, one park */}
        <Block x={58} y={84} w={284} h={170} r={18} fill="#dfe9ff" />
        <rect x="262" y="96" width="60" height="24" rx="8" fill="#c8ecd2" />
        <g stroke="#fff" strokeWidth="9">
          <path d="M58 138H342M58 206H342M150 84V254M250 84V254" />
        </g>
        {/* the route, with a white edge so it stands out from the streets */}
        <path d="M96 232C96 190 150 206 170 176S240 152 292 168" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
        <path d="M96 232C96 190 150 206 170 176S240 152 292 168" fill="none" stroke="#2f6bff" strokeWidth="8" strokeLinecap="round" />
        <circle cx="96" cy="232" r="11" fill="#fff" stroke="#2f6bff" strokeWidth="5" />
        {/* destination pin */}
        <path d="M279 152a13 13 0 1 1 26 0c0 9-13 24-13 24s-13-15-13-24Z" fill="#ff5a1f" />
        <circle cx="292" cy="152" r="5" fill="#fff" />
        {/* label */}
        <Block x={76} y={98} w={124} h={34} r={17} />
        <Tick x={97} y={115} r={9} />
        <T x={114} y={120} size={14} fill="#0b0b0b">Next stop</T>
      </g>

      <g className={layer.front}>
        <Block x={104} y={236} w={196} h={64} r={16} fill="#ffc93c" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={120 + i * 42} y={248} width="34" height="22" rx="6" fill="#2b3a7a" />
        ))}
        <rect x="104" y="280" width="196" height="9" fill="#ff5a1f" />
        <circle cx="290" cy="270" r="5" fill="#fff" />
        {[150, 254].map((x) => (
          <g key={x}>
            <circle cx={x} cy={303} r="14" fill="#0b0b0b" />
            <circle cx={x} cy={303} r="5.5" fill="#fff" />
          </g>
        ))}
      </g>
    </Canvas>
  );
}
