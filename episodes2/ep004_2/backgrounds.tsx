// Episode 4 backgrounds — rendered ONCE to PNG (node scripts2/render-bgs2.mjs ep004).
import React from "react";
import { AbsoluteFill } from "remotion";
import "@fontsource/baloo-2/800.css";
import { Storybook2, INK2 } from "../../backgrounds2/scenes2";
import { P4, FONT } from "./props";

const W = 1080, H = 1920;
const B: React.FC<{ x: number; y: number; w: number; h: number; f: string; rx?: number; o?: number; s?: number }> = ({ x, y, w, h, f, rx = 0, o = 1, s = 3 }) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={f} stroke={INK2} strokeWidth={s} opacity={o} />;
const T: React.FC<{ x: number; y: number; size: number; fill: string; children: React.ReactNode; anchor?: "middle" | "start" }> = ({ x, y, size, fill, children, anchor = "middle" }) => <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={800} fill={fill} fontFamily={FONT}>{children}</text>;

const Truck: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#E2A13B" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <B x={0} y={0} w={300} h={190} f={c} rx={12} /><B x={300} y={60} w={110} h={130} f="#3FA7F5" rx={10} /><B x={320} y={76} w={70} h={50} f="#CFEAF7" rx={6} s={2} />
    <B x={16} y={16} w={268} h={44} f="#C0392B" rx={6} s={2} /><T x={150} y={50} size={30} fill="#FFF3C4">HORN OK PLEASE</T>
    <circle cx={70} cy={200} r={30} fill="#2F2B33" /><circle cx={340} cy={200} r={30} fill="#2F2B33" />
  </g>
);

