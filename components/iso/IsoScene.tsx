import type { ServiceScene } from "@/data/content";
import { Box, OnLeft, OnRight, OnTop, points } from "./primitives";

const INK = "#141b41";

function Platform() {
  return <Box x={-65} y={-65} z={-10} w={130} d={130} h={10} />;
}

function SpamScene() {
  return (
    <>
      <Platform />
      {[0, 12, 24].map((z) => (
        <Box key={z} x={-48} y={-30} z={z} w={70} d={50} h={9} />
      ))}
      <OnTop z={33}>
        <path d="M-48 -30 L-13 -2 L22 -30" fill="none" stroke={INK} strokeWidth={2} />
      </OnTop>
      <Box x={10} y={28} w={46} d={32} h={9} tone="coral" />
      <OnTop z={9}>
        <path d="M24 36 L42 52 M42 36 L24 52" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      </OnTop>
      <Box x={20} y={-55} z={40} w={24} d={24} h={24} tone="mint" />
      <OnTop z={64}>
        <path d="M25 -43 L30 -38 L39 -49" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      </OnTop>
    </>
  );
}

function HouseScene() {
  const roof = "#ff6a55";
  return (
    <>
      <Platform />
      <Box x={-50} y={-30} w={60} d={60} h={44} />
      <g stroke={INK} strokeWidth={1.4} strokeLinejoin="round">
        <polygon fill="#d6462f" points={points([[-50, -30, 44], [10, -30, 44], [10, 0, 76], [-50, 0, 76]])} />
        <polygon fill="#d9defa" points={points([[10, -30, 44], [10, 30, 44], [10, 0, 76]])} />
        <polygon fill={roof} points={points([[-50, 30, 44], [10, 30, 44], [10, 0, 76], [-50, 0, 76]])} />
      </g>
      <OnLeft y={30} zTop={44}>
        <rect x={-30} y={18} width={16} height={26} fill={INK} />
      </OnLeft>
      <OnRight x={10} yMax={30} zTop={44}>
        <rect x={18} y={10} width={24} height={18} fill="#ffb000" stroke={INK} strokeWidth={1.5} />
      </OnRight>
      <Box x={30} y={26} w={18} d={18} h={22} tone="cobalt" />
      <Box x={30} y={0} w={18} d={18} h={42} tone="cobalt" />
      <Box x={30} y={-26} w={18} d={18} h={64} tone="mint" />
    </>
  );
}

function GameScene() {
  return (
    <>
      <Platform />
      <Box x={-48} y={-56} w={84} d={10} h={66} />
      <OnLeft y={-46} zTop={66}>
        <rect x={-42} y={6} width={72} height={52} rx={3} fill={INK} />
        <rect x={-34} y={42} width={56} height={6} fill="#3dd6a5" />
        <rect x={-24} y={30} width={10} height={10} fill="#ffb000" />
        <rect x={0} y={20} width={10} height={10} fill="#ff6a55" />
      </OnLeft>
      <Box x={-48} y={-8} w={90} d={58} h={16} tone="ink" />
      <OnTop z={16}>
        <path d="M-32 14 h10 v-10 h10 v10 h10 v10 h-10 v10 h-10 v-10 h-10 z" fill="#ffffff" />
        <circle cx={18} cy={28} r={7} fill="#ff6a55" />
        <circle cx={30} cy={12} r={7} fill="#ffb000" />
      </OnTop>
      <Box x={40} y={-40} z={34} w={18} d={18} h={18} tone="coral" />
    </>
  );
}

function ToolkitScene() {
  const keys = [
    { col: 0, row: 0, h: 14, tone: "white" },
    { col: 1, row: 0, h: 30, tone: "cobalt" },
    { col: 2, row: 0, h: 14, tone: "white" },
    { col: 0, row: 1, h: 14, tone: "mint" },
    { col: 1, row: 1, h: 14, tone: "white" },
    { col: 2, row: 1, h: 46, tone: "marigold" },
    { col: 0, row: 2, h: 22, tone: "white" },
    { col: 1, row: 2, h: 14, tone: "ink" },
    { col: 2, row: 2, h: 14, tone: "white" },
  ] as const;

  return (
    <>
      <Platform />
      {[...keys]
        .sort((a, b) => a.col + a.row - (b.col + b.row))
        .map((key) => (
          <Box key={`${key.col}-${key.row}`} x={-52 + key.col * 38} y={-52 + key.row * 38} w={28} d={28} h={key.h} tone={key.tone} />
        ))}
    </>
  );
}

