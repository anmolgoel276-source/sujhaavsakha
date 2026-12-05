// Episode 2 backgrounds — rendered ONCE to PNG (node scripts2/render-bgs2.mjs ep002), used as <Img> in the episode.
import React from "react";
import { AbsoluteFill } from "remotion";
import "@fontsource/baloo-2/800.css";
import { Storybook2, INK2 } from "../../backgrounds2/scenes2";
import { P2, FONT, DetailingMachine2 } from "./props";

const W = 1080, H = 1920;
const B: React.FC<{ x: number; y: number; w: number; h: number; f: string; rx?: number; o?: number; s?: number }> = ({ x, y, w, h, f, rx = 0, o = 1, s = 3 }) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={f} stroke={INK2} strokeWidth={s} opacity={o} />
);
const T: React.FC<{ x: number; y: number; size: number; fill: string; children: React.ReactNode; anchor?: "middle" | "start" }> = ({ x, y, size, fill, children, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={800} fill={fill} fontFamily={FONT}>{children}</text>
);

// ---------- shared street far-layer ----------
const Street: React.FC<{ night?: boolean }> = ({ night }) => (
  <>
    {/* shops across the road */}
    {[[0, 760, 230, 560, "#F4D6C6"], [230, 700, 260, 620, "#D9EAF5"], [490, 780, 220, 540, "#F6E7B4"], [710, 720, 380, 600, "#E3DCF2"]].map(([x, y, w, h, c], i) => (
      <g key={i}>
        <B x={x as number} y={y as number} w={w as number} h={h as number} f={night ? "#3B4660" : (c as string)} s={2} />
        <B x={(x as number) + 20} y={(y as number) + 30} w={(w as number) - 40} h={60} f={night ? "#56627E" : "#FFFFFF"} rx={6} s={2} />
        {[0, 1].map((k) => <B key={k} x={(x as number) + 30 + k * ((w as number) / 2 - 10)} y={(y as number) + 130} w={(w as number) / 2 - 50} h={100} f={night ? "#FFE9A8" : "#BFE0F2"} rx={6} s={2} o={night ? 0.8 : 1} />)}
      </g>
    ))}
    {/* neem tree */}
    <rect x={930} y={700} width={34} height={420} fill="#8A6A4C" />
    {[[900, 640, 120], [990, 620, 110], [950, 560, 100], [1040, 690, 90]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={night ? "#2E5A4A" : "#6CC48E"} />)}
    {/* electricity pole + tangled wires */}
    <rect x={70} y={420} width={18} height={720} fill="#7A8794" />
    <path d="M 0 470 Q 300 540 1080 470 M 0 500 Q 400 600 1080 520 M 80 470 q 30 40 -10 80 q -30 30 20 50" stroke="#3E3A44" strokeWidth={3} fill="none" />
    {/* parked auto-rickshaw */}
    <g transform="translate(560 1040)">
      <path d="M 0 120 L 0 40 Q 0 0 60 0 L 180 0 Q 220 0 230 40 L 240 120 Z" fill={night ? "#7A6A2A" : "#FFD84D"} stroke={INK2} strokeWidth={3} />
      <path d="M 0 40 L 240 40 L 240 70 L 0 70 Z" fill={night ? "#2A4A3A" : "#3FA36C"} />
      {[40, 200].map((x) => <circle key={x} cx={x} cy={124} r={22} fill="#2F2B33" stroke={INK2} strokeWidth={3} />)}
    </g>
  </>
);

// ---------- A · car wash day / night ----------
export const WashBG2: React.FC<{ night?: boolean }> = ({ night = false }) => (
  <Storybook2 id={night ? "wash-night" : "wash-day"} bg={night ? "#1E2A44" : P2.bg} light={night ? "#9FB8FF" : "#FFFFFF"}
    far={<>
      {night ? <><circle cx={860} cy={240} r={70} fill="#F4F1DE" /><circle cx={885} cy={225} r={66} fill="#1E2A44" /></> : <circle cx={180} cy={260} r={95} fill={P2.highlight} opacity={0.85} />}
      {night && Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={(i * 97) % 1080} cy={120 + ((i * 61) % 380)} r={2 + (i % 2)} fill="#FFFFFF" opacity={0.7} />)}
      <Street night={night} />
    </>}
    near={<>
      {/* shed roof + frame */}
      <path d="M 20 620 L 540 470 L 1060 620 L 1060 660 L 20 660 Z" fill={night ? "#2C5E8C" : P2.primary} stroke={INK2} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${60 + i * 88} 650 L ${100 + i * 80} ${560 - Math.abs(5.5 - i) * 18}`} stroke="#FFFFFF" strokeWidth={3} opacity={0.3} />)}
      <B x={60} y={660} w={34} h={760} f="#8E959C" /><B x={986} y={660} w={34} h={760} f="#8E959C" />
      {/* back wall inside the shed */}
      <B x={94} y={660} w={892} h={760} f={night ? "#2A3346" : "#F4F7FA"} s={2} />
      <B x={94} y={1180} w={892} h={240} f={night ? "#232B3B" : "#DCE6EE"} s={2} />
      {/* signboard with bulbs */}
      <B x={230} y={500} w={620} h={130} f={P2.accent} rx={16} />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={250 + i * 44} cy={512} r={7} fill={night ? "#FFF3C4" : "#FFFDF6"} stroke={INK2} strokeWidth={2} />)}
      <T x={540} y={588} size={62} fill="#FFFFFF">BUNTY CAR WASH</T>
      <T x={540} y={618} size={24} fill="#FFF3C4">Since 2014</T>
      {night ? (
        <>{/* half-closed shutter + tubelight */}
          <B x={130} y={700} w={820} h={420} f="#7C8794" s={3} />
          {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={130} y1={712 + i * 26} x2={950} y2={712 + i * 26} stroke={INK2} strokeWidth={2} opacity={0.35} />)}
          <B x={440} y={680} w={200} h={14} f="#F4F1DE" rx={7} />
          <ellipse cx={540} cy={800} rx={420} ry={180} fill="#DDE8FF" opacity={0.12} />
        </>
      ) : (
        <>
          {/* hose reel, pressure washer, buckets, cans, cloth line, tyres, mop, stool, shrine, clock, tea glass */}
          <circle cx={190} cy={800} r={64} fill="#3FA7F5" stroke={INK2} strokeWidth={3} />
          {[48, 34, 20].map((r) => <circle key={r} cx={190} cy={800} r={r} fill="none" stroke="#2B7EC0" strokeWidth={6} />)}
          <path d="M 190 864 Q 200 960 140 1040" stroke="#3FA7F5" strokeWidth={10} fill="none" />
          <B x={760} y={1060} w={150} h={120} f="#FFD84D" rx={14} /><circle cx={790} cy={1190} r={20} fill="#2F2B33" /><circle cx={880} cy={1190} r={20} fill="#2F2B33" />
          <B x={790} y={1080} w={90} h={40} f="#2F3945" rx={6} />
          {[[220, "#E63946"], [300, "#3FA7F5"]].map(([x, c]) => <path key={x as number} d={`M ${x} 1120 L ${(x as number) + 70} 1120 L ${(x as number) + 60} 1200 L ${(x as number) + 10} 1200 Z`} fill={c as string} stroke={INK2} strokeWidth={3} />)}
          {[0, 1, 2].map((i) => <g key={i}><B x={420 + i * 48} y={1110 - (i % 2) * 10} w={38} h={80 + (i % 2) * 10} f={["#FF7A59", "#3FA7F5", "#7CC79A"][i]} rx={8} s={2} /><T x={439 + i * 48} y={1150} size={10} fill={INK2}>FOAM-X</T></g>)}
          <path d="M 300 700 L 760 700" stroke={INK2} strokeWidth={3} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${330 + i * 90} 700 l 50 0 l -6 80 l -40 0 Z`} fill={["#FFD84D", "#3FA7F5", "#FF7A59", "#7CC79A", "#F6A623"][i]} stroke={INK2} strokeWidth={2} />)}
          {[0, 1, 2].map((i) => <ellipse key={i} cx={940} cy={1150 - i * 40} rx={44} ry={20} fill="#2F2B33" stroke={INK2} strokeWidth={3} />)}
          <path d="M 610 1200 L 650 960" stroke="#9C6B45" strokeWidth={8} /><path d="M 590 1200 q 20 -30 40 0" fill="#B9C2CC" stroke={INK2} strokeWidth={3} />
          <B x={112} y={720} w={64} h={80} f="#FFF3C4" rx={6} /><circle cx={144} cy={752} r={16} fill="#FF7A59" /><path d="M 108 724 q 36 30 72 0" stroke="#F6A623" strokeWidth={8} fill="none" />
          <circle cx={880} cy={760} r={40} fill="#FFFFFF" stroke={INK2} strokeWidth={3} /><path d="M 880 760 L 880 734 M 880 760 L 900 770" stroke={INK2} strokeWidth={4} />
          <B x={860} y={860} w={110} h={10} f="#B07A4F" /><B x={890} y={826} w={24} h={34} f="#DDF1F7" rx={4} s={2} />
        </>
      )}
      {/* wet floor */}
      <rect y={1420} width={W} height={500} fill={night ? "#2A3346" : "#D8E2EA"} />
      <rect y={1420} width={W} height={14} fill={night ? "#1E2533" : "#C2CFDA"} />
      {[[200, 1560, 170], [720, 1700, 230], [930, 1520, 120], [420, 1820, 160]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r / 5} fill={night ? "#3E5A80" : "#B8DDF5"} opacity={0.85} />)}
      {!night && [[300, 1500], [820, 1620], [560, 1760]].map(([x, y], i) => <g key={i}>{[0, 1, 2].map((k) => <circle key={k} cx={x + k * 22} cy={y - (k % 2) * 10} r={10 + k * 3} fill="#FFFFFF" stroke="#9FD3F0" strokeWidth={2} />)}</g>)}
      <B x={500} y={1470} w={90} h={30} f="#7A8794" rx={4} s={2} />{[0, 1, 2, 3].map((k) => <line key={k} x1={512 + k * 20} y1={1472} x2={512 + k * 20} y2={1498} stroke={INK2} strokeWidth={2} />)}
    </>}
  />
);