/** Highway dhaba (day / night). Night = cold tandoor, one bulb, empty charpais. */
export const Dhaba4: React.FC<{ night?: boolean }> = ({ night = false }) => (
  <Storybook2 id={night ? "dhaba-night4" : "dhaba-day4"} bg={night ? "#1F2540" : "#FFE9C2"} light={night ? "#FFD9A0" : "#FFFFFF"}
    far={<>
      {night
        ? <>{Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 83) % 1080} cy={60 + ((i * 47) % 380)} r={2} fill="#FFFFFF" opacity={0.7} />)}<circle cx={880} cy={200} r={50} fill="#F4F1DE" /></>
        : <><circle cx={860} cy={190} r={80} fill="#FFD23F" opacity={0.9} />{[[160, 210], [520, 150]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={90} ry={34} fill="#FFFFFF" /><ellipse cx={x + 60} cy={y - 18} rx={60} ry={30} fill="#FFFFFF" /></g>)}</>}
      {/* fields + highway with trucks */}
      <rect y={560} width={W} height={160} fill={night ? "#26304A" : "#BFE3A0"} />
      <rect y={700} width={W} height={90} fill={night ? "#2E2E3A" : "#8E8E99"} />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 150 + 20} y={740} width={80} height={8} fill="#F6E7B4" />)}
      <Truck x={40} y={540} s={0.7} /><Truck x={640} y={560} s={0.6} c="#7CC79A" />
    </>}
    near={<>
      {/* tin roof on bamboo poles */}
      <path d="M -20 300 L 1100 300 L 1080 380 L 0 380 Z" fill={night ? "#5E6470" : "#A9B3BE"} stroke={INK2} strokeWidth={4} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={i * 80} y1={302} x2={i * 80 - 6} y2={378} stroke={INK2} strokeWidth={2} opacity={0.5} />)}
      {[30, 1030].map((x) => <B key={x} x={x} y={380} w={24} h={1030} f="#B07A4F" s={3} />)}
      {/* signboard */}
      <B x={180} y={400} w={720} h={150} f="#E85D3A" rx={16} s={5} />
      <T x={540} y={480} size={72} fill="#FFF3C4">GUPTA DHABA</T>
      <T x={540} y={530} size={32} fill="#FFE2A8">SHUDDH DESI KHANA · SINCE 2001</T>
      {/* string lights */}
      <path d="M 0 580 Q 540 650 1080 580" stroke="#3E3A44" strokeWidth={3} fill="none" />
      {Array.from({ length: 13 }).map((_, i) => { const x = 30 + i * 85; const y = 580 + Math.sin((i / 12) * Math.PI) * 70; const c = ["#FFD84D", "#FF7A59", "#7CF0A8", "#9FD3F0"][i % 4]; return <g key={i}>{night && <circle cx={x} cy={y + 10} r={16} fill={c} opacity={0.25} />}<circle cx={x} cy={y + 10} r={8} fill={night ? c : "#FFFDF0"} stroke={INK2} strokeWidth={2} /></g>; })}
      {/* back wall: menu board (items only, no prices) + radio shelf + matka */}
      <B x={90} y={700} w={420} h={300} f="#3E4A44" rx={14} s={5} />
      <T x={300} y={760} size={40} fill="#FFD23F">AAJ KA MENU</T>
      {["Dal Makhani", "Tandoori Roti", "Paneer Butter", "Lassi"].map((t, i) => <T key={t} x={130} y={820 + i * 46} size={34} fill="#FFFFFF" anchor="start">• {t}</T>)}
      <B x={620} y={850} w={230} h={14} f="#9C6B45" />
      <B x={650} y={786} w={150} h={66} f="#8E3B2E" rx={10} /><circle cx={690} cy={820} r={20} fill="#2F2B33" /><B x={730} y={802} w={52} h={30} f="#F6E7B4" rx={4} s={2} />
      <ellipse cx={940} cy={960} rx={60} ry={70} fill="#B65A32" stroke={INK2} strokeWidth={3} /><ellipse cx={940} cy={896} rx={30} ry={10} fill="#8A3F22" stroke={INK2} strokeWidth={2} />
      {night && <><line x1={540} y1={380} x2={540} y2={660} stroke={INK2} strokeWidth={3} /><circle cx={540} cy={675} r={22} fill="#FFE9A8" stroke={INK2} strokeWidth={3} /><circle cx={540} cy={675} r={90} fill="#FFE9A8" opacity={0.18} /></>}
      {/* tandoor (glowing by day, cold by night) */}
      {!night && <ellipse cx={880} cy={1180} rx={160} ry={160} fill="#FF7A1A" opacity={0.18} />}
      <path d="M 790 1320 L 810 1080 L 950 1080 L 970 1320 Z" fill={night ? "#7E5A48" : "#B65A32"} stroke={INK2} strokeWidth={4} />
      <ellipse cx={880} cy={1080} rx={70} ry={18} fill={night ? "#3A2E28" : "#FF8A2A"} stroke={INK2} strokeWidth={3} />
      {!night && [0, 1, 2].map((i) => <path key={i} d={`M ${850 + i * 30} 1050 q 20 -40 0 -80 q -20 -40 0 -80`} stroke="#C9CED4" strokeWidth={8} fill="none" opacity={0.35} strokeLinecap="round" />)}
      {/* big steel dal handi + roti basket */}
      <path d="M 60 1290 L 70 1180 L 250 1180 L 260 1290 Z" fill="#B9C2CC" stroke={INK2} strokeWidth={3} />
      <ellipse cx={160} cy={1180} rx={92} ry={18} fill={night ? "#7A6A50" : "#E2B44E"} stroke={INK2} strokeWidth={3} />
      <B x={40} y={1290} w={250} h={20} f="#9C6B45" />
      {/* ground */}
      <rect y={1410} width={W} height={510} fill={night ? "#4A3B33" : "#D9B98C"} /><rect y={1410} width={W} height={14} fill={night ? "#3A2E28" : "#C29E70"} />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 71) % 1080} cy={1450 + ((i * 53) % 450)} r={3} fill={night ? "#6B5A4E" : "#B8966A"} />)}
      {/* charpais in front */}
      {[[60, 1640], [600, 1700]].map(([x, y], i) => <g key={i}><B x={x} y={y} w={420} h={26} f="#B07A4F" rx={8} />{Array.from({ length: 15 }).map((_, k) => <line key={k} x1={x + 12 + k * 27} y1={y + 4} x2={x + 30 + k * 27} y2={y + 22} stroke="#E8D4A8" strokeWidth={4} />)}<B x={x + 10} y={y + 26} w={18} h={80} f="#9C6B45" /><B x={x + 392} y={y + 26} w={18} h={80} f="#9C6B45" /></g>)}
    </>}
  />
);

/** Shiny highway food court across the road (fictional). */
export const FoodCourt4: React.FC = () => (
  <Storybook2 id="foodcourt4" bg="#2B2F4A" light="#B9E6FF"
    far={<>{Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={(i * 83) % 1080} cy={60 + ((i * 47) % 300)} r={2} fill="#FFFFFF" opacity={0.7} />)}</>}
    near={<>
      {/* building */}
      <B x={60} y={420} w={960} h={980} f="#3B4466" rx={10} s={5} />
      <B x={100} y={470} w={880} h={170} f="#1B1F33" rx={20} s={4} />
      <T x={540} y={560} size={84} fill="#FF4FA3">HIGHWAY</T>
      <T x={540} y={620} size={56} fill="#4FF0FF">FOOD COURT</T>
      <rect x={100} y={470} width={880} height={170} rx={20} fill="none" stroke="#4FF0FF" strokeWidth={6} opacity={0.6} />
      {/* glass front with lights */}
      {[0, 1, 2, 3].map((c) => [0, 1].map((r) => <g key={`${c}${r}`}><B x={110 + c * 220} y={690 + r * 300} w={200} h={270} f="#9FD7F5" rx={6} o={0.85} /><circle cx={210 + c * 220} cy={720 + r * 300} r={10} fill="#FFF7C2" /><rect x={130 + c * 220} y={840 + r * 300} width={160} height={10} fill="#FFFFFF" opacity={0.5} /></g>))}
      {/* AC units */}
      {[0, 1, 2].map((i) => <g key={i}><B x={150 + i * 300} y={380} w={150} h={60} f="#E6ECF2" rx={8} />{[0, 1, 2, 3].map((k) => <line key={k} x1={165 + i * 300} y1={395 + k * 12} x2={285 + i * 300} y2={395 + k * 12} stroke={INK2} strokeWidth={2} />)}</g>)}
      <T x={540} y={360} size={36} fill="#B9E6FF">❄ FULL AC ❄</T>
      {/* road + parked cars */}
      <rect y={1400} width={W} height={520} fill="#3A3A46" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 150 + 20} y={1500} width={80} height={10} fill="#F6E7B4" />)}
      {[[80, "#E63946"], [420, "#FFFFFF"], [760, "#3FA7F5"]].map(([x, c], i) => <g key={i} transform={`translate(${x} 1580)`}><path d="M 0 90 L 20 30 L 70 0 L 190 0 L 240 30 L 260 90 Z" fill={c as string} stroke={INK2} strokeWidth={4} /><circle cx={60} cy={95} r={24} fill="#2F2B33" /><circle cx={200} cy={95} r={24} fill="#2F2B33" /></g>)}
    </>}
  />
);