function TelemetryScene() {
  return (
    <>
      <Platform />
      <Box x={-62} y={-44} w={62} d={18} h={4} tone="ink" />
      <Box x={-56} y={-42} z={4} w={14} d={14} h={14} tone="mint" />
      <Box x={-28} y={-42} z={4} w={14} d={14} h={14} tone="mint" />
      <Box x={0} y={-48} w={36} d={92} h={34} tone="cobalt" />
      <Box x={-62} y={22} w={62} d={18} h={4} tone="ink" />
      <Box x={-52} y={24} z={4} w={14} d={14} h={14} tone="coral" />
      <Box x={-22} y={24} z={4} w={14} d={14} h={14} tone="coral" />
      <Box x={36} y={-10} w={28} d={18} h={4} tone="ink" />
      <Box x={44} y={-8} z={4} w={14} d={14} h={14} tone="marigold" />
    </>
  );
}

function BlocksScene() {
  return (
    <>
      <Platform />
      <Box x={-40} y={-40} w={44} d={44} h={44} tone="cobalt" />
      <Box x={8} y={-20} w={34} d={34} h={34} tone="marigold" />
      <Box x={-20} y={12} w={34} d={34} h={24} tone="mint" />
    </>
  );
}

function WebScene() {
  return (
    <>
      <Box x={-62} y={-58} w={124} d={116} h={12} />
      <OnTop z={12}>
        <rect x={-62} y={-58} width={124} height={20} fill={INK} />
        {[-52, -42, -32].map((cx) => (
          <circle key={cx} cx={cx} cy={-48} r={3.5} fill="#ffffff" />
        ))}
        <rect x={-50} y={-26} width={62} height={9} rx={2} fill={INK} />
        <rect x={-50} y={-11} width={44} height={6} rx={2} fill="#8b95c9" />
        <rect x={-50} y={4} width={30} height={13} rx={6} fill="#ffb000" />
        <rect x={20} y={-26} width={32} height={43} rx={4} fill="#3dd6a5" />
        <rect x={-50} y={28} width={102} height={20} rx={4} fill="#d9defa" />
      </OnTop>
      <Box x={22} y={20} z={30} w={22} d={22} h={22} tone="coral" />
    </>
  );
}

function ModelScene() {
  return (
    <>
      <Platform />
      <Box x={-42} y={-42} w={80} d={80} h={54} tone="cobalt" />
      <Box x={-36} y={-36} z={54} w={68} d={68} h={8} />
      <OnTop z={62}>
        <path d="M-30 26 C -8 10, -2 -8, 26 -28" fill="none" stroke={INK} strokeWidth={2.5} />
        {[[-22, -22], [-6, -26], [-24, -4], [-10, -10]].map(([cx, cy]) => (
          <circle key={`a${cx}${cy}`} cx={cx} cy={cy} r={4.5} fill="#ff6a55" />
        ))}
        {[[10, 8], [22, -2], [2, 24], [20, 22]].map(([cx, cy]) => (
          <circle key={`b${cx}${cy}`} cx={cx} cy={cy} r={4.5} fill="#22a77d" />
        ))}
      </OnTop>
      <Box x={46} y={20} w={16} d={16} h={16} tone="coral" />
      <Box x={20} y={46} w={16} d={16} h={16} tone="mint" />
    </>
  );
}

function ServerScene() {
  return (
    <>
      <Platform />
      {[0, 26, 52].map((z) => (
        <g key={z}>
          <Box x={-42} y={-30} z={z} w={84} d={60} h={20} tone="ink" />
          <OnLeft y={30} zTop={z + 20}>
            <circle cx={-30} cy={10} r={3.5} fill="#3dd6a5" />
            <circle cx={-18} cy={10} r={3.5} fill="#ffb000" />
            <rect x={0} y={8} width={30} height={4} rx={2} fill="#ffffff" />
          </OnLeft>
        </g>
      ))}
    </>
  );
}

const scenes: Record<ServiceScene, () => React.JSX.Element> = {
  spam: SpamScene,
  house: HouseScene,
  game: GameScene,
  toolkit: ToolkitScene,
  telemetry: TelemetryScene,
  blocks: BlocksScene,
  web: WebScene,
  model: ModelScene,
  server: ServerScene,
};

export function IsoScene({ name, className }: { name: ServiceScene; className?: string }) {
  const Scene = scenes[name];
  return (
    <svg viewBox="-125 -108 250 196" className={className} aria-hidden="true" focusable="false">
      <Scene />
    </svg>
  );
}
