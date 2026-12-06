// Episode 5 backgrounds — rendered ONCE to PNG (node scripts2/render-bgs2.mjs ep005).
import React from "react";
import { AbsoluteFill } from "remotion";
import "@fontsource/baloo-2/800.css";
import { Storybook2, INK2 } from "../../backgrounds2/scenes2";
import { P5, FONT, GOLD } from "./props";

const W = 1080, H = 1920;
const B: React.FC<{ x: number; y: number; w: number; h: number; f: string; rx?: number; o?: number; s?: number }> = ({ x, y, w, h, f, rx = 0, o = 1, s = 3 }) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={f} stroke={INK2} strokeWidth={s} opacity={o} />;
const T: React.FC<{ x: number; y: number; size: number; fill: string; children: React.ReactNode; anchor?: "middle" | "start"; font?: string }> = ({ x, y, size, fill, children, anchor = "middle", font = FONT }) => <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={800} fill={font === FONT ? fill : fill} fontFamily={font}>{children}</text>;

const SAREE_COLS = ["#E63946", "#FF6F91", "#7B2CBF", "#1FB5A6", "#F2B705", "#3A86FF", "#FF8C1A", "#2E9E6E", "#C2185B", "#00A6A6", "#9C27B0", "#FFB703"];
const sc = (i: number) => SAREE_COLS[(i * 7 + 3) % SAREE_COLS.length];

