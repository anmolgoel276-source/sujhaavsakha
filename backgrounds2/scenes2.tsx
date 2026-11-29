// Background scenes for sujhaavsakha (1080x1920).
// CHOSEN STYLE: Illustrated detail + Storybook depth (light blur on the far layer,
// warm light wash, paper grain, soft vignette). No big foreground blur blobs.
// Each scene = far layer (softly blurred) + near layer (sharp).
import React from "react";
import type { Palette2 } from "../src2/palettes2";

export const INK2 = "#5B4A5E";
const W = 1080, H = 1920;
const FONT = "'Baloo 2', DejaVu Sans, sans-serif";

type SceneProps = { p: Palette2; sign?: string };

// ---------- shared helpers ----------
const Box: React.FC<{ x: number; y: number; w: number; h: number; fill: string; rx?: number; sw?: number; op?: number }> = ({ x, y, w, h, fill, rx = 0, sw = 3, op = 1 }) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={INK2} strokeWidth={sw} opacity={op} />
);
const Txt: React.FC<{ x: number; y: number; size: number; fill: string; children: React.ReactNode; weight?: number }> = ({ x, y, size, fill, children, weight = 800 }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={weight} fill={fill} fontFamily={FONT}>{children}</text>
);

/** Wraps any scene with the storybook-depth treatment. */
export const Storybook2: React.FC<{ id: string; bg: string; light: string; far: React.ReactNode; near: React.ReactNode }> = ({ id, bg, light, far, near }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
    <defs>
      <clipPath id={`clip-${id}`}><rect width={W} height={H} /></clipPath>
      <filter id={`far-${id}`} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="3.2" /></filter>
      <filter id={`grain-${id}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.3  0 0 0 0.9 0" /></filter>
      <linearGradient id={`light-${id}`} x1="0" y1="0" x2="0.55" y2="1"><stop offset="0" stopColor={light} stopOpacity="0.42" /><stop offset="0.55" stopColor={light} stopOpacity="0" /></linearGradient>
      <radialGradient id={`vig-${id}`} cx="0.5" cy="0.45" r="0.78"><stop offset="0.62" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#3A2A20" stopOpacity="0.18" /></radialGradient>
    </defs>
    <g clipPath={`url(#clip-${id})`}>
      <rect width={W} height={H} fill={bg} />
      <g filter={`url(#far-${id})`}>{far}</g>
      {near}
      <rect width={W} height={H} fill={`url(#light-${id})`} />
      <rect width={W} height={H} filter={`url(#grain-${id})`} opacity={0.11} style={{ mixBlendMode: "multiply" }} />
      <rect width={W} height={H} fill={`url(#vig-${id})`} />
    </g>
  </svg>
);

const Buildings: React.FC<{ p: Palette2; y0?: number }> = ({ p, y0 = 0 }) => (
  <>
    {[[0, 760, 260, 640], [250, 640, 230, 760], [470, 820, 250, 580], [710, 700, 200, 700], [900, 860, 220, 540]].map(([x, y, w, h], i) => (
      <g key={i}>
        <Box x={x} y={y + y0} w={w} h={h} fill={i % 2 ? p.bgSoft : "#FFFFFF"} sw={2} op={0.9} />
        {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={x + 40 + c * (w / 2 - 20)} y={y + y0 + 50 + r * 120} width={50} height={70} rx={6} fill={p.primary} opacity={0.35} />))}
      </g>
    ))}
  </>
);
const StringLights: React.FC<{ p: Palette2; y?: number }> = ({ p, y = 600 }) => (
  <>
    <path d={`M 0 ${y} Q 540 ${y + 100} 1080 ${y}`} stroke={INK2} strokeWidth={2} fill="none" opacity={0.5} />
    {Array.from({ length: 11 }).map((_, i) => <circle key={i} cx={50 + i * 98} cy={y + Math.sin((i / 10) * Math.PI) * 95} r={9} fill={i % 2 ? p.highlight : p.accent} />)}
  </>
);
const Plant: React.FC<{ x: number; y: number; pot: string; s?: number }> = ({ x, y, pot, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 0, 1].map((k) => <ellipse key={k} cx={k * 55} cy={-150 + Math.abs(k) * 30} rx={40} ry={95} transform={`rotate(${k * 25} ${k * 55} -110)`} fill="#6CC48E" stroke={INK2} strokeWidth={3} />)}
    <path d="M -75 0 L -55 -170 L 55 -170 L 75 0 Z" fill={pot} stroke={INK2} strokeWidth={3} />
  </g>
);
const Lamp: React.FC<{ x: number; y: number; color: string }> = ({ x, y, color }) => (
  <g>
    <path d={`M ${x} 0 V ${y - 60}`} stroke={INK2} strokeWidth={3} />
    <path d={`M ${x - 70} ${y} L ${x - 35} ${y - 70} L ${x + 35} ${y - 70} L ${x + 70} ${y} Z`} fill={color} stroke={INK2} strokeWidth={3} />
    <ellipse cx={x} cy={y + 6} rx={26} ry={12} fill="#FFF3C4" />
    <path d={`M ${x - 70} ${y} L ${x - 200} ${y + 420} L ${x + 200} ${y + 420} L ${x + 70} ${y} Z`} fill="#FFF3C4" opacity={0.18} />
  </g>
);
const Cycle: React.FC<{ x: number; y: number; s?: number; frame: string }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-110, 110].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={0} r={78} fill="none" stroke={INK2} strokeWidth={10} />
        <circle cx={cx} cy={0} r={78} fill="none" stroke="#3E3A44" strokeWidth={6} />
        {[0, 30, 60, 90, 120, 150].map((a) => <line key={a} x1={cx + Math.cos((a * Math.PI) / 180) * 74} y1={Math.sin((a * Math.PI) / 180) * 74} x2={cx - Math.cos((a * Math.PI) / 180) * 74} y2={-Math.sin((a * Math.PI) / 180) * 74} stroke="#B9BEC4" strokeWidth={2} />)}
      </g>
    ))}
    <path d="M -110 0 L -30 -110 L 70 -110 L 0 0 Z M 70 -110 L 110 0 M -30 -110 L -45 -140" stroke={frame} strokeWidth={12} fill="none" strokeLinejoin="round" />
    <path d="M -70 -145 h 50" stroke={INK2} strokeWidth={12} strokeLinecap="round" />
    <path d="M 70 -110 L 60 -160 L 100 -170" stroke="#5A5560" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
