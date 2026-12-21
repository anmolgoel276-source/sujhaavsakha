// Episode 7 backgrounds — rendered ONCE to PNG (node scripts2/render-bgs2.mjs ep007).
import React from "react";
import { AbsoluteFill } from "remotion";
import "@fontsource/baloo-2/800.css";
import { Storybook2, INK2 } from "../../backgrounds2/scenes2";
import { P7, FONT, GOLD, XRED, XGREEN, COOKIE } from "./props";

const W = 1080, H = 1920;
const B: React.FC<{ x: number; y: number; w: number; h: number; f: string; rx?: number; o?: number; s?: number }> = ({ x, y, w, h, f, rx = 0, o = 1, s = 3 }) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={f} stroke={INK2} strokeWidth={s} opacity={o} />;
const T: React.FC<{ x: number; y: number; size: number; fill: string; children: React.ReactNode; anchor?: "middle" | "start" }> = ({ x, y, size, fill, children, anchor = "middle" }) => <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={800} fill={fill} fontFamily={FONT}>{children}</text>;

/** Fairy-light string hanging in a curve. */
const Lights: React.FC<{ x1: number; x2: number; y: number; sag?: number; n?: number }> = ({ x1, x2, y, sag = 70, n = 14 }) => (
  <g>
    <path d={`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`} stroke={INK2} strokeWidth={2.5} fill="none" />
    {Array.from({ length: n }).map((_, i) => { const t = (i + 0.5) / n; const x = x1 + (x2 - x1) * t; const yy = y + sag * 2 * 2 * t * (1 - t); const c = [XRED, GOLD, "#7FD1AE", "#7B9CFF"][i % 4];
      return <g key={i}><circle cx={x} cy={yy + 12} r={16} fill={c} opacity={0.3} /><ellipse cx={x} cy={yy + 12} rx={7} ry={10} fill={c} stroke={INK2} strokeWidth={1.5} /></g>; })}
  </g>
);
/** Hanging paper star (Kolkata Christmas style). */
const PaperStar: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = XRED }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={0} y1={-200} x2={0} y2={-58} stroke={INK2} strokeWidth={3} />
    <path d="M 0 -60 L 16 -18 L 60 -18 L 24 8 L 38 52 L 0 26 L -38 52 L -24 8 L -60 -18 L -16 -18 Z" fill={c} stroke={INK2} strokeWidth={3} />
    <circle cx={0} cy={0} r={12} fill={GOLD} stroke={INK2} strokeWidth={2} />
    {[-30, -10, 10, 30].map((dx, i) => <line key={i} x1={dx * 0.6} y1={50} x2={dx} y2={110} stroke={GOLD} strokeWidth={4} />)}
  </g>
);
const SmallJar: React.FC<{ x: number; y: number; c: string; s?: number }> = ({ x, y, c, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-30} y={-100} width={60} height={16} rx={4} fill={c} stroke={INK2} strokeWidth={2} />
    <rect x={-36} y={-86} width={72} height={86} rx={14} fill="#EAF7FB" stroke={INK2} strokeWidth={2} />
    {[[-14, -22], [12, -22], [0, -50]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={13} fill={COOKIE} stroke={INK2} strokeWidth={1.5} />)}
  </g>
);
const Tree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-14} y={-40} width={28} height={40} fill="#8B5A2B" stroke={INK2} strokeWidth={3} />
    <rect x={-40} y={-10} width={80} height={40} rx={6} fill={XRED} stroke={INK2} strokeWidth={3} />
    {[[0, -320, 70, -200], [0, -250, 95, -120], [0, -180, 120, -40]].map(([cx, top, half, bot], i) => <path key={i} d={`M ${cx} ${top} L ${cx + half} ${bot} L ${cx - half} ${bot} Z`} fill={XGREEN} stroke={INK2} strokeWidth={3} />)}
    {[[-30, -230, XRED], [30, -170, GOLD], [-60, -90, "#7B9CFF"], [50, -80, XRED], [0, -130, GOLD], [-20, -60, XRED], [80, -55, GOLD]].map(([cx, cy, c], i) => <circle key={i} cx={cx as number} cy={cy as number} r={11} fill={c as string} stroke={INK2} strokeWidth={2} />)}
    <path d="M 0 -360 l 10 22 l 24 2 l -18 15 l 6 24 l -22 -13 l -22 13 l 6 -24 l -18 -15 l 24 -2 Z" fill={GOLD} stroke={INK2} strokeWidth={2} />
  </g>
);

