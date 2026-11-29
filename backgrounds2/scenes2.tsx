// Background scenes for sujhaavsakha (1080x1920). Each takes a palette + a background style.
// Styles: "minimal" (A), "illustrated" (B), "layered" (C = illustrated + depth blur, light, grain).
import React from "react";
import type { Palette2 } from "../src2/palettes2";

export type BgStyle2 = "minimal" | "illustrated" | "layered";
const INK = "#5B4A5E";
const W = 1080, H = 1920;

const Grain2: React.FC<{ id: string }> = ({ id }) => (
  <>
    <filter id={`g-${id}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.3  0 0 0 0.9 0" /></filter>
    <rect width={W} height={H} filter={`url(#g-${id})`} opacity={0.12} style={{ mixBlendMode: "multiply" }} />
  </>
);
const Vignette2: React.FC<{ id: string }> = ({ id }) => (
  <>
    <radialGradient id={`v-${id}`} cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#3A2A20" stopOpacity="0.22" /></radialGradient>
    <rect width={W} height={H} fill={`url(#v-${id})`} />
  </>
);
const Light2: React.FC<{ id: string; color: string }> = ({ id, color }) => (
  <>
    <linearGradient id={`l-${id}`} x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor={color} stopOpacity="0.45" /><stop offset="0.5" stopColor={color} stopOpacity="0" /></linearGradient>
    <rect width={W} height={H} fill={`url(#l-${id})`} />
  </>
);

// ---------------- CHAI STALL ----------------
export const ChaiStall2: React.FC<{ p: Palette2; bg: BgStyle2 }> = ({ p, bg }) => {
  const id = `chai-${bg}`;
  if (bg === "minimal") {
    return (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <rect width={W} height={H} fill={p.bg} />
        <circle cx={860} cy={300} r={110} fill={p.highlight} opacity={0.7} />
        <circle cx={160} cy={520} r={40} fill={p.accent} opacity={0.35} />
        <rect y={1380} width={W} height={540} fill={p.bgSoft} />
        {/* simple awning + counter silhouette */}
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${240 + i * 100} 760 h 100 v 60 q -50 50 -100 0 Z`} fill={i % 2 ? "#FFFFFF" : p.accent} stroke={INK} strokeWidth={3} />)}
        <rect x={260} y={1120} width={560} height={260} rx={24} fill={p.primary} opacity={0.55} stroke={INK} strokeWidth={3} />
        <rect x={380} y={640} width={320} height={100} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
        <text x={540} y={706} textAnchor="middle" fontSize={50} fontWeight={800} fill={p.text} fontFamily="DejaVu Sans, sans-serif">CHAI</text>
      </svg>
    );
  }
  const layered = bg === "layered";
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs><filter id={`b-${id}`}><feGaussianBlur stdDeviation="7" /></filter><filter id={`bb-${id}`}><feGaussianBlur stdDeviation="14" /></filter></defs>
      <rect width={W} height={H} fill={p.bg} />
      <circle cx={860} cy={280} r={110} fill={p.highlight} opacity={0.75} />
      {/* far street buildings */}
      <g filter={layered ? `url(#b-${id})` : undefined} opacity={0.9}>
        {[[0, 760, 260, 620], [250, 640, 230, 740], [470, 820, 250, 560], [710, 700, 200, 680], [900, 860, 220, 520]].map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} fill={i % 2 ? p.bgSoft : "#FFFFFF"} stroke={INK} strokeWidth={2} opacity={0.85} />
            {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={x + 40 + c * (w / 2 - 20)} y={y + 50 + r * 120} width={50} height={70} rx={6} fill={p.primary} opacity={0.35} />))}
          </g>
        ))}
        {/* hanging string lights */}
        <path d="M 0 600 Q 540 700 1080 600" stroke={INK} strokeWidth={2} fill="none" opacity={0.5} />
        {Array.from({ length: 11 }).map((_, i) => <circle key={i} cx={50 + i * 98} cy={600 + Math.sin((i / 10) * Math.PI) * 95} r={9} fill={p.highlight} />)}
      </g>
      {/* road / footpath */}
      <rect y={1380} width={W} height={540} fill="#E9DAC2" />
      <rect y={1380} width={W} height={18} fill="#D6C3A5" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={40 + i * 220} y={1700} width={140} height={14} rx={7} fill="#FFFFFF" opacity={0.7} />)}
      {/* stall poles */}
      <rect x={150} y={720} width={26} height={700} fill="#9C6B45" stroke={INK} strokeWidth={3} />
      <rect x={904} y={720} width={26} height={700} fill="#9C6B45" stroke={INK} strokeWidth={3} />
      {/* awning */}
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${100 + i * 98} 700 h 98 v 70 q -49 56 -98 0 Z`} fill={i % 2 ? "#FFFDF6" : p.accent} stroke={INK} strokeWidth={3} />)}
      <rect x={96} y={680} width={888} height={30} rx={8} fill={p.accent} stroke={INK} strokeWidth={3} />
      {/* signboard */}
      <rect x={290} y={520} width={500} height={140} rx={20} fill={p.primary} stroke={INK} strokeWidth={3} />
      <text x={540} y={605} textAnchor="middle" fontSize={56} fontWeight={800} fill="#FFFDF6" fontFamily="DejaVu Sans, sans-serif">Ramesh Chai</text>
      {/* counter */}
      <rect x={170} y={1080} width={740} height={40} rx={10} fill="#B07A4F" stroke={INK} strokeWidth={3} />
      <rect x={190} y={1120} width={700} height={290} fill="#C98F5E" stroke={INK} strokeWidth={3} />
      {[1, 2, 3, 4].map((i) => <path key={i} d={`M ${190 + i * 140} 1120 v 290`} stroke={INK} strokeWidth={2} opacity={0.35} />)}
      {/* jars, stove, cups */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={230 + i * 100} y={960} width={80} height={120} rx={14} fill="#DDEFF3" opacity={0.85} stroke={INK} strokeWidth={3} />
          <rect x={236 + i * 100} y={944} width={68} height={22} rx={6} fill={p.accent} stroke={INK} strokeWidth={2} />
          {[0, 1, 2].map((k) => <circle key={k} cx={252 + i * 100 + k * 18} cy={1040 - (k % 2) * 26} r={12} fill="#E5B66E" />)}
        </g>
      ))}
      <rect x={620} y={1030} width={160} height={50} rx={8} fill="#7D7A78" stroke={INK} strokeWidth={3} />
      <path d="M 640 1030 L 650 950 L 750 950 L 760 1030 Z" fill="#D5D3CF" stroke={INK} strokeWidth={3} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${670 + i * 30} 930 q 12 -24 0 -48`} stroke={INK} strokeWidth={3} opacity={0.4} fill="none" />)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${805 + (i % 2) * 40} ${1080 - Math.floor(i / 2) * 46} l 6 -40 h 26 l 6 40 Z`} fill="#FFFDF6" stroke={INK} strokeWidth={2} />)}
      {/* bench */}
      <rect x={40} y={1500} width={300} height={34} rx={10} fill="#B07A4F" stroke={INK} strokeWidth={3} />
      <rect x={60} y={1534} width={20} height={90} fill="#9C6B45" stroke={INK} strokeWidth={3} />
      <rect x={300} y={1534} width={20} height={90} fill="#9C6B45" stroke={INK} strokeWidth={3} />
      {layered && (
        <>
          {/* foreground blurred leaves for depth */}
          <g filter={`url(#bb-${id})`} opacity={0.85}>
            <ellipse cx={-20} cy={1820} rx={200} ry={110} fill={p.primary} />
            <ellipse cx={1090} cy={1760} rx={180} ry={120} fill={p.primary} />
            <ellipse cx={1060} cy={180} rx={160} ry={90} fill={p.primary} opacity={0.7} />
          </g>
          <Light2 id={id} color={p.highlight} />
          <Grain2 id={id} />
          <Vignette2 id={id} />
        </>
      )}
    </svg>
  );
};