const Car: React.FC<{ x: number; y: number; color: string }> = ({ x, y, color }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -300 0 L -300 -90 Q -290 -130 -230 -140 L -150 -150 L -90 -230 Q -70 -250 -30 -250 L 120 -250 Q 160 -250 180 -220 L 230 -150 L 280 -140 Q 310 -130 310 -90 L 310 0 Z" fill={color} stroke={INK2} strokeWidth={4} />
    <path d="M -130 -150 L -80 -220 L 20 -220 L 20 -150 Z M 45 -150 L 45 -220 L 120 -220 Q 145 -220 160 -200 L 195 -150 Z" fill="#CFEAF7" stroke={INK2} strokeWidth={3} />
    <path d="M -260 -70 h 40 M 250 -70 h 40" stroke="#FFF3C4" strokeWidth={14} strokeLinecap="round" />
    {[-180, 190].map((cx) => <g key={cx}><circle cx={cx} cy={0} r={62} fill="#3E3A44" stroke={INK2} strokeWidth={4} /><circle cx={cx} cy={0} r={26} fill="#C9CED4" /></g>)}
  </g>
);
const Bubbles: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <>
    {[[0, 0, 26], [40, -30, 18], [80, 10, 30], [-40, -20, 16], [120, -40, 14], [20, -70, 20]].map(([dx, dy, r], i) => (
      <g key={i}><circle cx={x + dx} cy={y + dy} r={r} fill="#FFFFFF" opacity={0.75} stroke="#9FD3F0" strokeWidth={2} /><circle cx={x + dx - r / 3} cy={y + dy - r / 3} r={r / 4} fill="#FFFFFF" /></g>
    ))}
  </>
);