/** Tanya's home kitchen-bakery: warm yellow wall, chalk sign, window, shelves of jars, fairy lights, paper star, small tree, worktop. */
export const Kitchen7: React.FC = () => (
  <Storybook2 id="kitchen7" bg="#FFE9C4" light="#FFFFFF"
    far={<>
      <rect width={W} height={H} fill="#FFE3B3" />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 96} y={0} width={48} height={1200} fill="#FFD99A" opacity={0.45} />)}
    </>}
    near={<>
      {/* chalk sign (right of the watermark) */}
      <B x={340} y={110} w={710} h={130} f="#22352B" rx={18} s={6} />
      <rect x={340} y={110} width={710} height={130} rx={18} fill="none" stroke="#A0632F" strokeWidth={10} />
      <T x={695} y={175} size={54} fill="#FFFFFF">TANYA'S TIN</T>
      <T x={695} y={220} size={30} fill={GOLD}>★ Home Bakery · Kolkata ★</T>
      {/* window */}
      <B x={60} y={330} w={300} h={360} f="#BDE3FF" rx={12} s={5} />
      <rect x={60} y={330} width={300} height={360} rx={12} fill="none" stroke="#FFFFFF" strokeWidth={10} />
      <line x1={210} y1={330} x2={210} y2={690} stroke="#FFFFFF" strokeWidth={10} /><line x1={60} y1={510} x2={360} y2={510} stroke="#FFFFFF" strokeWidth={10} />
      <circle cx={130} cy={400} r={26} fill="#FFF3B0" opacity={0.9} />
      <path d="M 70 690 Q 100 600 120 690 Z M 300 690 Q 330 610 350 690 Z" fill="#7FD1AE" stroke={INK2} strokeWidth={2} />
      {/* paper star in window */}
      <PaperStar x={210} y={500} s={0.9} />
      {/* fairy lights */}
      <Lights x1={0} x2={1080} y={270} sag={40} n={18} />
      {/* shelves with jars */}
      {[470, 680].map((y, r) => <g key={y}>
        <B x={430} y={y} w={600} h={22} f="#C98546" s={3} />
        {[0, 1, 2, 3, 4, 5].map((i) => <SmallJar key={i} x={480 + i * 98} y={y} c={[XRED, XGREEN, GOLD][(i + r) % 3]} s={0.9} />)}
      </g>)}
      {/* backsplash tiles + worktop */}
      <rect x={0} y={760} width={W} height={380} fill="#FFF7EA" />
      {Array.from({ length: 12 }).map((_, c) => Array.from({ length: 5 }).map((_, r) => <rect key={`${c}${r}`} x={c * 90 + 2} y={762 + r * 76} width={86} height={72} fill={(c + r) % 2 ? "#FFFFFF" : "#FDE7C6"} stroke="#F2D4A6" strokeWidth={2} />))}
      {/* small oven on worktop */}
      <B x={60} y={900} w={250} h={220} f="#E9ECEF" rx={16} s={4} />
      <B x={80} y={950} w={160} h={150} f="#FF9F1C" rx={10} s={3} />
      {[0, 1, 2].map((i) => <circle key={i} cx={275} cy={960 + i * 45} r={13} fill="#FFFFFF" stroke={INK2} strokeWidth={2.5} />)}
      {/* mixing bowl, rolling pin, flour */}
      <path d="M 380 1050 Q 450 1130 520 1050 Z" fill="#7FD1AE" stroke={INK2} strokeWidth={3} />
      <ellipse cx={450} cy={1050} rx={72} ry={14} fill="#FFF3E0" stroke={INK2} strokeWidth={3} />
      <rect x={560} y={1090} width={180} height={26} rx={13} fill="#D9A15B" stroke={INK2} strokeWidth={3} />
      <rect x={780} y={1000} width={90} height={120} rx={14} fill="#FFFFFF" stroke={INK2} strokeWidth={3} /><T x={825} y={1070} size={20} fill={XRED}>MAIDA</T>
      <B x={0} y={1120} w={W} h={60} f="#A0632F" s={4} />
      <rect x={0} y={1180} width={W} height={330} fill="#F6D7A7" />
      {Array.from({ length: 6 }).map((_, i) => <B key={i} x={20 + i * 180} y={1210} w={160} h={260} f="#E9B872" rx={10} s={3} />)}
      {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={100 + i * 180} cy={1340} r={10} fill="#8B5A2B" stroke={INK2} strokeWidth={2} />)}
      {/* floor */}
      <rect x={0} y={1510} width={W} height={410} fill="#E8B4A0" />
      {Array.from({ length: 10 }).map((_, c) => Array.from({ length: 5 }).map((_, r) => (c + r) % 2 ? null : <rect key={`${c}${r}`} x={c * 108} y={1510 + r * 82} width={108} height={82} fill="#D9927A" />))}
      <rect x={0} y={1506} width={W} height={8} fill={INK2} />
      {/* tree in the corner */}
      <Tree x={980} y={1500} s={0.9} />
    </>}
  />
);