// ---------------- SALON ----------------
export const Salon2: React.FC<{ p: Palette2; bg: BgStyle2 }> = ({ p, bg }) => {
  const id = `salon-${bg}`;
  if (bg === "minimal") {
    return (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <rect width={W} height={H} fill={p.bg} />
        <rect y={1450} width={W} height={470} fill={p.bgSoft} />
        <path d="M 340 1100 V 640 a 200 200 0 0 1 400 0 V 1100 Z" fill="#FFFFFF" stroke={INK} strokeWidth={3} />
        <path d="M 400 720 l 120 -120 M 420 800 l 180 -180" stroke={p.primary} strokeWidth={10} opacity={0.4} strokeLinecap="round" />
        <rect x={100} y={1250} width={110} height={200} rx={20} fill={p.accent} stroke={INK} strokeWidth={3} />
        <ellipse cx={155} cy={1210} rx={90} ry={80} fill={p.primary} opacity={0.7} stroke={INK} strokeWidth={3} />
        <circle cx={880} cy={400} r={70} fill={p.highlight} opacity={0.6} />
      </svg>
    );
  }
  const layered = bg === "layered";
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <filter id={`b-${id}`}><feGaussianBlur stdDeviation="6" /></filter><filter id={`bb-${id}`}><feGaussianBlur stdDeviation="14" /></filter>
        <pattern id={`wp-${id}`} width="80" height="80" patternUnits="userSpaceOnUse"><circle cx="40" cy="40" r="7" fill={p.bgSoft} /><circle cx="0" cy="0" r="5" fill={p.bgSoft} /><circle cx="80" cy="80" r="5" fill={p.bgSoft} /></pattern>
        <linearGradient id={`gl-${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F2FAFF" /><stop offset="1" stopColor="#CFE4F2" /></linearGradient>
      </defs>
      <g filter={layered ? `url(#b-${id})` : undefined}>
        <rect width={W} height={H} fill={p.bg} />
        <rect width={W} height={1200} fill={`url(#wp-${id})`} />
        <rect y={1150} width={W} height={330} fill={p.bgSoft} stroke={INK} strokeWidth={2} />
        {/* poster */}
        <rect x={80} y={420} width={200} height={260} rx={10} fill="#FFFDF6" stroke={INK} strokeWidth={3} />
        <circle cx={180} cy={510} r={50} fill={p.accent} opacity={0.6} />
        <text x={180} y={630} textAnchor="middle" fontSize={34} fontWeight={800} fill={p.text} fontFamily="DejaVu Sans, sans-serif">Haircut</text>
        <text x={180} y={665} textAnchor="middle" fontSize={30} fontWeight={800} fill={p.accent} fontFamily="DejaVu Sans, sans-serif">₹99</text>
        {/* shelf with bottles */}
        <rect x={820} y={560} width={220} height={20} rx={6} fill="#C99E7A" stroke={INK} strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={835 + i * 50} y={470 + (i % 2) * 20} width={36} height={90 - (i % 2) * 20} rx={10} fill={[p.primary, p.accent, p.highlight, "#FFFFFF"][i]} stroke={INK} strokeWidth={2} />)}
      </g>
      {/* floor tiles */}
      {Array.from({ length: 6 }).map((_, r) => Array.from({ length: 9 }).map((_, c) => (
        <rect key={`${r}-${c}`} x={c * 120} y={1480 + r * 80} width={120} height={80} fill={(r + c) % 2 ? "#F5F0EC" : "#E6DCD3"} />
      )))}
      <rect y={1474} width={W} height={10} fill="#D2C4B8" />
      {/* mirror with bulbs */}
      <path d="M 320 1100 V 640 a 220 220 0 0 1 440 0 V 1100 Z" fill={p.highlight} stroke={INK} strokeWidth={3} />
      <path d="M 350 1080 V 650 a 190 190 0 0 1 380 0 V 1080 Z" fill={`url(#gl-${id})`} stroke={INK} strokeWidth={2} />
      <path d="M 400 760 l 140 -140 M 420 850 l 200 -200" stroke="#FFFFFF" strokeWidth={14} opacity={0.7} strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = Math.PI + (i / 6) * Math.PI; return <circle key={i} cx={540 + Math.cos(a) * 205} cy={640 + Math.sin(a) * 205} r={11} fill="#FFF7D6" stroke={INK} strokeWidth={2} />; })}
      {/* counter */}
      <rect x={260} y={1100} width={560} height={60} rx={12} fill="#FFFDF6" stroke={INK} strokeWidth={3} />
      {[0, 1, 2].map((i) => <rect key={i} x={300 + i * 60} y={1040} width={40} height={60} rx={10} fill={[p.accent, p.primary, p.highlight][i]} stroke={INK} strokeWidth={2} />)}
      <rect x={640} y={1080} width={120} height={16} rx={4} fill={p.text} opacity={0.6} />
      {/* chair */}
      <rect x={790} y={1180} width={190} height={220} rx={40} fill={p.accent} stroke={INK} strokeWidth={3} />
      <rect x={770} y={1380} width={230} height={70} rx={24} fill={p.accent} stroke={INK} strokeWidth={3} />
      <rect x={870} y={1450} width={30} height={160} fill="#B9BEC4" stroke={INK} strokeWidth={3} />
      <ellipse cx={885} cy={1620} rx={110} ry={24} fill="#B9BEC4" stroke={INK} strokeWidth={3} />
      {/* plant */}
      <path d="M 120 1460 L 140 1290 L 250 1290 L 270 1460 Z" fill={p.primary} stroke={INK} strokeWidth={3} />
      {[-1, 0, 1].map((s) => <ellipse key={s} cx={195 + s * 55} cy={1210 - Math.abs(s) * -30} rx={40} ry={95} transform={`rotate(${s * 25} ${195 + s * 55} 1250)`} fill="#7FC29B" stroke={INK} strokeWidth={3} />)}
      {layered && (
        <>
          <g filter={`url(#bb-${id})`} opacity={0.8}>
            <ellipse cx={-30} cy={1800} rx={200} ry={120} fill={p.primary} />
            <ellipse cx={1100} cy={250} rx={170} ry={110} fill={p.accent} opacity={0.6} />
          </g>
          <Light2 id={id} color="#FFFFFF" />
          <Grain2 id={id} />
          <Vignette2 id={id} />
        </>
      )}
    </svg>
  );
};
