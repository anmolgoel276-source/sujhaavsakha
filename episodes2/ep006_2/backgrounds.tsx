// Episode 6 backgrounds — rendered ONCE to PNG (node scripts2/render-bgs2.mjs ep006).
import React from "react";
import { AbsoluteFill } from "remotion";
import "@fontsource/baloo-2/800.css";
import { Storybook2, INK2 } from "../../backgrounds2/scenes2";
import { P6, FONT, GOLD, RED, TEAL } from "./props";

const W = 1080, H = 1920;
const B: React.FC<{ x: number; y: number; w: number; h: number; f: string; rx?: number; o?: number; s?: number }> = ({ x, y, w, h, f, rx = 0, o = 1, s = 3 }) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={f} stroke={INK2} strokeWidth={s} opacity={o} />;
const T: React.FC<{ x: number; y: number; size: number; fill: string; children: React.ReactNode; anchor?: "middle" | "start" }> = ({ x, y, size, fill, children, anchor = "middle" }) => <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={800} fill={fill} fontFamily={FONT}>{children}</text>;

/** Hairstyle chart poster (cartoon heads with different cuts). */
const StylePoster: React.FC<{ x: number; y: number; w: number; h: number; c: string; title: string }> = ({ x, y, w, h, c, title }) => (
  <g>
    <B x={x} y={y} w={w} h={h} f={c} rx={6} />
    <T x={x + w / 2} y={y + 40} size={28} fill="#FFFFFF">{title}</T>
    {[0, 1, 2, 3].map((i) => { const cx = x + w * (0.27 + (i % 2) * 0.46), cy = y + 105 + Math.floor(i / 2) * (h - 140) / 2; return (
      <g key={i}>
        <circle cx={cx} cy={cy} r={34} fill={["#E6B78E", "#D49C6E", "#F2CDA8", "#BC8156"][i]} stroke={INK2} strokeWidth={2} />
        <path d={[`M ${cx - 34} ${cy - 4} Q ${cx - 30} ${cy - 46} ${cx} ${cy - 44} Q ${cx + 32} ${cy - 46} ${cx + 34} ${cy - 4} Q ${cx + 10} ${cy - 26} ${cx - 34} ${cy - 4} Z`,
          `M ${cx - 34} ${cy - 8} L ${cx - 24} ${cy - 50} L ${cx - 10} ${cy - 34} L ${cx} ${cy - 56} L ${cx + 10} ${cy - 34} L ${cx + 24} ${cy - 50} L ${cx + 34} ${cy - 8} Z`,
          `M ${cx - 34} ${cy} Q ${cx - 40} ${cy - 50} ${cx} ${cy - 46} Q ${cx + 40} ${cy - 50} ${cx + 34} ${cy} Q ${cx + 20} ${cy - 30} ${cx} ${cy - 30} Q ${cx - 20} ${cy - 30} ${cx - 34} ${cy} Z`,
          `M ${cx - 30} ${cy - 18} Q ${cx} ${cy - 44} ${cx + 30} ${cy - 18} Q ${cx} ${cy - 30} ${cx - 30} ${cy - 18} Z`][i]} fill="#2A2220" />
        <path d={`M ${cx - 10} ${cy + 12} q 10 8 20 0`} stroke={INK2} strokeWidth={2} fill="none" />
        <circle cx={cx - 11} cy={cy} r={3} fill={INK2} /><circle cx={cx + 11} cy={cy} r={3} fill={INK2} />
      </g>); })}
  </g>
);
/** Shelf bottles, comb jar, powder tin. */
const Bottles: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    {[["#3A86FF", 40, 90], ["#FF6F91", 34, 70], ["#2E9E6E", 30, 100], ["#FFC300", 44, 60], ["#7B2CBF", 30, 80]].map(([c, w, h], i) => {
      const xx = x + i * 62; return <g key={i}><B x={xx} y={y - (h as number)} w={w as number} h={h as number} f={c as string} rx={8} s={2.5} /><B x={xx + (w as number) / 2 - 7} y={y - (h as number) - 16} w={14} h={16} f="#FFFFFF" s={2} /></g>;
    })}
    <B x={x + 330} y={y - 80} w={56} h={80} f="#BDE7FF" rx={6} s={2.5} o={0.85} />
    {[0, 1, 2].map((i) => <rect key={i} x={x + 340 + i * 14} y={y - 116} width={6} height={60} fill={["#E63946", "#1FB5A6", "#FFC300"][i]} stroke={INK2} strokeWidth={1.5} />)}
    <B x={x + 410} y={y - 54} w={70} h={54} f="#FFFFFF" rx={10} s={2.5} /><T x={x + 445} y={y - 20} size={16} fill={RED}>POWDER</T>
  </g>
);
/** Ceiling fan. */
const Fan: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g><line x1={x} y1={y - 60} x2={x} y2={y} stroke={INK2} strokeWidth={5} /><ellipse cx={x - 110} cy={y + 8} rx={110} ry={14} fill="#8D99AE" stroke={INK2} strokeWidth={2} /><ellipse cx={x + 110} cy={y + 8} rx={110} ry={14} fill="#8D99AE" stroke={INK2} strokeWidth={2} /><circle cx={x} cy={y + 6} r={22} fill="#5C677D" stroke={INK2} strokeWidth={2} /></g>
);
/** Bunting triangles across the top. */
const Bunting: React.FC<{ y: number }> = ({ y }) => (
  <g>{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M ${i * 70} ${y} l 35 46 l 35 -46`} fill={["#FF6F91", "#FFC75F", "#7B9CFF", TEAL][i % 4]} stroke={INK2} strokeWidth={2} />)}</g>
);

/** Inside Raju's saloon: sign (right of the watermark), style posters, clock spot, two mirrors with shelf, tiled lower wall, checked floor. */
export const Saloon6: React.FC = () => (
  <Storybook2 id="saloon6" bg="#FFE3EC" light="#FFFFFF"
    far={<>
      <rect width={W} height={H} fill="#FFDCE8" />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 96} y={0} width={48} height={1180} fill="#FFC9DB" opacity={0.6} />)}
      <Fan x={540} y={300} />
    </>}
    near={<>
      {/* header sign */}
      <B x={340} y={110} w={720} h={120} f={TEAL} rx={18} s={4} />
      <T x={700} y={172} size={50} fill="#FFFFFF">RAJU HAIR CUTTING</T>
      <T x={700} y={214} size={30} fill={GOLD}>✂ SALOON · Govind Nagar ✂</T>
      {/* left wall: style posters + calendar */}
      <StylePoster x={30} y={330} w={300} h={380} c="#7B2CBF" title="NEW STYLES" />
      <B x={70} y={760} w={220} h={250} f="#FFFFFF" rx={6} />
      <B x={70} y={760} w={220} h={60} f={RED} rx={6} /><T x={180} y={802} size={30} fill="#FFFFFF">CALENDAR</T>
      {Array.from({ length: 20 }).map((_, i) => <rect key={i} x={86 + (i % 5) * 40} y={836 + Math.floor(i / 5) * 40} width={30} height={28} fill={i === 14 ? "#FFC75F" : "#F3EDF7"} stroke={INK2} strokeWidth={1.2} />)}
      {/* right wall: two arched mirrors */}
      {[400, 750].map((x, i) => <g key={i}>
        <path d={`M ${x} 1000 V 470 a 150 150 0 0 1 300 0 V 1000 Z`} fill={GOLD} stroke={INK2} strokeWidth={4} />
        <path d={`M ${x + 18} 990 V 474 a 132 132 0 0 1 264 0 V 990 Z`} fill="#CFE9F7" stroke={INK2} strokeWidth={3} />
        <path d={`M ${x + 60} 520 L ${x + 120} 460 M ${x + 60} 580 L ${x + 170} 470`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
      </g>)}
      {/* shelf under the mirrors */}
      <B x={380} y={1000} w={700} h={40} f="#C98546" s={4} />
      <Bottles x={410} y={1000} />
      {/* tiled lower wall */}
      <rect x={0} y={1180} width={W} height={330} fill="#9FD8EF" />
      {Array.from({ length: 12 }).map((_, c) => Array.from({ length: 4 }).map((_, r) => <rect key={`${c}${r}`} x={c * 90} y={1180 + r * 82} width={90} height={82} fill="none" stroke="#7CC0DC" strokeWidth={3} />))}
      <rect x={0} y={1176} width={W} height={12} fill="#FFFFFF" stroke={INK2} strokeWidth={2} />
      {/* checked floor */}
      <rect x={0} y={1510} width={W} height={410} fill="#FFF5E6" />
      {Array.from({ length: 10 }).map((_, c) => Array.from({ length: 5 }).map((_, r) => (c + r) % 2 ? null : <rect key={`${c}${r}`} x={c * 108} y={1510 + r * 82} width={108} height={82} fill="#3B3355" opacity={0.85} />))}
      <rect x={0} y={1506} width={W} height={8} fill={INK2} />
    </>}
  />
);

/** Govind Nagar street, Raju's saloon front with barber pole. Door area x≈320–760 kept clear for characters. */
export const Street6: React.FC = () => (
  <Storybook2 id="street6" bg="#9EDCFF" light="#FFFFFF"
    far={<>
      <rect width={W} height={700} fill="#A9E1FF" />
      <circle cx={920} cy={150} r={80} fill="#FFE14D" /><circle cx={920} cy={150} r={118} fill="#FFE14D" opacity={0.25} />
      {[[-10, 380, 260, 480, "#FFD6A5"], [820, 340, 280, 520, "#CDB4DB"]].map(([x, y, w, h, c], i) => (
        <g key={i}><B x={x as number} y={y as number} w={w as number} h={h as number} f={c as string} s={3} />
          {[0, 1].map((r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={(x as number) + 40 + k * 110} y={(y as number) + 50 + r * 140} width={70} height={90} rx={8} fill="#5C6F8A" stroke={INK2} strokeWidth={2} />))}
        </g>))}
      <path d="M 0 330 Q 540 420 1080 330" stroke={INK2} strokeWidth={2} fill="none" opacity={0.5} />
    </>}
    near={<>
      {/* shop building */}
      <B x={200} y={420} w={700} h={1100} f="#FFB4C8" s={4} />
      <B x={230} y={460} w={640} h={140} f={TEAL} rx={14} s={4} />
      <T x={550} y={528} size={54} fill="#FFFFFF">RAJU HAIR CUTTING</T>
      <T x={550} y={578} size={30} fill={GOLD}>✂ SALOON ✂</T>
      {/* striped awning */}
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${200 + i * 70} 640 L ${270 + i * 70} 640 L ${270 + i * 70} 720 Q ${235 + i * 70} 750 ${200 + i * 70} 720 Z`} fill={i % 2 ? "#FFFFFF" : RED} stroke={INK2} strokeWidth={2.5} />)}
      {/* open doorway: inside glimpse */}
      <B x={300} y={760} w={500} h={760} f="#FFE3EC" s={4} />
      <path d="M 520 860 V 820 a 80 80 0 0 1 160 0 V 1000 H 520 Z" fill="#CFE9F7" stroke={INK2} strokeWidth={3} />
      <B x={330} y={1020} w={440} h={26} f="#C98546" s={3} />
      {/* small window with poster */}
      <B x={810} y={800} w={70} h={180} f="#CFE9F7" s={3} />
      {/* step + street */}
      <B x={180} y={1500} w={740} h={40} f="#D9D2C5" s={3} />
      <rect x={0} y={1540} width={W} height={380} fill="#C9C1B6" />
      <rect x={0} y={1700} width={W} height={220} fill="#A7A39C" />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={40 + i * 190} y={1800} width={110} height={14} fill="#FFFFFF" opacity={0.8} />)}
      {/* potted tulsi */}
      <B x={920} y={1420} w={90} h={90} f="#C1440E" rx={10} s={3} />
      <circle cx={940} cy={1400} r={30} fill="#3BA55C" stroke={INK2} strokeWidth={2} /><circle cx={985} cy={1390} r={34} fill="#2E9E6E" stroke={INK2} strokeWidth={2} />
      {/* Sunday bunting */}
      <Bunting y={250} />
    </>}
  />
);