/** Shop signboard that splits long names onto two lines. */
export const SignBoard2: React.FC<{ text: string; fill: string; x?: number; y?: number; w?: number }> = ({ text, fill, x = 540, y = 590, w = 560 }) => {
  const words = text.split(" ");
  let lines = [text];
  if (text.length > 16 && words.length > 1) {
    let best = 1, diff = 1e9;
    for (let k = 1; k < words.length; k++) {
      const d = Math.abs(words.slice(0, k).join(" ").length - words.slice(k).join(" ").length);
      if (d < diff) { diff = d; best = k; }
    }
    lines = [words.slice(0, best).join(" "), words.slice(best).join(" ")];
  }
  const maxLen = Math.max(...lines.map((l) => l.length));
  const size = Math.min(60, (w - 60) / (0.52 * maxLen));
  const h = lines.length === 1 ? 140 : 70 + size * 2.1;
  return (
    <g>
      <Box x={x - w / 2} y={y - h / 2} w={w} h={h} rx={20} fill={fill} />
      {lines.map((l, i) => (
        <Txt key={i} x={x} y={y + (i - (lines.length - 1) / 2) * size * 1.12 + size * 0.36} size={size} fill="#FFFDF6">{l}</Txt>
      ))}
    </g>
  );
};

// ---------- 1. CHAI STALL (food) ----------
// layer: "all" = full scene; "back" = everything behind the owner; "front" = counter only (transparent), drawn over the owner.
export const ChaiStall2: React.FC<SceneProps & { layer?: "all" | "back" | "front" }> = ({ p, sign = "Ramesh Chai", layer = "all" }) => {
  const counter = (
    <>
      <Box x={170} y={1080} w={740} h={40} rx={10} fill="#B07A4F" /><Box x={190} y={1120} w={700} h={290} fill="#C98F5E" />
      {[1, 2, 3, 4].map((i) => <path key={i} d={`M ${190 + i * 140} 1120 v 290`} stroke={INK2} strokeWidth={2} opacity={0.35} />)}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Box x={230 + i * 100} y={960} w={80} h={120} rx={14} fill="#DDEFF3" op={0.9} />
          <Box x={236 + i * 100} y={944} w={68} h={22} rx={6} fill={p.accent} sw={2} />
          {[0, 1, 2].map((k) => <circle key={k} cx={252 + i * 100 + k * 18} cy={1040 - (k % 2) * 26} r={12} fill="#E5B66E" />)}
        </g>
      ))}
      <Box x={620} y={1030} w={160} h={50} rx={8} fill="#7D7A78" />
      <path d="M 640 1030 L 650 950 L 750 950 L 760 1030 Z" fill="#D5D3CF" stroke={INK2} strokeWidth={3} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${670 + i * 30} 930 q 12 -24 0 -48`} stroke={INK2} strokeWidth={3} opacity={0.4} fill="none" />)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${805 + (i % 2) * 40} ${1080 - Math.floor(i / 2) * 46} l 6 -40 h 26 l 6 40 Z`} fill="#FFFDF6" stroke={INK2} strokeWidth={2} />)}
      {/* soft shade on the counter front so it reads as "in front" */}
      <rect x={190} y={1120} width={700} height={290} fill="#000" opacity={0.06} />
    </>
  );
  if (layer === "front") {
    return <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>{counter}</svg>;
  }
  return (
    <Storybook2 id={`chai-${layer}`} bg={p.bg} light={p.highlight}
      far={<><circle cx={860} cy={280} r={110} fill={p.highlight} opacity={0.8} /><Buildings p={p} /><StringLights p={p} /></>}
      near={<>
        <rect y={1380} width={W} height={540} fill="#EBDCC4" /><rect y={1380} width={W} height={18} fill="#D6C3A5" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={40 + i * 220} y={1760} width={140} height={14} rx={7} fill="#FFFFFF" opacity={0.7} />)}
        <Box x={150} y={720} w={26} h={700} fill="#9C6B45" /><Box x={904} y={720} w={26} h={700} fill="#9C6B45" />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${100 + i * 98} 700 h 98 v 70 q -49 56 -98 0 Z`} fill={i % 2 ? "#FFFDF6" : p.accent} stroke={INK2} strokeWidth={3} />)}
        <Box x={96} y={680} w={888} h={30} rx={8} fill={p.accent} />
        <SignBoard2 text={sign} fill={p.primary} />
        {layer === "all" && counter}
      </>}
    />
  );
};

// ---------- 2. SALON (lifestyle) ----------
export const Salon2: React.FC<SceneProps> = ({ p }) => (
  <Storybook2 id="salon" bg={p.bg} light="#FFFFFF"
    far={<>
      <defs><pattern id="wp-salon" width="80" height="80" patternUnits="userSpaceOnUse"><circle cx="40" cy="40" r="7" fill={p.bgSoft} /><circle cx="0" cy="0" r="5" fill={p.bgSoft} /><circle cx="80" cy="80" r="5" fill={p.bgSoft} /></pattern></defs>
      <rect width={W} height={1200} fill="url(#wp-salon)" />
      <Box x={0} y={1150} w={W} h={330} fill={p.bgSoft} sw={2} />
      <Box x={80} y={420} w={200} h={260} rx={10} fill="#FFFDF6" /><circle cx={180} cy={510} r={50} fill={p.accent} opacity={0.6} />
      <Txt x={180} y={630} size={34} fill={p.text}>Haircut</Txt><Txt x={180} y={665} size={30} fill={p.accent}>₹99</Txt>
      <Box x={820} y={560} w={220} h={20} rx={6} fill="#C99E7A" />
      {[0, 1, 2, 3].map((i) => <Box key={i} x={835 + i * 50} y={470 + (i % 2) * 20} w={36} h={90 - (i % 2) * 20} rx={10} fill={[p.primary, p.accent, p.highlight, "#FFFFFF"][i]} sw={2} />)}
    </>}
    near={<>
      <defs><linearGradient id="glass-salon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F2FAFF" /><stop offset="1" stopColor="#CFE4F2" /></linearGradient></defs>
      {Array.from({ length: 6 }).map((_, r) => Array.from({ length: 9 }).map((_, c) => <rect key={`${r}-${c}`} x={c * 120} y={1480 + r * 80} width={120} height={80} fill={(r + c) % 2 ? "#F5F0EC" : "#E6DCD3"} />))}
      <rect y={1474} width={W} height={10} fill="#D2C4B8" />
      <path d="M 320 1100 V 640 a 220 220 0 0 1 440 0 V 1100 Z" fill={p.highlight} stroke={INK2} strokeWidth={3} />
      <path d="M 350 1080 V 650 a 190 190 0 0 1 380 0 V 1080 Z" fill="url(#glass-salon)" stroke={INK2} strokeWidth={2} />
      <path d="M 400 760 l 140 -140 M 420 850 l 200 -200" stroke="#FFFFFF" strokeWidth={14} opacity={0.7} strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = Math.PI + (i / 6) * Math.PI; return <circle key={i} cx={540 + Math.cos(a) * 205} cy={640 + Math.sin(a) * 205} r={11} fill="#FFF7D6" stroke={INK2} strokeWidth={2} />; })}
      <Box x={260} y={1100} w={560} h={60} rx={12} fill="#FFFDF6" />
      {[0, 1, 2].map((i) => <Box key={i} x={300 + i * 60} y={1040} w={40} h={60} rx={10} fill={[p.accent, p.primary, p.highlight][i]} sw={2} />)}
      <Box x={790} y={1180} w={190} h={220} rx={40} fill={p.accent} /><Box x={770} y={1380} w={230} h={70} rx={24} fill={p.accent} />
      <Box x={870} y={1450} w={30} h={160} fill="#B9BEC4" /><ellipse cx={885} cy={1620} rx={110} ry={24} fill="#B9BEC4" stroke={INK2} strokeWidth={3} />
      <Plant x={195} y={1460} pot={p.primary} />
    </>}
  />
);

// ---------- 3. CAR WASH (services) ----------
export const CarWash2: React.FC<SceneProps> = ({ p, sign = "Bunty Car Wash" }) => (
  <Storybook2 id="carwash" bg={p.bg} light="#FFFFFF"
    far={<>
      <circle cx={180} cy={300} r={100} fill={p.highlight} opacity={0.8} />
      <Buildings p={p} y0={-60} />
      {[80, 980].map((x) => <g key={x}><Box x={x - 14} y={1000} w={28} h={300} fill="#9C6B45" sw={2} /><circle cx={x} cy={960} r={110} fill="#7CC79A" stroke={INK2} strokeWidth={2} /></g>)}
    </>}
    near={<>
      {/* shed */}
      <path d="M 60 760 L 540 560 L 1020 760 Z" fill={p.accent} stroke={INK2} strokeWidth={4} />
      <Box x={110} y={760} w={860} h={640} fill="#F4F7FA" />
      <Box x={180} y={860} w={720} h={540} rx={10} fill={p.bgSoft} op={0.9} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M 180 ${900 + i * 80} h 720`} stroke={INK2} strokeWidth={2} opacity={0.15} />)}
      <Box x={300} y={640} w={480} h={110} rx={20} fill={p.primary} />
      <Txt x={540} y={712} size={50} fill="#FFFFFF">{sign}</Txt>
      {/* wet floor */}
      <rect y={1400} width={W} height={520} fill="#DCE6EE" /><rect y={1400} width={W} height={14} fill="#C2CFDA" />
      {[[200, 1560, 160], [700, 1700, 220], [950, 1520, 110]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r / 5} fill="#B8DDF5" opacity={0.8} />)}
      <Car x={560} y={1420} color={p.accent} />
      <Bubbles x={420} y={1240} /><Bubbles x={700} y={1180} />
      {/* bucket + machine */}
      <path d="M 860 1560 L 880 1440 L 1000 1440 L 1020 1560 Z" fill={p.primary} stroke={INK2} strokeWidth={3} />
      <Bubbles x={910} y={1430} />
      <Box x={60} y={1260} w={130} h={200} rx={16} fill={p.highlight} /><circle cx={125} cy={1320} r={30} fill="#FFFFFF" stroke={INK2} strokeWidth={3} />
    </>}
  />
);