/** Transparent floor-edge layer so characters stand IN the water (drawn above characters' feet). */
export const WashFront2: React.FC = () => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
    {[[260, 1592, 150], [760, 1608, 190]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={14} fill="#CFEAF7" opacity={0.55} />)}
  </svg>
);

// ---------- B · machine corner ----------
export const MachineCornerBG2: React.FC = () => (
  <Storybook2 id="machine-corner" bg="#E4ECF3" light="#FFF3C4"
    far={<><rect width={W} height={1420} fill="#DCE6EE" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={160 + i * 140} x2={W} y2={160 + i * 140} stroke="#C9D6E1" strokeWidth={3} />)}
    </>}
    near={<>
      {/* window with side light */}
      <B x={720} y={300} w={300} h={380} f="#BFE0F2" rx={8} />
      <path d="M 870 300 V 680 M 720 490 H 1020" stroke={INK2} strokeWidth={4} />
      <path d="M 720 680 L 380 1420 L 1080 1420 L 1020 680 Z" fill="#FFF7D6" opacity={0.35} />
      {/* dusty shelf with unopened boxes */}
      <B x={60} y={520} w={520} h={18} f="#B07A4F" />
      {[[80, 400, 120, 120, "#C9A27A"], [210, 430, 150, 90, "#D9B48C"], [370, 380, 110, 140, "#C9A27A"], [490, 450, 80, 70, "#E0C29A"]].map(([x, y, w, h, c], i) => (
        <g key={i}><B x={x as number} y={y as number} w={w as number} h={h as number} f={c as string} s={2} /><line x1={x as number} y1={(y as number) + (h as number) / 2} x2={(x as number) + (w as number)} y2={(y as number) + (h as number) / 2} stroke="#8E6240" strokeWidth={3} /><text x={(x as number) + 10} y={(y as number) + 24} fontSize={14} fontWeight={800} fill="#8E6240" fontFamily={FONT}>PAD</text></g>
      ))}
      {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={70 + (i * 37) % 500} cy={516 - (i % 3) * 2} r={3} fill="#B9A48A" opacity={0.7} />)}
      {/* corner cobwebs + calendar nail */}
      <g stroke={INK2} strokeWidth={1.5} fill="none" opacity={0.5}>{[0, 1, 2, 3].map((i) => <line key={i} x1={0} y1={0} x2={Math.cos((i * 30 * Math.PI) / 180) * 160} y2={Math.sin((i * 30 * Math.PI) / 180) * 160} />)}{[50, 90, 130].map((r) => <path key={r} d={`M ${r} 0 Q ${r * 0.8} ${r * 0.5} ${r * 0.5} ${r * 0.86} Q ${r * 0.2} ${r * 0.9} 0 ${r}`} />)}</g>
      {/* floor */}
      <rect y={1420} width={W} height={500} fill="#C9D3DD" /><rect y={1420} width={W} height={12} fill="#B3BFCB" />
      {[[300, 1600, 220]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={30} fill="#B9A48A" opacity={0.25} />)}
    </>}
  />
);

