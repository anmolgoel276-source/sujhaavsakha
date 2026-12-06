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

/** Decorated Indian truck (side view). */
const DecoTruck: React.FC<{ x: number; y: number; s?: number; body?: string; cab?: string }> = ({ x, y, s = 1, body = "#FF8C1A", cab = "#1FA2FF" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <B x={0} y={0} w={320} h={200} f={body} rx={10} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${i * 40} 0 l 20 24 l 20 -24`} fill={["#E63946", "#2EC4B6", "#FFD23F"][i % 3]} stroke={INK2} strokeWidth={2} />)}
    <B x={14} y={40} w={292} h={60} f="#FFFFFF" rx={8} s={2} /><T x={160} y={84} size={34} fill="#E63946">HORN OK PLEASE</T>
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={40 + i * 60} cy={145} r={18} fill={["#E63946", "#2EC4B6", "#FFD23F", "#7B2CBF", "#3A86FF"][i]} stroke={INK2} strokeWidth={2} />)}
    <B x={320} y={50} w={120} h={150} f={cab} rx={12} /><B x={340} y={68} w={78} h={56} f="#CFF2FF" rx={6} s={2} />
    <path d="M 320 30 L 440 30 L 440 50 L 320 50 Z" fill="#FFD23F" stroke={INK2} strokeWidth={2} />
    <circle cx={80} cy={210} r={32} fill="#2F2B33" /><circle cx={80} cy={210} r={12} fill="#BBB" /><circle cx={380} cy={210} r={32} fill="#2F2B33" /><circle cx={380} cy={210} r={12} fill="#BBB" />
  </g>
);
/** Charpai with a wooden plank (patra) across it, with thalis + steel glasses. */
const ServingCharpai: React.FC<{ x: number; y: number; w?: number; food?: boolean; night?: boolean }> = ({ x, y, w = 440, food = true, night }) => (
  <g>
    <B x={x} y={y} w={w} h={28} f="#C68642" rx={8} />
    {Array.from({ length: Math.floor(w / 26) }).map((_, k) => <line key={k} x1={x + 12 + k * 26} y1={y + 4} x2={x + 30 + k * 26} y2={y + 24} stroke="#F3DFB0" strokeWidth={4} />)}
    <B x={x + 10} y={y + 28} w={18} h={90} f="#8E5A2B" /><B x={x + w - 28} y={y + 28} w={18} h={90} f="#8E5A2B" />
    <B x={x + 40} y={y - 26} w={w - 80} h={24} f="#A0522D" rx={4} />
    {food && !night && [0, 1].map((i) => <g key={i}><ellipse cx={x + 120 + i * 200} cy={y - 30} rx={70} ry={16} fill="#DDE3E8" stroke={INK2} strokeWidth={3} />{[-36, -6, 24].map((d, k) => <circle key={k} cx={x + 120 + i * 200 + d} cy={y - 36} r={11} fill={["#F4A21E", "#7CC657", "#E63946"][k]} stroke={INK2} strokeWidth={2} />)}<path d={`M ${x + 180 + i * 200} ${y - 70} L ${x + 184 + i * 200} ${y - 28} L ${x + 204 + i * 200} ${y - 28} L ${x + 208 + i * 200} ${y - 70} Z`} fill="#C9D2DA" stroke={INK2} strokeWidth={2} /></g>)}
  </g>
);

/** Highway dhaba (day / night). Night = cold tandoor, bulbs on, empty charpais. */
export const Dhaba4: React.FC<{ night?: boolean }> = ({ night = false }) => (
  <Storybook2 id={night ? "dhaba-night4" : "dhaba-day4"} bg={night ? "#17204A" : "#7FD6FF"} light={night ? "#FFD27A" : "#FFFFFF"}
    far={<>
      {night
        ? <>{Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={(i * 83) % 1080} cy={40 + ((i * 47) % 420)} r={2.5} fill="#FFFFFF" opacity={0.8} />)}<circle cx={860} cy={170} r={54} fill="#FFF6D5" /></>
        : <><rect width={W} height={560} fill="#8EDBFF" /><circle cx={880} cy={150} r={86} fill="#FFE14D" /><circle cx={880} cy={150} r={120} fill="#FFE14D" opacity={0.25} />{[[150, 190], [520, 120]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={100} ry={36} fill="#FFFFFF" /><ellipse cx={x + 66} cy={y - 20} rx={64} ry={32} fill="#FFFFFF" /></g>)}</>}
      {/* mustard fields, highway, decorated trucks */}
      <rect y={500} width={W} height={120} fill={night ? "#2A3560" : "#FFD447"} />
      {!night && Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 29) % 1080} cy={515 + (i % 4) * 22} r={6} fill="#F2B705" />)}
      <rect y={610} width={W} height={80} fill={night ? "#30304A" : "#6E7480"} />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 150 + 20} y={645} width={80} height={8} fill="#FFF3B0" />)}
      <DecoTruck x={-40} y={470} s={0.62} /><DecoTruck x={600} y={480} s={0.58} body="#2EC4B6" cab="#E63946" />
    </>}
    near={<>
      {/* back wall (bright painted), side pillars */}
      <rect x={0} y={690} width={W} height={640} fill={night ? "#7A5C1E" : "#FFC531"} />
      <rect x={0} y={690} width={W} height={30} fill={night ? "#6A4A18" : "#F29E1F"} />
      {/* blue tarpaulin + tin roof */}
      <path d="M -20 330 L 1100 330 L 1100 420 Q 980 470 860 420 Q 740 470 620 420 Q 500 470 380 420 Q 260 470 140 420 Q 60 455 -20 420 Z" fill={night ? "#1D4E89" : "#1E88E5"} stroke={INK2} strokeWidth={4} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 120} y1={336} x2={i * 120 + 10} y2={420} stroke="#FFFFFF" strokeWidth={3} opacity={0.35} />)}
      {[20, 1030].map((x) => <B key={x} x={x} y={420} w={30} h={1000} f="#8E5A2B" />)}
      {/* bunting */}
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M ${i * 70} 440 l 35 50 l 35 -50`} fill={["#E63946", "#FFD23F", "#2EC4B6", "#7B2CBF", "#3A86FF", "#FF8C1A"][i % 6]} stroke={INK2} strokeWidth={2} />)}
      {/* hand-painted signboard */}
      <B x={150} y={520} w={780} h={160} f="#D62828" rx={14} s={5} />
      <B x={162} y={532} w={756} h={136} f="none" rx={10} s={2} />
      <T x={540} y={605} size={76} fill="#FFE14D">GUPTA DHABA</T>
      <T x={540} y={652} size={30} fill="#FFFFFF">🌶 PURE VEG · SHUDDH DESI KHANA · SINCE 2001 🌶</T>
      {/* string lights */}
      <path d="M 40 720 Q 540 790 1040 720" stroke="#3E3A44" strokeWidth={3} fill="none" />
      {Array.from({ length: 13 }).map((_, i) => { const x = 60 + i * 80; const y = 720 + Math.sin((i / 12) * Math.PI) * 66; const c = ["#FFE14D", "#FF5E5B", "#7CF0A8", "#7FD6FF"][i % 4]; return <g key={i}>{night && <circle cx={x} cy={y + 10} r={20} fill={c} opacity={0.35} />}<circle cx={x} cy={y + 10} r={9} fill={night ? c : "#FFFDF0"} stroke={INK2} strokeWidth={2} /></g>; })}
      {/* wall-painted menu (no prices) + TV with cricket */}
      <B x={70} y={820} w={360} h={270} f="#1F7A4D" rx={12} s={5} />
      <T x={250} y={875} size={40} fill="#FFE14D">AAJ KA MENU</T>
      {["Dal Makhani", "Tandoori Roti", "Shahi Paneer", "Meethi Lassi"].map((t, i) => <T key={t} x={100} y={930 + i * 42} size={32} fill="#FFFFFF" anchor="start">• {t}</T>)}
      <B x={480} y={830} w={170} h={110} f="#2F2B33" rx={8} /><rect x={492} y={842} width={146} height={86} fill={night ? "#3A6EA5" : "#46B04A"} /><circle cx={565} cy={885} r={8} fill="#FFFFFF" /><rect x={520} y={900} width={90} height={6} fill="#FFFFFF" opacity={0.7} />
      {/* water cooler drum with steel glass */}
      <B x={700} y={940} w={120} h={170} f="#C9D2DA" rx={16} /><B x={720} y={1060} w={20} h={18} f="#8A939C" s={2} /><path d="M 760 1090 L 764 1120 L 784 1120 L 788 1090 Z" fill="#E6ECF2" stroke={INK2} strokeWidth={2} />
      {/* open kitchen platform: tandoor + bhatti with kadhai + degchis */}
      <B x={560} y={1150} w={500} h={180} f="#C0392B" s={4} />
      {Array.from({ length: 6 }).map((_, r) => Array.from({ length: 6 }).map((_, c) => <rect key={`${r}${c}`} x={565 + c * 84 + (r % 2) * 40} y={1155 + r * 30} width={80} height={26} fill="none" stroke="#8E2A20" strokeWidth={2} />))}
      {!night && <ellipse cx={940} cy={1080} rx={150} ry={150} fill="#FF7A1A" opacity={0.2} />}
      <path d="M 860 1150 L 880 960 L 1000 960 L 1020 1150 Z" fill={night ? "#7E5A48" : "#B65A32"} stroke={INK2} strokeWidth={4} />
      <ellipse cx={940} cy={960} rx={62} ry={16} fill={night ? "#3A2E28" : "#FF8A2A"} stroke={INK2} strokeWidth={3} />
      {!night && [0, 1, 2].map((i) => <path key={i} d={`M ${910 + i * 30} 930 q 20 -40 0 -80 q -20 -40 0 -80`} stroke="#E0E4E8" strokeWidth={8} fill="none" opacity={0.45} strokeLinecap="round" />)}
      <path d="M 600 1150 L 610 1080 L 790 1080 L 800 1150 Z" fill="#5B4A3E" stroke={INK2} strokeWidth={3} />
      {!night && [0, 1, 2, 3].map((i) => <path key={i} d={`M ${630 + i * 40} 1150 q 10 -24 20 0`} fill="#FF8A2A" stroke="#E63946" strokeWidth={2} />)}
      <path d="M 610 1080 Q 700 1130 790 1080 Z" fill="#2F2B33" stroke={INK2} strokeWidth={3} /><ellipse cx={700} cy={1080} rx={92} ry={14} fill={night ? "#5A4630" : "#E0A030"} stroke={INK2} strokeWidth={3} />
      {[[100, 1170], [250, 1190]].map(([x, y], i) => <g key={i}><path d={`M ${x} ${y + 110} L ${x + 8} ${y} L ${x + 132} ${y} L ${x + 140} ${y + 110} Z`} fill="#C9D2DA" stroke={INK2} strokeWidth={3} /><ellipse cx={x + 70} cy={y} rx={66} ry={14} fill={night ? "#7A6A50" : ["#E2B44E", "#E07A2F"][i]} stroke={INK2} strokeWidth={3} /></g>)}
      <B x={80} y={1280} w={330} h={20} f="#8E5A2B" />
      {/* floor */}
      <rect y={1330} width={W} height={590} fill={night ? "#4A3B33" : "#E8B878"} /><rect y={1330} width={W} height={14} fill={night ? "#3A2E28" : "#C98F4E"} />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 71) % 1080} cy={1370 + ((i * 53) % 520)} r={3} fill={night ? "#6B5A4E" : "#C99A5E"} />)}
      {/* red plastic chairs + serving charpais */}
      {[[60, 1530], [940, 1540]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><B x={0} y={0} w={110} h={18} f="#E63946" rx={6} /><B x={8} y={-110} w={94} h={110} f="#E63946" rx={14} /><B x={4} y={18} w={12} h={90} f="#E63946" /><B x={94} y={18} w={12} h={90} f="#E63946" /></g>)}
      <ServingCharpai x={40} y={1700} night={night} /><ServingCharpai x={580} y={1740} w={460} night={night} />
      {night && <><line x1={460} y1={690} x2={460} y2={780} stroke={INK2} strokeWidth={3} /><circle cx={460} cy={795} r={20} fill="#FFE9A8" stroke={INK2} strokeWidth={3} /><circle cx={460} cy={795} r={110} fill="#FFE9A8" opacity={0.22} /></>}
    </>}
  />
);