// ---------- 4. FURNITURE SHOWROOM (services) ----------
export const Furniture2: React.FC<SceneProps> = ({ p, sign = "Gupta Furniture" }) => (
  <Storybook2 id="furniture" bg={p.bg} light="#FFF3D6"
    far={<>
      <Box x={0} y={0} w={W} h={1350} fill="#FFF8EE" sw={0} />
      <Box x={620} y={360} w={380} h={560} rx={8} fill="#D6ECFA" />
      <path d="M 810 360 V 920 M 620 640 H 1000" stroke={INK2} strokeWidth={4} />
      <circle cx={900} cy={470} r={50} fill={p.highlight} opacity={0.8} />
      {[[90, 420, 180, 140, p.accent], [300, 380, 140, 190, p.primary]].map(([x, y, w, h, c], i) => (
        <g key={i}><Box x={x as number} y={y as number} w={w as number} h={h as number} rx={6} fill="#C99E7A" /><rect x={(x as number) + 16} y={(y as number) + 16} width={(w as number) - 32} height={(h as number) - 32} fill={c as string} opacity={0.6} /></g>
      ))}
    </>}
    near={<>
      {/* wooden floor */}
      <Box x={200} y={160} w={680} h={120} rx={20} fill={p.primary} />
      <Txt x={540} y={240} size={58} fill="#FFFFFF">{sign}</Txt>
      <rect y={1350} width={W} height={570} fill="#D9A877" />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M 0 ${1350 + i * 85} H 1080`} stroke={INK2} strokeWidth={2} opacity={0.25} />)}
      <ellipse cx={540} cy={1560} rx={460} ry={120} fill={p.accent} opacity={0.55} stroke={INK2} strokeWidth={3} />
      {/* sofa */}
      <Box x={150} y={1010} w={780} h={230} rx={60} fill={p.primary} />
      <Box x={110} y={1130} w={860} h={200} rx={50} fill={p.primary} />
      <Box x={200} y={1150} w={330} h={90} rx={30} fill="#FFFFFF" op={0.35} /><Box x={550} y={1150} w={330} h={90} rx={30} fill="#FFFFFF" op={0.35} />
      {[160, 900].map((x) => <Box key={x} x={x} y={1330} w={24} h={50} fill="#7A5638" />)}
      <Box x={230} y={1060} w={110} h={100} rx={30} fill={p.highlight} /><Box x={740} y={1060} w={110} h={100} rx={30} fill={p.accent} />
      {/* lamp + side table */}
      <Box x={60} y={1200} w={10} h={180} fill={INK2} /><path d="M 10 1210 L 30 1110 L 100 1110 L 120 1210 Z" fill={p.highlight} stroke={INK2} strokeWidth={3} />
      {/* price tag */}
      <g transform="rotate(-8 830 980)">
        <Box x={720} y={930} w={240} h={110} rx={14} fill="#FFFFFF" />
        <Txt x={840} y={975} size={30} fill={p.accent}>SALE</Txt><Txt x={840} y={1020} size={36} fill={p.text}>₹24,999</Txt>
      </g>
    </>}
  />
);

// ---------- 5. RESTAURANT (food) ----------
export const Restaurant2: React.FC<SceneProps> = ({ p, sign = "Imran's Kitchen" }) => (
  <Storybook2 id="restaurant" bg={p.bg} light={p.highlight}
    far={<>
      <rect width={W} height={1300} fill="#FFF1DA" />
      <rect y={950} width={W} height={350} fill={p.accent} opacity={0.35} />
      {/* menu board */}
      <Box x={120} y={380} w={420} h={480} rx={14} fill="#3E4A44" />
      <Txt x={330} y={450} size={40} fill="#FFFFFF">Aaj ka Special</Txt>
      {["Thali  ₹149", "Biryani  ₹199", "Lassi  ₹49", "Paneer  ₹179"].map((t, i) => <Txt key={i} x={330} y={530 + i * 75} size={34} fill="#F6E7B4" weight={600}>{t}</Txt>)}
      <Box x={650} y={420} w={320} h={420} rx={160} fill="#D6ECFA" />
      <path d="M 810 420 V 840" stroke={INK2} strokeWidth={4} />
    </>}
    near={<>
      <Lamp x={130} y={380} color={p.accent} /><Lamp x={950} y={380} color={p.primary} />
      <Box x={240} y={160} w={600} h={120} rx={20} fill={p.primary} />
      <Txt x={540} y={240} size={56} fill="#FFFFFF">{sign}</Txt>
      <rect y={1300} width={W} height={620} fill="#E3C49E" />
      {Array.from({ length: 6 }).map((_, r) => Array.from({ length: 9 }).map((_, c) => (r + c) % 2 ? <rect key={`${r}${c}`} x={c * 120} y={1300 + r * 105} width={120} height={105} fill="#D7B48A" /> : null))}
      {/* tables with checked cloth */}
      {[[260, 1250], [820, 1300]].map(([x, y], i) => (
        <g key={i}>
          <defs><pattern id={`chk-${i}`} width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#FFFFFF" /><rect width="20" height="20" fill={p.accent} opacity={0.7} /><rect x="20" y="20" width="20" height="20" fill={p.accent} opacity={0.7} /></pattern></defs>
          <path d={`M ${x - 180} ${y} L ${x + 180} ${y} L ${x + 200} ${y + 140} L ${x - 200} ${y + 140} Z`} fill={`url(#chk-${i})`} stroke={INK2} strokeWidth={3} />
          <Box x={x - 12} y={y + 140} w={24} h={150} fill="#7A5638" />
          <ellipse cx={x - 60} cy={y - 8} rx={56} ry={14} fill="#FFFFFF" stroke={INK2} strokeWidth={2} /><ellipse cx={x - 60} cy={y - 14} rx={36} ry={8} fill="#F2A65A" />
          <Box x={x + 50} y={y - 60} w={34} h={56} rx={6} fill="#DDF1F7" sw={2} />
        </g>
      ))}
      <Plant x={980} y={1300} pot={p.primary} s={0.9} />
    </>}
  />
);