/** Janta Bank hall: token screen (top right, clear of the watermark), cash counters, TV with cricket. */
export const Bank6: React.FC = () => (
  <Storybook2 id="bank6" bg="#E8F1FF" light="#FFFFFF"
    far={<>
      <rect width={W} height={H} fill="#E3EEFF" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 140} y={0} width={70} height={1200} fill="#D6E6FF" opacity={0.7} />)}
    </>}
    near={<>
      <B x={360} y={110} w={700} h={110} f="#2E5AAC" rx={14} s={4} />
      <T x={710} y={180} size={50} fill="#FFFFFF">🏦 JANTA BANK</T>
      {/* token screen */}
      <B x={600} y={270} w={440} h={250} f="#1E1E2E" rx={18} s={5} />
      <T x={820} y={330} size={34} fill="#9EF0C2">NOW SERVING</T>
      <T x={820} y={460} size={130} fill="#FFDD4D">47</T>
      {/* TV with cricket */}
      <B x={40} y={290} w={420} h={260} f="#2B2D42" rx={16} s={5} />
      <rect x={60} y={310} width={380} height={220} fill="#4CAF50" />
      <ellipse cx={250} cy={420} rx={120} ry={60} fill="#C8E6A0" />
      <rect x={244} y={392} width={12} height={56} fill="#FFF3C4" stroke={INK2} strokeWidth={1.5} />
      <circle cx={190} cy={380} r={8} fill="#FFFFFF" stroke={INK2} strokeWidth={1.5} />
      <B x={70} y={318} w={150} h={34} f="#D7263D" rx={6} s={1.5} /><T x={145} y={344} size={22} fill="#FFFFFF">IND 248/3</T>
      <B x={230} y={550} w={40} h={50} f="#5C677D" s={2} />
      {/* counters */}
      {[0, 1, 2].map((i) => <g key={i}>
        <B x={30 + i * 350} y={700} w={330} h={380} f="#FFFFFF" rx={10} s={4} />
        <B x={50 + i * 350} y={720} w={290} h={60} f={["#FFC75F", "#7B9CFF", "#FF6F91"][i]} rx={8} s={3} />
        <T x={195 + i * 350} y={762} size={30} fill={INK2}>{["CASH", "PASSBOOK", "LOAN"][i]}</T>
        <rect x={60 + i * 350} y={800} width={270} height={260} fill="#DFF3FF" stroke={INK2} strokeWidth={3} opacity={0.85} />
      </g>)}
      <B x={0} y={1080} w={W} h={100} f="#B07A4F" s={4} />
      <rect x={0} y={1180} width={W} height={330} fill="#F0E6D8" />
      <rect x={0} y={1510} width={W} height={410} fill="#E9E2F2" />
      {Array.from({ length: 10 }).map((_, c) => Array.from({ length: 5 }).map((_, r) => (c + r) % 2 ? null : <rect key={`${c}${r}`} x={c * 108} y={1510 + r * 82} width={108} height={82} fill="#C9BFE0" />))}
      <rect x={0} y={1506} width={W} height={8} fill={INK2} />
      {/* row of steel chairs (back) */}
      {[0, 1, 2, 3].map((i) => <g key={i}><B x={40 + i * 140} y={1300} w={110} h={110} f="#9AA5B5" rx={10} s={3} /><B x={40 + i * 140} y={1410} w={110} h={20} f="#7D8899" s={3} /></g>)}
    </>}
  />
);