/** Folded saree stack (striped bundle with gold border line). */
const Stack: React.FC<{ x: number; y: number; w: number; n?: number; seed?: number }> = ({ x, y, w, n = 4, seed = 0 }) => (
  <g>{Array.from({ length: n }).map((_, k) => { const c = sc(seed + k); const yy = y - (k + 1) * 18; return <g key={k}><rect x={x + (k % 2) * 3} y={yy} width={w} height={18} rx={4} fill={c} stroke={INK2} strokeWidth={2} /><rect x={x + (k % 2) * 3 + 4} y={yy + 11} width={w - 8} height={4} fill={GOLD} opacity={0.9} /></g>; })}</g>
);
/** Cubby shelf wall with saree stacks. */
const Shelves: React.FC<{ x: number; y: number; cols: number; rows: number; cw: number; ch: number; wood?: string; seed?: number }> = ({ x, y, cols, rows, cw, ch, wood = "#A0522D", seed = 0 }) => (
  <g>
    <B x={x} y={y} w={cols * cw} h={rows * ch} f={wood} s={4} />
    {Array.from({ length: rows }).map((_, r) => Array.from({ length: cols }).map((_, c) => (
      <g key={`${r}${c}`}><rect x={x + c * cw + 8} y={y + r * ch + 8} width={cw - 16} height={ch - 16} fill="#6B3A1F" /><Stack x={x + c * cw + 16} y={y + (r + 1) * ch - 10} w={cw - 34} n={Math.max(2, Math.floor((ch - 30) / 19))} seed={seed + r * cols + c} /></g>
    )))}
  </g>
);
/** Hanging saree on a rod (simple drape). */
const Hang: React.FC<{ x: number; y: number; w?: number; h?: number; c: string; b?: string }> = ({ x, y, w = 120, h = 220, c, b = GOLD }) => (
  <g>
    <path d={`M ${x} ${y} L ${x + w} ${y} L ${x + w + 8} ${y + h} Q ${x + w / 2} ${y + h + 18} ${x - 8} ${y + h} Z`} fill={c} stroke={INK2} strokeWidth={3} />
    <path d={`M ${x - 6} ${y + h - 26} Q ${x + w / 2} ${y + h - 8} ${x + w + 6} ${y + h - 26} L ${x + w + 8} ${y + h} Q ${x + w / 2} ${y + h + 18} ${x - 8} ${y + h} Z`} fill={b} stroke={INK2} strokeWidth={2} />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={x + 22 + (i % 3) * 38} cy={y + 50 + Math.floor(i / 3) * 70} r={6} fill={b} opacity={0.9} />)}
  </g>
);
/** Marigold toran with mango leaves. */
const Toran: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g>
    <path d={`M ${x} ${y} Q ${x + w / 2} ${y + 40} ${x + w} ${y}`} stroke="#3E6B2E" strokeWidth={4} fill="none" />
    {Array.from({ length: Math.floor(w / 34) }).map((_, i) => { const xx = x + 17 + i * 34; const yy = y + Math.sin(((xx - x) / w) * Math.PI) * 38; return <g key={i}><path d={`M ${xx} ${yy} q -10 26 0 44 q 10 -18 0 -44`} fill="#3BA55C" stroke={INK2} strokeWidth={1.5} /><circle cx={xx} cy={yy + 6} r={11} fill={i % 2 ? "#FF8C1A" : "#FFC300"} stroke={INK2} strokeWidth={2} /><circle cx={xx} cy={yy + 26} r={9} fill={i % 2 ? "#FFC300" : "#FF8C1A"} stroke={INK2} strokeWidth={2} /></g>; })}
  </g>
);
/** Old-Lucknow building with arched windows (jharokha). */
const OldBuilding: React.FC<{ x: number; y: number; w: number; h: number; c: string; sign?: string; signC?: string }> = ({ x, y, w, h, c, sign, signC = "#2E86AB" }) => (
  <g>
    <B x={x} y={y} w={w} h={h} f={c} s={3} />
    <path d={`M ${x - 6} ${y} L ${x + w + 6} ${y} L ${x + w + 6} ${y - 18} L ${x - 6} ${y - 18} Z`} fill="#FFFFFF" stroke={INK2} strokeWidth={2} opacity={0.8} />
    {Array.from({ length: Math.max(1, Math.floor(w / 90)) }).map((_, i) => <g key={i}><path d={`M ${x + 24 + i * 90} ${y + 120} L ${x + 24 + i * 90} ${y + 60} Q ${x + 54 + i * 90} ${y + 24} ${x + 84 + i * 90} ${y + 60} L ${x + 84 + i * 90} ${y + 120} Z`} fill="#5C6F8A" stroke={INK2} strokeWidth={2} /><rect x={x + 18 + i * 90} y={y + 120} width={72} height={10} fill="#FFFFFF" stroke={INK2} strokeWidth={2} /></g>)}
    {sign && <><B x={x + 10} y={y + 150} w={w - 20} h={56} f={signC} rx={6} s={2} /><T x={x + w / 2} y={y + 190} size={30} fill="#FFFFFF">{sign}</T></>}
  </g>
);