// ---------- 6. CYCLE SHOP (retail) ----------
export const CycleShop2: React.FC<SceneProps> = ({ p, sign = "Harpal Cycle Works" }) => (
  <Storybook2 id="cycle" bg={p.bg} light="#FFFFFF"
    far={<>
      <circle cx={880} cy={260} r={100} fill={p.highlight} opacity={0.8} />
      <Buildings p={p} y0={-80} />
    </>}
    near={<>
      <Box x={70} y={560} w={940} h={860} fill="#FFFDF6" />
      <Box x={110} y={720} w={860} h={700} fill={p.bgSoft} op={0.85} />
      {/* rolled-up shutter */}
      <Box x={90} y={660} w={900} h={70} fill="#B9BEC4" />
      {[0, 1, 2].map((i) => <path key={i} d={`M 90 ${680 + i * 20} h 900`} stroke={INK2} strokeWidth={2} opacity={0.4} />)}
      <Box x={170} y={560} w={740} h={100} rx={16} fill={p.primary} />
      <Txt x={540} y={628} size={48} fill="#FFFFFF">{sign}</Txt>
      {/* cycles on wall + tyres + tool board */}
      <Cycle x={360} y={900} s={0.75} frame={p.accent} />
      <Cycle x={760} y={900} s={0.75} frame="#2E86DE" />
      {[0, 1, 2].map((i) => <circle key={i} cx={200} cy={1330 - i * 50} r={60} fill="none" stroke="#3E3A44" strokeWidth={22} />)}
      <Box x={760} y={1080} w={190} h={150} rx={8} fill="#C99E7A" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${790 + i * 55} 1100 v 90`} stroke="#8E959C" strokeWidth={10} strokeLinecap="round" />)}
      {/* footpath + cycle in front */}
      <rect y={1420} width={W} height={500} fill="#E3D6C4" /><rect y={1420} width={W} height={16} fill="#CDBDA7" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${i * 200} 1436 V 1920`} stroke={INK2} strokeWidth={2} opacity={0.15} />)}
      <Cycle x={760} y={1600} s={1.05} frame={p.primary} />
    </>}
  />
);