/** Park Street at Christmas night: old colonial bakery with red awning, glass window of plum cakes, canopy of lights, yellow taxi. */
export const ParkStreet7: React.FC = () => (
  <Storybook2 id="park7" bg="#1E2A5A" light="#FFE9B0"
    far={<>
      <defs><linearGradient id="sky7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#142050" /><stop offset="1" stopColor="#3A3F8F" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sky7)" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 137) % W} cy={60 + ((i * 89) % 300)} r={i % 3 ? 2.5 : 4} fill="#FFF7D6" opacity={0.8} />)}
      {[[-20, 380, 300, 900, "#F3E3C3"], [780, 420, 320, 900, "#E9D2B4"]].map(([x, y, w, h, c], i) => <g key={i}>
        <rect x={x as number} y={y as number} width={w as number} height={h as number} fill={c as string} stroke={INK2} strokeWidth={2} />
        {[0, 1, 2].map((r) => [0, 1].map((k) => <path key={`${r}${k}`} d={`M ${(x as number) + 50 + k * 130} ${(y as number) + 170 + r * 190} v -70 a 40 40 0 0 1 80 0 v 70 Z`} fill="#FFD37A" stroke={INK2} strokeWidth={2} opacity={0.9} />))}
      </g>)}
    </>}
    near={<>
      {/* canopy of lights across the street */}
      {[300, 380, 460].map((y, i) => <Lights key={y} x1={-40} x2={1120} y={y} sag={50 + i * 10} n={20} />)}
      {[0, 1, 2, 3, 4].map((i) => <PaperStar key={i} x={120 + i * 210} y={560} s={0.55} c={[XRED, GOLD, "#7FD1AE", XRED, GOLD][i]} />)}
      {/* bakery facade */}
      <B x={180} y={640} w={720} h={870} f="#F6E7CF" s={5} />
      <B x={210} y={660} w={660} h={110} f="#7A1F2B" rx={10} s={4} />
      <T x={540} y={722} size={58} fill="#FFFFFF">ROSEMARY BAKERY</T>
      <T x={540} y={758} size={26} fill={GOLD}>★ Park Street · since 1932 ★</T>
      {/* awning */}
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${180 + i * 80} 780 h 80 l -6 90 q -34 24 -68 0 Z`} fill={i % 2 ? "#FFFFFF" : XRED} stroke={INK2} strokeWidth={3} />)}
      {/* display window with cakes */}
      <B x={220} y={900} w={400} h={360} f="#FFE6A8" rx={8} s={4} />
      {[0, 1].map((r) => <g key={r}><rect x={230} y={1010 + r * 140} width={380} height={14} fill="#C98546" stroke={INK2} strokeWidth={2} />
        {[0, 1, 2].map((i) => <g key={i}><path d={`M ${250 + i * 120} 1008 l 10 -60 h 80 l 10 60 Z`} transform={`translate(0 ${r * 140})`} fill="#6B3A2A" stroke={INK2} strokeWidth={2} />{[0, 1, 2].map((k) => <circle key={k} cx={275 + i * 120 + k * 22} cy={970 + r * 140} r={6} fill={k % 2 ? GOLD : XRED} />)}</g>)}</g>)}
      <rect x={220} y={900} width={400} height={360} rx={8} fill="#FFFFFF" opacity={0.12} />
      {/* door with wreath */}
      <B x={660} y={900} w={200} h={600} f="#3E6B4A" rx={8} s={4} />
      <rect x={685} y={930} width={150} height={220} fill="#FFD37A" stroke={INK2} strokeWidth={3} />
      <circle cx={760} cy={1250} r={56} fill="none" stroke={XGREEN} strokeWidth={26} />
      <circle cx={760} cy={1250} r={56} fill="none" stroke="#1B4332" strokeWidth={3} strokeDasharray="6 10" />
      <path d="M 742 1200 l 18 14 l 18 -14 l -4 22 h -28 Z" fill={XRED} stroke={INK2} strokeWidth={2} />
      <circle cx={840} cy={1330} r={9} fill={GOLD} stroke={INK2} strokeWidth={2} />
      {/* old lamp post */}
      <rect x={950} y={760} width={18} height={760} fill="#2C2640" />
      <path d="M 930 760 h 58 l -10 -60 h -38 Z" fill="#FFE08A" stroke={INK2} strokeWidth={3} />
      <circle cx={959} cy={730} r={60} fill="#FFE08A" opacity={0.25} />
      {/* yellow Kolkata taxi (left, partly off-screen) */}
      <g transform="translate(-120 1290)">
        <path d="M 20 120 L 40 60 Q 60 20 120 18 L 230 18 Q 280 22 300 70 L 330 120 Z" fill="#FFC300" stroke={INK2} strokeWidth={4} />
        <rect x={0} y={110} width={350} height={70} rx={20} fill="#FFC300" stroke={INK2} strokeWidth={4} />
        <path d="M 90 30 L 70 100 H 170 V 30 Z M 190 30 V 100 H 290 L 260 40 Q 250 30 230 30 Z" fill="#BDE3FF" stroke={INK2} strokeWidth={3} />
        <rect x={140} y={0} width={70} height={22} rx={6} fill="#FFFFFF" stroke={INK2} strokeWidth={3} /><T x={175} y={18} size={16} fill={INK2}>TAXI</T>
        {[80, 280].map((cx) => <g key={cx}><circle cx={cx} cy={182} r={34} fill="#2C2640" stroke={INK2} strokeWidth={3} /><circle cx={cx} cy={182} r={12} fill="#C9CED4" /></g>)}
      </g>
      {/* footpath + road */}
      <rect x={0} y={1510} width={W} height={130} fill="#C9C3B6" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 100} y1={1510} x2={i * 100} y2={1640} stroke="#ADA697" strokeWidth={3} />)}
      <rect x={0} y={1506} width={W} height={8} fill={INK2} />
      <rect x={0} y={1640} width={W} height={280} fill="#4A4E69" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={40 + i * 230} y={1770} width={140} height={16} rx={8} fill="#F2F2F2" />)}
    </>}
  />
);

/** Building stair landing in a Kolkata para: green door with wreath, letter box, plant, red-oxide floor. */
export const Landing7: React.FC = () => (
  <Storybook2 id="landing7" bg="#CFE8DD" light="#FFFFFF"
    far={<>
      <rect width={W} height={H} fill="#BFE0D2" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={i * 120} y={0} width={60} height={1500} fill="#B2D8C8" opacity={0.5} />)}
    </>}
    near={<>
      <Lights x1={0} x2={1080} y={280} sag={40} n={16} />
      <B x={340} y={400} w={420} h={1110} f="#2D6A4F" rx={10} s={5} />
      {[0, 1].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={380 + c * 180} y={450 + r * 480} width={160} height={420} rx={8} fill="#3D8B66" stroke={INK2} strokeWidth={3} />))}
      <circle cx={550} cy={620} r={80} fill="none" stroke={XGREEN} strokeWidth={34} />
      <circle cx={550} cy={620} r={80} fill="none" stroke="#1B4332" strokeWidth={3} strokeDasharray="7 11" />
      {[[500, 560], [600, 580], [520, 690], [610, 680]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill={i % 2 ? GOLD : XRED} stroke={INK2} strokeWidth={2} />)}
      <path d="M 520 540 l 30 22 l 30 -22 l -6 30 h -48 Z" fill={XRED} stroke={INK2} strokeWidth={2} />
      <circle cx={720} cy={1010} r={12} fill={GOLD} stroke={INK2} strokeWidth={2} />
      <B x={830} y={820} w={150} h={110} f={XRED} rx={8} s={4} /><T x={905} y={885} size={24} fill="#FFFFFF">LETTERS</T>
      <B x={110} y={1000} w={160} h={110} f="#FFFFFF" rx={6} s={3} /><T x={190} y={1048} size={26} fill={INK2}>Flat 2B</T><T x={190} y={1086} size={22} fill="#8A7E70">GHOSH</T>
      <path d="M 70 1500 L 90 1380 H 250 L 270 1500 Z" fill="#C0533A" stroke={INK2} strokeWidth={3} />
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={130 + i * 22} cy={1350 - (i % 2) * 40} rx={22} ry={60} fill="#3DBE8B" stroke={INK2} strokeWidth={2} transform={`rotate(${-30 + i * 15} ${130 + i * 22} ${1380})`} />)}
      <rect x={0} y={1510} width={W} height={410} fill="#B5473A" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={i * 150} y1={1510} x2={i * 150 - 80} y2={1920} stroke="#9C3B30" strokeWidth={3} />)}
      <rect x={0} y={1506} width={W} height={8} fill={INK2} />
    </>}
  />
);

/** Concept background: warm grid with soft cookies and stars. */
export const ConceptScarcity7: React.FC = () => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <defs>
        <radialGradient id="c7g" cx="0.5" cy="0.4" r="0.9"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor={P7.bg} /></radialGradient>
        <pattern id="c7grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="#FBDDA6" strokeWidth="2" /></pattern>
      </defs>
      <rect width={W} height={H} fill="url(#c7g)" /><rect width={W} height={H} fill="url(#c7grid)" />
      {[[120, 560, 90], [980, 900, 110], [170, 1540, 80], [930, 1660, 70], [880, 300, 60]].map(([x, y, r], i) => (
        <g key={i} opacity={0.22}><circle cx={x} cy={y} r={r} fill={COOKIE} />{[[-0.4, -0.3], [0.35, -0.2], [0, 0.35]].map(([dx, dy], k) => <circle key={k} cx={x + dx * r} cy={y + dy * r} r={r * 0.13} fill="#5A3A22" />)}</g>))}
      <Lights x1={-20} x2={1100} y={0} sag={40} n={18} />
    </svg>
  </AbsoluteFill>
);

export const EP007_BGS: Record<string, React.FC> = {
  "ep007-kitchen": Kitchen7,
  "ep007-parkstreet": ParkStreet7,
  "ep007-landing": Landing7,
  "ep007-concept": ConceptScarcity7,
};