// ---------- D · highway dhaaba at night ----------
export const DhaabaBG2: React.FC = () => (
  <Storybook2 id="dhaaba-night" bg="#1F2540" light="#FFB86B"
    far={<>
      {Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={(i * 83) % 1080} cy={80 + ((i * 47) % 360)} r={2} fill="#FFFFFF" opacity={0.7} />)}
      {/* truck "Horn OK Please" */}
      <g transform="translate(600 820)">
        <B x={0} y={0} w={420} h={300} f="#E2A13B" rx={14} />
        <B x={20} y={20} w={380} h={60} f="#C0392B" rx={8} />
        <T x={210} y={64} size={40} fill="#FFF3C4">HORN OK PLEASE</T>
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={60 + i * 100} cy={160} r={22} fill={["#3FA7F5", "#7CC79A", "#FF7A59", "#FFD84D"][i]} stroke={INK2} strokeWidth={3} />)}
        <circle cx={80} cy={320} r={40} fill="#2F2B33" /><circle cx={340} cy={320} r={40} fill="#2F2B33" />
      </g>
    </>}
    near={<>
      {/* string lights */}
      <path d="M 0 360 Q 540 470 1080 360" stroke="#3E3A44" strokeWidth={3} fill="none" />
      {Array.from({ length: 15 }).map((_, i) => { const x = 20 + i * 74; const y = 360 + Math.sin((i / 14) * Math.PI) * 110; return <g key={i}><circle cx={x} cy={y + 12} r={18} fill={["#FFD84D", "#FF7A59", "#7CF0A8", "#9FD3F0"][i % 4]} opacity={0.35} /><circle cx={x} cy={y + 12} r={9} fill={["#FFD84D", "#FF7A59", "#7CF0A8", "#9FD3F0"][i % 4]} stroke={INK2} strokeWidth={2} /></g>; })}
      {/* menu board */}
      <B x={140} y={500} w={800} h={330} f="#3E4A44" rx={18} s={5} />
      <B x={150} y={510} w={780} h={310} f="none" rx={14} s={2} />
      <T x={540} y={580} size={58} fill="#FFD84D">SPECIAL THAALI</T>
      {[["₹99", 290], ["₹199", 540], ["₹399", 790]].map(([p, x]) => (
        <g key={p as string}><ellipse cx={x as number} cy={680} rx={80} ry={32} fill="none" stroke="#F6E7B4" strokeWidth={3} />{[-34, 0, 34].map((d) => <circle key={d} cx={(x as number) + d} cy={672} r={10} fill="none" stroke="#F6E7B4" strokeWidth={2} />)}<T x={x as number} y={780} size={64} fill="#FFFFFF">{p as string}</T></g>
      ))}
      {/* radio shelf */}
      <B x={40} y={900} w={230} h={14} f="#9C6B45" />
      <B x={70} y={836} w={150} h={66} f="#8E3B2E" rx={10} /><circle cx={110} cy={870} r={20} fill="#2F2B33" /><B x={150} y={852} w={52} h={30} f="#F6E7B4" rx={4} s={2} /><path d="M 200 836 L 240 780" stroke={INK2} strokeWidth={3} />
      {/* tandoor with glow + smoke */}
      <ellipse cx={900} cy={1170} rx={150} ry={150} fill="#FF7A1A" opacity={0.18} />
      <path d="M 810 1300 L 830 1060 L 970 1060 L 990 1300 Z" fill="#B65A32" stroke={INK2} strokeWidth={4} />
      <ellipse cx={900} cy={1060} rx={70} ry={18} fill="#FF8A2A" stroke={INK2} strokeWidth={3} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${870 + i * 30} 1030 q 20 -40 0 -80 q -20 -40 0 -80`} stroke="#C9CED4" strokeWidth={8} fill="none" opacity={0.35} strokeLinecap="round" />)}
      {/* big dal pot + onion-lemon plate + water jug */}
      <path d="M 60 1260 L 70 1150 L 250 1150 L 260 1260 Z" fill="#B9C2CC" stroke={INK2} strokeWidth={3} />
      <ellipse cx={160} cy={1150} rx={92} ry={18} fill="#E2B44E" stroke={INK2} strokeWidth={3} />
      {/* ground */}
      <rect y={1400} width={W} height={520} fill="#4A3B33" /><rect y={1400} width={W} height={14} fill="#3A2E28" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 71) % 1080} cy={1440 + ((i * 53) % 460)} r={3} fill="#6B5A4E" />)}
      {/* plastic chair */}
      <g transform="translate(860 1380)"><B x={0} y={0} w={130} h={20} f="#E63946" rx={6} /><B x={10} y={-130} w={110} h={130} f="#E63946" rx={14} /><B x={6} y={20} w={14} h={110} f="#E63946" /><B x={110} y={20} w={14} h={110} f="#E63946" /></g>
    </>}
  />
);

// ---------- E · concept ----------
export const ConceptBG2: React.FC = () => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <defs>
        <radialGradient id="c2g" cx="0.5" cy="0.4" r="0.9"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor={P2.bg} /></radialGradient>
        <pattern id="c2grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="#CFE3F5" strokeWidth="2" /></pattern>
        <filter id="c2gr"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.35  0 0 0 0 0.45  0 0 0 0.9 0" /></filter>
      </defs>
      <rect width={W} height={H} fill="url(#c2g)" />
      <rect width={W} height={H} fill="url(#c2grid)" opacity={0.6} />
      {[[140, 330, 100, P2.highlight], [960, 560, 130, P2.accent], [130, 1300, 120, P2.primary], [940, 1520, 90, P2.highlight]].map(([x, y, r, c], i) => <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={c as string} opacity={0.18} />)}
      <rect width={W} height={H} filter="url(#c2gr)" opacity={0.08} style={{ mixBlendMode: "multiply" }} />
    </svg>
  </AbsoluteFill>
);

// ---------- F · camera shop ----------
export const CameraShopBG2: React.FC = () => (
  <Storybook2 id="camera-shop" bg="#F2F6FA" light="#FFFFFF"
    far={<><rect width={W} height={1420} fill="#E7EEF5" />
      {/* vintage camera poster */}
      <B x={720} y={330} w={260} h={340} f="#FFF3C4" rx={8} /><circle cx={850} cy={470} r={70} fill="#3E3A44" /><circle cx={850} cy={470} r={40} fill="#7FB3D5" /><T x={850} y={630} size={34} fill={INK2}>CLICK!</T>
      {/* SALE bunting */}
      <path d="M 0 300 Q 540 380 1080 300" stroke={INK2} strokeWidth={2} fill="none" />
      {Array.from({ length: 12 }).map((_, i) => { const x = 40 + i * 90, y = 300 + Math.sin((i / 11) * Math.PI) * 78; return <path key={i} d={`M ${x - 26} ${y} L ${x + 26} ${y} L ${x} ${y + 46} Z`} fill={[P2.accent, P2.highlight, P2.primary][i % 3]} stroke={INK2} strokeWidth={2} />; })}
    </>}
    near={<>
      {/* back shelves */}
      {[760, 960].map((y) => <B key={y} x={60} y={y} w={960} h={16} f="#B07A4F" />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <B key={i} x={90 + i * 150} y={700 + (i % 2) * 10} w={110} h={60 - (i % 2) * 10} f={["#D9EAF5", "#FFE3DC", "#E3DCF2"][i % 3]} rx={6} s={2} />)}
      {[0, 1, 2, 3, 4].map((i) => <B key={i} x={110 + i * 180} y={890} w={120} h={70} f={["#FFF3C4", "#D9EAF5"][i % 2]} rx={6} s={2} />)}
      {/* glass counter */}
      <B x={40} y={1160} w={1000} h={260} f="#CFE6F4" rx={10} o={0.9} />
      <B x={40} y={1140} w={1000} h={26} f="#B07A4F" rx={8} />
      <path d="M 120 1190 l 80 200 M 420 1190 l 80 200 M 760 1190 l 80 200" stroke="#FFFFFF" strokeWidth={10} opacity={0.6} />
      <rect y={1420} width={W} height={500} fill="#DDE3EA" /><rect y={1420} width={W} height={12} fill="#C5CDD6" />
    </>}
  />
);

/** id → component; each becomes backgrounds2/rendered/<id>.png */
export const EP002_BGS: Record<string, React.FC> = {
  "ep002-wash-day": () => <WashBG2 />,
  "ep002-wash-night": () => <WashBG2 night />,
  "ep002-wash-front": () => <WashFront2 />,
  "ep002-machine-corner": () => <MachineCornerBG2 />,
  // machine baked in (no live redraw → no shimmer); the loan tag is animated separately
  "ep002-machine-dusty": () => <AbsoluteFill><MachineCornerBG2 /><div style={{ position: "absolute", left: 400, top: 800 }}><DetailingMachine2 covered dust={1} cobweb={1} loanTag={false} width={567} /></div></AbsoluteFill>,
  "ep002-machine-running": () => <AbsoluteFill><MachineCornerBG2 /><div style={{ position: "absolute", left: 470, top: 820 }}><DetailingMachine2 covered={false} dust={0} cobweb={0} loanTag={false} running width={546} /></div></AbsoluteFill>,
  "ep002-dhaaba-night": () => <DhaabaBG2 />,
  "ep002-concept": () => <ConceptBG2 />,
  "ep002-camera-shop": () => <CameraShopBG2 />,
};