/** Dhaba counter close-up (the board is added as a prop). */
export const Counter4: React.FC = () => (
  <Storybook2 id="counter4" bg="#FFE9C2" light="#FFFFFF"
    far={<>
      <rect width={W} height={1300} fill="#F7D9A8" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={120 + i * 100} x2={W} y2={120 + i * 100} stroke="#E8C690" strokeWidth={3} />)}
      {/* calendar + god photo with marigold */}
      <B x={800} y={330} w={190} h={240} f="#FFFFFF" rx={4} /><B x={812} y={342} w={166} h={110} f="#FF8A5C" s={2} /><circle cx={895} cy={397} r={30} fill="#FFD23F" />
      {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={812 + i * 21} cy={590 + Math.sin(i / 8 * Math.PI) * 26} r={11} fill="#FF9F1C" stroke={INK2} strokeWidth={2} />)}
    </>}
    near={<>
      {/* shelf with steel glasses + saunf jar */}
      <B x={60} y={1020} w={420} h={16} f="#9C6B45" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${80 + i * 60} 1020 L ${86 + i * 60} 940 L ${124 + i * 60} 940 L ${130 + i * 60} 1020 Z`} fill="#C9D2DA" stroke={INK2} strokeWidth={3} />)}
      {/* counter */}
      <B x={-10} y={1260} w={1100} h={60} f="#B07A4F" s={4} />
      <B x={-10} y={1320} w={1100} h={600} f="#9C6B45" s={4} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={i * 200 + 60} y1={1330} x2={i * 200 + 60} y2={1920} stroke="#7E5434" strokeWidth={4} />)}
      {/* galla box, bill book, saunf bowl, bell */}
      <B x={620} y={1170} w={260} h={90} f="#7A4E2D" rx={8} /><B x={700} y={1190} w={100} h={14} f="#2F2B33" rx={4} s={2} />
      <B x={420} y={1220} w={160} h={40} f="#FFFDF5" rx={4} /><line x1={430} y1={1236} x2={570} y2={1236} stroke="#9FB8D0" strokeWidth={3} />
      <ellipse cx={940} cy={1250} rx={70} ry={20} fill="#C9D2DA" stroke={INK2} strokeWidth={3} />{Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={895 + (i % 6) * 16} cy={1240 + Math.floor(i / 6) * 8} r={5} fill="#7CC79A" />)}
      <path d="M 300 1260 Q 300 1215 340 1215 Q 380 1215 380 1260 Z" fill="#E2B44E" stroke={INK2} strokeWidth={3} /><circle cx={340} cy={1208} r={8} fill="#E2B44E" stroke={INK2} strokeWidth={2} />
    </>}
  />
);

export const ConceptFood4: React.FC = () => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <defs>
        <radialGradient id="c4g" cx="0.5" cy="0.4" r="0.9"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor={P4.bg} /></radialGradient>
        <pattern id="c4grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="#F6DDB0" strokeWidth="2" /></pattern>
      </defs>
      <rect width={W} height={H} fill="url(#c4g)" />
      <rect width={W} height={H} fill="url(#c4grid)" opacity={0.7} />
      {[[140, 330, 100, P4.highlight], [960, 560, 130, P4.accent], [130, 1300, 120, P4.primary], [940, 1520, 90, P4.highlight]].map(([x, y, r, c], i) => <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={c as string} opacity={0.18} />)}
    </svg>
  </AbsoluteFill>
);

export const EP004_BGS: Record<string, React.FC> = {
  "ep004-dhaba-day": () => <Dhaba4 />,
  "ep004-dhaba-night": () => <Dhaba4 night />,
  "ep004-foodcourt": () => <FoodCourt4 />,
  "ep004-counter": () => <Counter4 />,
  "ep004-concept": () => <ConceptFood4 />,
};