/** Aminabad bazaar street with Seema's shopfront (door area left free for the Banarasi stand). */
export const ShopFront5: React.FC = () => (
  <Storybook2 id="shopfront5" bg="#8FD3FF" light="#FFFFFF"
    far={<>
      <rect width={W} height={620} fill="#9EDCFF" />
      <circle cx={900} cy={140} r={80} fill="#FFE14D" /><circle cx={900} cy={140} r={115} fill="#FFE14D" opacity={0.25} />
      {[[170, 130, "#FF6F91"], [640, 90, "#7B2CBF"]].map(([x, y, c], i) => <g key={i}><path d={`M ${x} ${(y as number) - 30} L ${(x as number) + 30} ${y} L ${x} ${(y as number) + 30} L ${(x as number) - 30} ${y} Z`} fill={c as string} stroke={INK2} strokeWidth={2} /><path d={`M ${x} ${(y as number) + 30} q 10 40 -10 80`} stroke={INK2} strokeWidth={2} fill="none" /></g>)}
      <OldBuilding x={-20} y={300} w={300} h={400} c="#FFD6A5" sign="CHIKAN HOUSE" signC="#2E86AB" />
      <OldBuilding x={800} y={280} w={300} h={420} c="#CDEAC0" sign="CHOODI BAZAAR" signC="#C2185B" />
      <path d="M 0 250 Q 300 330 540 270 Q 800 210 1080 300" stroke="#2F2B33" strokeWidth={3} fill="none" />
      <path d="M 0 290 Q 400 360 700 300 Q 900 270 1080 330" stroke="#2F2B33" strokeWidth={2.5} fill="none" />
      <path d="M 0 230 Q 500 300 1080 240" stroke="#2F2B33" strokeWidth={2} fill="none" />
    </>}
    near={<>
      {/* shop facade */}
      <B x={110} y={380} w={860} h={1060} f="#FF9EBB" s={5} />
      <B x={110} y={380} w={860} h={40} f="#E05A85" s={4} />
      {/* signboard */}
      <B x={150} y={440} w={780} h={170} f="#8E0E3A" rx={16} s={5} />
      <B x={162} y={452} w={756} h={146} f="none" rx={12} s={2} />
      <rect x={168} y={458} width={744} height={134} rx={10} fill="none" stroke={GOLD} strokeWidth={4} />
      <T x={540} y={540} size={84} fill={GOLD}>SEEMA SAREES</T>
      <T x={540} y={584} size={28} fill="#FFFFFF">✦ BANARASI · SILK · CHIKANKARI · COTTON ✦</T>
      {/* striped awning */}
      <path d="M 120 630 L 960 630 L 990 720 L 90 720 Z" fill="#FFFFFF" stroke={INK2} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${120 + i * 70} 630 L ${155 + i * 70} 630 L ${148 + i * 74} 720 L ${108 + i * 74} 720 Z`} fill="#E63946" opacity={i % 2 ? 0 : 1} />)}
      {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M ${90 + i * 69} 720 q 35 34 69 0`} fill={i % 2 ? "#E63946" : "#FFFFFF"} stroke={INK2} strokeWidth={2} />)}
      <Toran x={150} y={745} w={780} />
      {/* shop opening with shelves + hanging sarees */}
      <B x={160} y={790} w={760} h={630} f="#5A2E16" s={5} />
      <Shelves x={180} y={890} cols={5} rows={3} cw={144} ch={130} seed={1} />
      <line x1={175} y1={815} x2={905} y2={815} stroke="#C9C9C9" strokeWidth={8} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Hang key={i} x={190 + i * 120} y={818} w={96} h={70} c={sc(i + 4)} />)}
      <rect x={190} y={1290} width={700} height={22} fill="#EDEDED" stroke={INK2} strokeWidth={2} />
      <rect x={390} y={797} width={300} height={12} rx={6} fill="#FFFFFF" />
      {/* side pillars */}
      {[110, 920].map((x) => <B key={x} x={x} y={720} w={50} h={720} f="#E05A85" s={4} />)}
      {/* steps + street */}
      <B x={90} y={1420} w={900} h={40} f="#C9B79C" s={4} /><B x={60} y={1460} w={960} h={40} f="#B8A587" s={4} />
      <rect y={1500} width={W} height={420} fill="#D9C3A5" />
      {Array.from({ length: 6 }).map((_, r) => Array.from({ length: 9 }).map((_, c) => <rect key={`${r}${c}`} x={c * 130 + (r % 2) * 65 - 30} y={1510 + r * 70} width={124} height={64} fill="none" stroke="#C2A982" strokeWidth={3} />))}
      {/* street details: marigold basket + small tulsi pot */}
      <g transform="translate(40 1560)"><path d="M 0 0 L 110 0 L 95 60 L 15 60 Z" fill="#B07A4F" stroke={INK2} strokeWidth={3} />{Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={14 + i * 14} cy={-6 - (i % 2) * 10} r={11} fill={i % 2 ? "#FF8C1A" : "#FFC300"} stroke={INK2} strokeWidth={1.5} />)}</g>
      <g transform="translate(960 1550)"><path d="M 0 30 L 80 30 L 70 90 L 10 90 Z" fill="#C8553D" stroke={INK2} strokeWidth={3} />{[-20, 0, 20].map((d, i) => <path key={i} d={`M 40 30 q ${d} -40 ${d * 1.6} -70`} stroke="#3BA55C" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>
    </>}
  />
);