/** Concept background: pastel grid with soft clocks and hourglasses. */
export const ConceptWait6: React.FC = () => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <defs>
        <radialGradient id="c6g" cx="0.5" cy="0.4" r="0.9"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor={P6.bg} /></radialGradient>
        <pattern id="c6grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="#F6CFE0" strokeWidth="2" /></pattern>
      </defs>
      <rect width={W} height={H} fill="url(#c6g)" /><rect width={W} height={H} fill="url(#c6grid)" />
      {[[120, 560, 110, P6.accent], [980, 900, 140, P6.primary], [170, 1520, 100, P6.highlight], [930, 1660, 90, TEAL]].map(([x, y, r, c], i) => (
        <g key={i} opacity={0.22}><circle cx={x as number} cy={y as number} r={r as number} fill={c as string} /><line x1={x as number} y1={y as number} x2={x as number} y2={(y as number) - (r as number) * 0.6} stroke={INK2} strokeWidth={6} /><line x1={x as number} y1={y as number} x2={(x as number) + (r as number) * 0.45} y2={y as number} stroke={INK2} strokeWidth={6} /></g>))}
      <Bunting y={0} />
    </svg>
  </AbsoluteFill>
);

export const EP006_BGS: Record<string, React.FC> = {
  "ep006-saloon": Saloon6,
  "ep006-street": Street6,
  "ep006-bank": Bank6,
  "ep006-concept": ConceptWait6,
};