/** Shiny highway food court across the road (fictional). */
export const FoodCourt4: React.FC = () => (
  <Storybook2 id="foodcourt4" bg="#3A2E7A" light="#FFE0F7"
    far={<>{Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={(i * 83) % 1080} cy={60 + ((i * 47) % 300)} r={2} fill="#FFFFFF" opacity={0.7} />)}</>}
    near={<>
      {/* building */}
      <B x={60} y={420} w={960} h={980} f="#5B4FC9" rx={10} s={5} />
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

/** Dhaba counter close-up (the board is added as a prop; counter front is drawn over characters in the frames). */
export const Counter4: React.FC = () => (
  <Storybook2 id="counter4" bg="#2EC4B6" light="#FFFFFF"
    far={<>
      <rect width={W} height={1300} fill="#3FD0C2" />
      <rect y={0} width={W} height={260} fill="#FFC531" />
      {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M ${i * 62} 260 l 31 44 l 31 -44`} fill={["#E63946", "#FFD23F", "#7B2CBF", "#FF8C1A", "#3A86FF"][i % 5]} stroke={INK2} strokeWidth={2} />)}
      {/* god photo with marigold + light chain, calendar */}
      <B x={790} y={360} w={200} h={250} f="#FFFFFF" rx={6} /><B x={804} y={374} w={172} h={150} f="#FF8C1A" s={2} /><circle cx={890} cy={448} r={40} fill="#FFE14D" />
      {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={800 + i * 23} cy={630 + Math.sin(i / 8 * Math.PI) * 28} r={12} fill="#FF9F1C" stroke={INK2} strokeWidth={2} />)}
      <B x={820} y={700} w={150} h={190} f="#FFFFFF" rx={4} /><B x={830} y={710} w={130} h={60} f="#E63946" s={2} />
      {/* painted wall slogan */}
      <T x={330} y={940} size={46} fill="#FFFFFF">Atithi Devo Bhava 🙏</T>
    </>}
    near={<>
      {/* shelf with steel glasses + lassi jug */}
      <B x={60} y={1080} w={460} h={16} f="#8E5A2B" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${80 + i * 62} 1080 L ${86 + i * 62} 1000 L ${124 + i * 62} 1000 L ${130 + i * 62} 1080 Z`} fill="#D5DDE4" stroke={INK2} strokeWidth={3} />)}
      {/* counter top items */}
      <B x={-10} y={1260} w={1100} h={60} f="#C68642" s={4} />
      <B x={620} y={1170} w={260} h={90} f="#8E2C48" rx={8} /><B x={700} y={1190} w={100} h={14} f="#2F2B33" rx={4} s={2} />
      <B x={420} y={1220} w={160} h={40} f="#FFFDF5" rx={4} /><line x1={430} y1={1236} x2={570} y2={1236} stroke="#9FB8D0" strokeWidth={3} />
      <ellipse cx={950} cy={1250} rx={70} ry={20} fill="#D5DDE4" stroke={INK2} strokeWidth={3} />{Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={905 + (i % 6) * 16} cy={1240 + Math.floor(i / 6) * 8} r={5} fill="#7CC657" />)}
      <path d="M 300 1260 Q 300 1215 340 1215 Q 380 1215 380 1260 Z" fill="#F2B705" stroke={INK2} strokeWidth={3} /><circle cx={340} cy={1208} r={8} fill="#F2B705" stroke={INK2} strokeWidth={2} />
      <rect y={1320} width={W} height={600} fill="#A0522D" />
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
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${i * 95} 0 l 47 60 l 47 -60`} fill={["#FF5E5B", "#FFD23F", "#2EC4B6", "#7B2CBF"][i % 4]} opacity={0.85} />)}
      {[[140, 330, 100, P4.highlight], [960, 560, 130, P4.accent], [130, 1300, 120, P4.primary], [940, 1520, 90, P4.highlight]].map(([x, y, r, c], i) => <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={c as string} opacity={0.32} />)}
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