// ---------- 7. BOOK STORE (retail) ----------
export const BookStore2: React.FC<SceneProps> = ({ p, sign = "Meera Book House" }) => {
  const spines = [p.accent, p.primary, p.highlight, "#7B9CFF", "#FF6F91", "#FFFFFF", "#8E6FD1"];
  return (
    <Storybook2 id="books" bg={p.bg} light="#FFF3D6"
      far={<>
        <rect width={W} height={1360} fill="#FFF8EC" />
        {[60, 560].map((x0) => (
          <g key={x0}>
            <Box x={x0} y={380} w={460} h={980} fill="#B98458" />
            {[0, 1, 2, 3, 4].map((r) => (
              <g key={r}>
                <rect x={x0 + 20} y={420 + r * 190} width={420} height={160} fill="#8E6240" />
                {Array.from({ length: 12 }).map((_, k) => (
                  <rect key={k} x={x0 + 26 + k * 34} y={420 + r * 190 + ((k * 7 + r * 3) % 4) * 8} width={28} height={160 - ((k * 7 + r * 3) % 4) * 8} fill={spines[(k + r * 3) % spines.length]} stroke={INK2} strokeWidth={1.5} />
                ))}
              </g>
            ))}
          </g>
        ))}
      </>}
      near={<>
        <Lamp x={150} y={330} color={p.accent} />
        <Box x={240} y={170} w={600} h={120} rx={20} fill={p.primary} />
        <Txt x={540} y={250} size={54} fill="#FFFFFF">{sign}</Txt>
        <rect y={1360} width={W} height={560} fill="#D9B48C" />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M 0 ${1360 + i * 95} H 1080`} stroke={INK2} strokeWidth={2} opacity={0.2} />)}
        {/* ladder */}
        <path d="M 900 600 L 980 1420 M 1000 600 L 1060 1420" stroke="#8E6240" strokeWidth={14} />
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${905 + i * 9.5} ${700 + i * 95} h 100`} stroke="#8E6240" strokeWidth={10} />)}
        {/* counter with book stacks */}
        <Box x={80} y={1180} w={520} h={240} rx={10} fill="#C98F5E" />
        {[0, 1, 2, 3].map((i) => <Box key={i} x={130 + (i % 2) * 6} y={1150 - i * 26} w={150} h={26} rx={4} fill={spines[i]} sw={2} />)}
        {[0, 1, 2].map((i) => <Box key={i} x={380} y={1150 - i * 26} w={140} h={26} rx={4} fill={spines[i + 3]} sw={2} />)}
        <Plant x={760} y={1420} pot={p.accent} s={0.8} />
      </>}
    />
  );
};

export const SCENES2 = {
  "chai-stall": { Scene: ChaiStall2, category: "food" as const, name: "Chai stall" },
  salon: { Scene: Salon2, category: "lifestyle" as const, name: "Salon" },
  "car-wash": { Scene: CarWash2, category: "services" as const, name: "Car wash" },
  furniture: { Scene: Furniture2, category: "services" as const, name: "Furniture showroom" },
  restaurant: { Scene: Restaurant2, category: "food" as const, name: "Restaurant" },
  "cycle-shop": { Scene: CycleShop2, category: "retail" as const, name: "Cycle shop" },
  "book-store": { Scene: BookStore2, category: "retail" as const, name: "Book store" },
};
