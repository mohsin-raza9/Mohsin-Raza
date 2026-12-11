/** Three small, bold pictures that sit inside the statement. Drawn on 170 x 105. */

function Chip({ fill, children }: { fill: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 170 105" className="block size-full" aria-hidden focusable="false">
      <rect width="170" height="105" fill={fill} />
      {children}
    </svg>
  );
}

export function SiteChip() {
  return (
    <Chip fill="#ffc93c">
      <circle cx="148" cy="20" r="34" fill="#ffe08a" />
      <g transform="rotate(-4 80 66)">
        <rect x="22" y="20" width="118" height="100" rx="10" fill="#fff" />
        <circle cx="33" cy="31" r="3.5" fill="#ff5a1f" />
        <circle cx="43" cy="31" r="3.5" fill="#ffc93c" />
        <circle cx="53" cy="31" r="3.5" fill="#16a34a" />
        <rect x="31" y="42" width="100" height="36" rx="6" fill="#2f6bff" />
        <path d="M31 78L62 56L84 70L104 54L131 74V78Z" fill="#7ee0a1" />
        <circle cx="114" cy="53" r="6" fill="#fff" />
        <rect x="31" y="86" width="44" height="8" rx="4" fill="#0b0b0b" />
        <rect x="82" y="86" width="30" height="8" rx="4" fill="#e6e5e2" />
      </g>
      <path d="M126 62L126 96L135 88L142 101L149 97L142 85L153 84Z" fill="#0b0b0b" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
    </Chip>
  );
}

export function StoreChip() {
  return (
    <Chip fill="#9fd8ff">
      <rect x="0" y="86" width="170" height="19" fill="#5fb4ee" />
      <rect x="28" y="34" width="114" height="60" rx="4" fill="#fff" />
      <rect x="40" y="52" width="46" height="34" rx="3" fill="#ffe0ec" />
      <rect x="48" y="62" width="10" height="24" rx="3" fill="#ff4f9a" />
      <rect x="63" y="68" width="14" height="18" rx="4" fill="#6b4cff" />
      <rect x="98" y="52" width="32" height="42" rx="3" fill="#0b0b0b" />
      <circle cx="122" cy="73" r="2.5" fill="#ffc93c" />
      <path d="M20 20H150L158 44H12Z" fill="#ff5a1f" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${12 + i * 24.3} 44a12.15 12 0 0 0 24.3 0Z`} fill={i % 2 ? "#fff" : "#ff5a1f"} />
      ))}
      {[1, 3, 5].map((i) => (
        <path key={i} d={`M${20 + i * 21.7} 20H${41.7 + i * 21.7}L${36.3 + i * 24.3} 44H${12 + i * 24.3}Z`} fill="#fff" />
      ))}
    </Chip>
  );
}

export function AutomationChip() {
  return (
    <Chip fill="#6b4cff">
      <path d="M0 52H52M118 52H170M85 0V18M85 86V105" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeDasharray="7 6" />
      <rect x="52" y="20" width="66" height="66" rx="16" fill="#fff" />
      <path d="M85 30C88 45 92 49 107 53C92 57 88 61 85 76C82 61 78 57 63 53C78 49 82 45 85 30Z" fill="#6b4cff" />
      <rect x="10" y="38" width="32" height="24" rx="4" fill="#ffc93c" />
      <path d="M10 40L26 52L42 40" fill="none" stroke="#0b0b0b" strokeWidth="2.5" />
      <circle cx="145" cy="52" r="15" fill="#7ee0a1" />
      <path d="M138 52L143 57L153 46" fill="none" stroke="#0b0b0b" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M137 12C138 19 140 21 147 22C140 23 138 25 137 32C136 25 134 23 127 22C134 21 136 19 137 12Z" fill="#ffc93c" />
    </Chip>
  );
}