/** Inside Seema's shop: cubby wall of folded sarees, hanging sarees, Ganesh photo, mirror, glass-top counter (front drawn over characters). */
export const ShopInside5: React.FC<{ dull?: boolean }> = ({ dull }) => (
  <Storybook2 id={dull ? "shopin-dull5" : "shopin5"} bg="#FFE3EC" light="#FFFFFF"
    far={<><rect width={W} height={H} fill="#FFD1DF" /></>}
    near={<>
      {/* wall */}
      <rect width={W} height={1270} fill="#FFC8D9" />
      <rect y={0} width={W} height={250} fill="#E05A85" />
      {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M ${i * 62} 250 l 31 40 l 31 -40`} fill={["#FFC300", "#7B2CBF", "#1FB5A6", "#FF8C1A", "#3A86FF"][i % 5]} stroke={INK2} strokeWidth={2} />)}
      <T x={700} y={160} size={60} fill="#FFFFFF">SEEMA SAREES</T>
      <T x={700} y={212} size={28} fill="#FFE8A8">शुभ ✦ लाभ</T>
      {/* tube light */}
      <rect x={380} y={300} width={320} height={16} rx={8} fill="#FFFFFF" stroke={INK2} strokeWidth={2} /><rect x={360} y={330} width={360} height={60} fill="#FFFFFF" opacity={0.18} />
      {/* Ganesh photo + garland (left), mirror (right) */}
      <B x={50} y={330} w={140} h={170} f="#F2B705" rx={6} s={4} /><B x={64} y={344} w={112} h={142} f="#FF8C1A" rx={4} s={2} />
      <circle cx={120} cy={400} r={32} fill="#FFD9A0" stroke={INK2} strokeWidth={2} /><path d="M 120 420 q -18 30 -4 46" stroke="#E07A2F" strokeWidth={8} fill="none" strokeLinecap="round" />
      {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={56 + i * 16} cy={500 + Math.sin((i / 8) * Math.PI) * 34} r={9} fill={i % 2 ? "#FFC300" : "#FF8C1A"} stroke={INK2} strokeWidth={1.5} />)}
      <B x={890} y={330} w={150} h={240} f="#CFEFFF" rx={70} s={5} /><path d="M 920 380 L 960 340 M 930 420 L 990 360" stroke="#FFFFFF" strokeWidth={8} opacity={0.8} />
      {/* hanging rod with draped sarees */}
      <line x1={230} y1={350} x2={850} y2={350} stroke="#C9C9C9" strokeWidth={10} />
      {[0, 1, 2, 3, 4].map((i) => <Hang key={i} x={250 + i * 120} y={352} w={100} h={210} c={sc(i * 2 + 1)} b={i % 2 ? GOLD : "#FFFFFF"} />)}
      {/* cubby shelves */}
      <Shelves x={40} y={620} cols={7} rows={4} cw={143} ch={150} seed={5} />
      {/* counter top with unfolded saree, wooden gaz (yardstick) and bill book */}
      <B x={0} y={1226} w={660} h={40} f="#E9D7FF" o={0.8} />
      <path d="M 80 1228 Q 200 1190 330 1222 L 330 1238 L 80 1238 Z" fill="#1FB5A6" stroke={INK2} strokeWidth={2} /><rect x={86} y={1226} width={240} height={8} fill={GOLD} />
      <rect x={380} y={1212} width={200} height={12} rx={4} fill="#D8A25E" stroke={INK2} strokeWidth={2} />
      {/* floor */}
      <rect y={1270} width={W} height={650} fill="#F7E6D3" />
      {Array.from({ length: 7 }).map((_, r) => Array.from({ length: 9 }).map((_, c) => <rect key={`${r}${c}`} x={c * 125} y={1270 + r * 95} width={125} height={95} fill={(r + c) % 2 ? "#F1D9C0" : "#F7E6D3"} />))}
      {/* white gaddi (floor mattress) with bolster on the right */}
      <B x={680} y={1640} w={420} h={90} f="#FFFFFF" rx={20} s={4} /><rect x={700} y={1700} width={380} height={10} fill="#E3E3F0" />
      <B x={980} y={1580} w={80} h={70} f="#E63946" rx={34} s={3} />
      {dull && <rect width={W} height={H} fill="#7A7A8A" opacity={0.22} />}
    </>}
  />
);

/** Glitzy Chandni Chowk emporium (fictional "Rang Mahal Sarees"). */
export const Emporium5: React.FC = () => (
  <Storybook2 id="emporium5" bg="#7B1E3A" light="#FFE7A8"
    far={<><rect width={W} height={H} fill="#8E1F45" /></>}
    near={<>
      <rect width={W} height={1290} fill="#9C1C47" />
      {/* damask pattern */}
      {Array.from({ length: 60 }).map((_, i) => <path key={i} d={`M ${(i % 10) * 112 + 56} ${330 + Math.floor(i / 10) * 160 + (i % 2) * 40} l 14 -22 l 14 22 l -14 22 Z`} fill="#B8325E" opacity={0.6} />)}
      {/* ceiling with gold trim + chandeliers */}
      <rect width={W} height={210} fill="#5E0F2B" /><rect y={200} width={W} height={18} fill={GOLD} stroke={INK2} strokeWidth={2} />
      {[260, 820].map((x) => <g key={x}><line x1={x} y1={0} x2={x} y2={80} stroke={GOLD} strokeWidth={4} /><path d={`M ${x - 90} 120 Q ${x} 190 ${x + 90} 120 Z`} fill={GOLD} stroke={INK2} strokeWidth={3} /><circle cx={x} cy={150} r={140} fill="#FFF3C4" opacity={0.18} />{Array.from({ length: 7 }).map((_, k) => <g key={k}><line x1={x - 84 + k * 28} y1={124 + Math.sin((k / 6) * Math.PI) * 30} x2={x - 84 + k * 28} y2={160 + Math.sin((k / 6) * Math.PI) * 30} stroke="#FFFFFF" strokeWidth={2} /><path d={`M ${x - 84 + k * 28} ${160 + Math.sin((k / 6) * Math.PI) * 30} l -6 12 l 6 12 l 6 -12 Z`} fill="#DFF6FF" stroke={INK2} strokeWidth={1.5} /></g>)}<circle cx={x} cy={88} r={14} fill={GOLD} stroke={INK2} strokeWidth={2} /></g>)}
      {/* grand sign */}
      <B x={210} y={250} w={660} h={140} f="#2B0A16" rx={70} s={5} /><rect x={224} y={262} width={632} height={116} rx={58} fill="none" stroke={GOLD} strokeWidth={4} />
      <T x={540} y={330} size={64} fill={GOLD}>RANG MAHAL</T>
      <T x={540} y={368} size={26} fill="#FFFFFF">SAREES · CHANDNI CHOWK · SINCE 1952</T>
      {/* glass showcases with mannequins in bridal sarees */}
      {[[40, "#E63946", GOLD], [860, "#C2185B", "#FFE08A"]].map(([x, c, b], i) => (
        <g key={i}>
          <B x={x as number} y={430} w={180} h={560} f="#DDF4FF" o={0.55} s={5} />
          <circle cx={(x as number) + 90} cy={500} r={30} fill="#E9C9A8" stroke={INK2} strokeWidth={3} />
          <path d={`M ${(x as number) + 50} 540 L ${(x as number) + 130} 540 L ${(x as number) + 150} 960 L ${(x as number) + 30} 960 Z`} fill={c as string} stroke={INK2} strokeWidth={3} />
          <path d={`M ${(x as number) + 50} 540 L ${(x as number) + 130} 540 L ${(x as number) + 60} 700 Z`} fill={b as string} stroke={INK2} strokeWidth={2} />
          <rect x={(x as number) + 30} y={920} width={120} height={40} fill={b as string} stroke={INK2} strokeWidth={2} />
          {[0, 1, 2, 3].map((k) => <circle key={k} cx={(x as number) + 60 + (k % 2) * 60} cy={760 + Math.floor(k / 2) * 80} r={8} fill={b as string} />)}
          <path d={`M ${(x as number) + 20} 450 L ${(x as number) + 60} 450 L ${(x as number) + 20} 560 Z`} fill="#FFFFFF" opacity={0.5} />
        </g>
      ))}
      {/* glass cupboards with sarees */}
      <B x={250} y={430} w={580} h={560} f="#4A0C22" s={5} />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <g key={`${r}${c}`}><rect x={262 + c * 142} y={442 + r * 182} width={134} height={172} fill="#6B1530" stroke={GOLD} strokeWidth={2} /><Stack x={276 + c * 142} y={604 + r * 182} w={106} n={7} seed={r * 4 + c + 2} /></g>))}
      <rect x={250} y={430} width={580} height={560} fill="#FFFFFF" opacity={0.08} />
      {/* gold mirror strip */}
      <rect y={1000} width={W} height={20} fill={GOLD} stroke={INK2} strokeWidth={2} />
      <rect y={1020} width={W} height={270} fill="#7B1E3A" />
      {Array.from({ length: 6 }).map((_, i) => <Hang key={i} x={40 + i * 175} y={1024} w={140} h={200} c={sc(i * 3 + 2)} b={GOLD} />)}
      {/* floor: white gaddi with sarees spread */}
      <rect y={1290} width={W} height={630} fill="#FFF8F0" />
      <rect y={1290} width={W} height={16} fill="#E8D9C8" />
      {[[640, 1700, "#7B2CBF"], [80, 1760, "#1FB5A6"]].map(([x, y, c], i) => <g key={i}><path d={`M ${x} ${y} Q ${(x as number) + 180} ${(y as number) - 30} ${(x as number) + 360} ${y} L ${(x as number) + 350} ${(y as number) + 90} Q ${(x as number) + 180} ${(y as number) + 110} ${(x as number) + 10} ${(y as number) + 90} Z`} fill={c as string} stroke={INK2} strokeWidth={3} /><path d={`M ${(x as number) + 10} ${(y as number) + 70} Q ${(x as number) + 180} ${(y as number) + 90} ${(x as number) + 350} ${(y as number) + 70} L ${(x as number) + 350} ${(y as number) + 90} Q ${(x as number) + 180} ${(y as number) + 110} ${(x as number) + 10} ${(y as number) + 90} Z`} fill={GOLD} /></g>)}
      {[[40, 1600], [990, 1610]].map(([x, y], i) => <B key={i} x={x} y={y} w={70} h={64} f="#C2185B" rx={30} s={3} />)}
    </>}
  />
);

/** American suburb (property dealers study). */
export const Suburb5: React.FC = () => (
  <Storybook2 id="suburb5" bg="#9ED8FF" light="#FFFFFF"
    far={<>
      <rect width={W} height={900} fill="#A8DEFF" />
      {[[200, 200], [720, 150]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={110} ry={40} fill="#FFFFFF" /><ellipse cx={x + 70} cy={y - 22} rx={70} ry={34} fill="#FFFFFF" /></g>)}
      {[60, 380, 700].map((x, i) => <g key={i}><path d={`M ${x} 640 L ${x + 160} 520 L ${x + 320} 640 Z`} fill={["#8E9AAF", "#B07A4F", "#6D8A96"][i]} /><rect x={x + 30} y={640} width={260} height={180} fill={["#F6E7C8", "#DDEFD5", "#FFE0E6"][i]} /></g>)}
      <rect y={820} width={W} height={100} fill="#7CC657" />
    </>}
    near={<>
      {/* hero house */}
      <rect y={900} width={W} height={1020} fill="#8FD694" />
      <path d="M 140 820 L 540 520 L 940 820 Z" fill="#C8553D" stroke={INK2} strokeWidth={5} />
      <B x={200} y={810} w={680} h={460} f="#F6E7C8" s={5} />
      <B x={480} y={1040} w={120} h={230} f="#3A86FF" rx={6} s={4} /><circle cx={580} cy={1160} r={8} fill={GOLD} />
      {[[250, 880], [690, 880], [250, 1060], [690, 1060]].map(([x, y], i) => <g key={i}><B x={x} y={y} w={140} h={120} f="#BFE6FF" s={4} /><line x1={x + 70} y1={y} x2={x + 70} y2={y + 120} stroke={INK2} strokeWidth={3} /><line x1={x} y1={y + 60} x2={x + 140} y2={y + 60} stroke={INK2} strokeWidth={3} /></g>)}
      <B x={720} y={560} w={70} h={150} f="#A0522D" s={4} />
      {/* path + picket fence */}
      <path d="M 490 1270 L 590 1270 L 680 1920 L 400 1920 Z" fill="#E8D9C0" stroke={INK2} strokeWidth={3} />
      {Array.from({ length: 24 }).map((_, i) => (i < 9 || i > 14) && <path key={i} d={`M ${i * 46} 1460 L ${i * 46} 1340 L ${i * 46 + 15} 1320 L ${i * 46 + 30} 1340 L ${i * 46 + 30} 1460 Z`} fill="#FFFFFF" stroke={INK2} strokeWidth={3} />)}
      <rect x={0} y={1370} width={420} height={16} fill="#FFFFFF" stroke={INK2} strokeWidth={2} /><rect x={680} y={1370} width={400} height={16} fill="#FFFFFF" stroke={INK2} strokeWidth={2} />
      {/* tree + mailbox */}
      <B x={60} y={900} w={40} h={420} f="#8E5A2B" s={3} /><circle cx={80} cy={860} r={130} fill="#3BA55C" stroke={INK2} strokeWidth={4} /><circle cx={30} cy={800} r={70} fill="#4CC36E" />
      <B x={940} y={1240} w={16} h={200} f="#8E5A2B" s={2} /><B x={900} y={1190} w={96} h={60} f="#3A86FF" rx={24} s={3} />
    </>}
  />
);

/** Concept background: blush pink with a soft grid and pastel circles. */
export const ConceptSaree5: React.FC = () => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <defs>
        <radialGradient id="c5g" cx="0.5" cy="0.4" r="0.9"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor={P5.bg} /></radialGradient>
        <pattern id="c5grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="#F6CFE0" strokeWidth="2" /></pattern>
      </defs>
      <rect width={W} height={H} fill="url(#c5g)" /><rect width={W} height={H} fill="url(#c5grid)" />
      <circle cx={120} cy={520} r={120} fill={P5.accent} opacity={0.18} /><circle cx={980} cy={900} r={150} fill={P5.primary} opacity={0.18} /><circle cx={180} cy={1500} r={110} fill={P5.highlight} opacity={0.28} /><circle cx={920} cy={1650} r={90} fill={P5.accent} opacity={0.18} />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M ${i * 70} 0 l 35 46 l 35 -46`} fill={["#FF6F91", "#FFC75F", "#7B9CFF", "#1FB5A6"][i % 4]} stroke={INK2} strokeWidth={2} opacity={0.9} />)}
    </svg>
  </AbsoluteFill>
);

export const EP005_BGS: Record<string, React.FC> = {
  "ep005-shopfront": () => <ShopFront5 />,
  "ep005-shop": () => <ShopInside5 />,
  "ep005-shop-dull": () => <ShopInside5 dull />,
  "ep005-emporium": () => <Emporium5 />,
  "ep005-suburb": () => <Suburb5 />,
  "ep005-concept": () => <ConceptSaree5 />,
};
