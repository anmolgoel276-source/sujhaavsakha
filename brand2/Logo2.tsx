// sujhaavsakha brand logo options (A, B, C). Thin plum ink, Mango Lassi colours, Baloo 2.
import React from "react";
import "@fontsource/baloo-2/800.css";
import "@fontsource/baloo-2/devanagari-800.css";

export const BRAND2 = {
  cream: "#FFF4DC", creamDeep: "#FFE2A8", teal: "#4FB3A9", tealDeep: "#2E8C83",
  coral: "#FF8A5C", yellow: "#FFD23F", clay: "#C8693F", clayDeep: "#A9542F", ink: "#3D3355",
};
const B = BRAND2;
const FONT = "'Baloo 2', sans-serif";

/** Small lightbulb (used as the dot of the "j" and inside icons). */
const Bulb: React.FC<{ x: number; y: number; s?: number; rays?: boolean }> = ({ x, y, s = 1, rays = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {rays && [-60, -30, 0, 30, 60].map((a) => (
      <line key={a} x1={Math.sin((a * Math.PI) / 180) * 62} y1={-Math.cos((a * Math.PI) / 180) * 62 - 6} x2={Math.sin((a * Math.PI) / 180) * 80} y2={-Math.cos((a * Math.PI) / 180) * 80 - 6} stroke={B.coral} strokeWidth={8} strokeLinecap="round" />
    ))}
    <path d="M -34 10 A 44 44 0 1 1 34 10 Q 24 24 22 40 L -22 40 Q -24 24 -34 10 Z" fill={B.yellow} stroke={B.ink} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-20} y={40} width={40} height={20} rx={6} fill="#C9CED4" stroke={B.ink} strokeWidth={5} />
    <path d="M -14 -6 q 7 -14 14 0 q 7 14 14 0" stroke={B.clayDeep} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M -20 -22 q 4 -12 16 -16" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

// ---------------- ICONS (1000 x 1000) ----------------

/** A — Kulhad whose steam rises into a lightbulb: chai + idea, warm and desi. */
export const IconA: React.FC<{ size?: number; circle?: boolean }> = ({ size = 500, circle = true }) => (
  <svg width={size} height={size} viewBox="0 0 1000 1000">
    {circle && <><circle cx={500} cy={500} r={480} fill={B.cream} /><circle cx={500} cy={500} r={455} fill="none" stroke={B.teal} strokeWidth={22} /></>}
    {/* steam swirl becoming the bulb's glow */}
    <path d="M 470 560 q -40 -50 0 -100 q 40 -50 0 -100" stroke={B.ink} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.35} />
    <path d="M 540 560 q 40 -50 0 -100 q -40 -50 0 -100" stroke={B.ink} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.35} />
    <Bulb x={505} y={265} s={1.55} />
    {/* kulhad */}
    <path d="M 300 580 L 700 580 L 650 860 Q 500 900 350 860 Z" fill={B.clay} stroke={B.ink} strokeWidth={10} strokeLinejoin="round" />
    <ellipse cx={500} cy={580} rx={200} ry={40} fill={B.clayDeep} stroke={B.ink} strokeWidth={10} />
    <ellipse cx={500} cy={585} rx={165} ry={26} fill="#C98B4E" />
    <path d="M 335 660 Q 500 700 665 660" stroke="#F0A878" strokeWidth={14} fill="none" opacity={0.75} />
    <path d="M 620 610 L 595 840" stroke="#000" strokeWidth={34} opacity={0.08} />
  </svg>
);

/** B — A friend's speech bubble with a bulb whose filament is a growth arrow: advice that grows business. */
export const IconB: React.FC<{ size?: number; circle?: boolean }> = ({ size = 500, circle = true }) => (
  <svg width={size} height={size} viewBox="0 0 1000 1000">
    {circle && <circle cx={500} cy={500} r={480} fill={B.teal} />}
    <path d="M 210 260 Q 210 170 300 170 L 700 170 Q 790 170 790 260 L 790 600 Q 790 690 700 690 L 430 690 L 300 820 L 320 690 L 300 690 Q 210 690 210 600 Z" fill={B.cream} stroke={B.ink} strokeWidth={12} strokeLinejoin="round" />
    <g transform="translate(500 420) scale(2.4)">
      <path d="M -34 10 A 44 44 0 1 1 34 10 Q 24 24 22 40 L -22 40 Q -24 24 -34 10 Z" fill={B.yellow} stroke={B.ink} strokeWidth={4} strokeLinejoin="round" />
      <rect x={-20} y={40} width={40} height={18} rx={6} fill="#C9CED4" stroke={B.ink} strokeWidth={3.5} />
      {/* growth arrow filament */}
      <path d="M -20 18 L -6 2 L 6 12 L 22 -12" stroke={B.coral} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 10 -14 L 24 -14 L 24 0" stroke={B.coral} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M -22 -24 q 4 -12 16 -16" stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />
    </g>
  </svg>
);

/** C — Vintage stamp badge with "S" monogram and bulb: nostalgic, trustworthy. */
export const IconC: React.FC<{ size?: number }> = ({ size = 500 }) => (
  <svg width={size} height={size} viewBox="0 0 1000 1000">
    <defs>
      <path id="arcTop" d="M 170 500 A 330 330 0 0 1 830 500" />
      <path id="arcBot" d="M 190 520 A 310 310 0 0 0 810 520" />
    </defs>
    <circle cx={500} cy={500} r={480} fill={B.coral} />
    <circle cx={500} cy={500} r={445} fill={B.cream} stroke={B.ink} strokeWidth={8} />
    <circle cx={500} cy={500} r={250} fill={B.teal} stroke={B.ink} strokeWidth={8} />
    <text fontFamily={FONT} fontWeight={800} fontSize={92} fill={B.ink} letterSpacing={10}><textPath href="#arcTop" startOffset="50%" textAnchor="middle">SUJHAAV SAKHA</textPath></text>
    <text fontFamily={FONT} fontWeight={800} fontSize={64} fill={B.clayDeep} letterSpacing={8}><textPath href="#arcBot" startOffset="50%" textAnchor="middle" dominantBaseline="hanging">BUSINESS KA DOST</textPath></text>
    {[[150, 500], [850, 500]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill={B.coral} />)}
    <text x={470} y={640} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={380} fill={B.cream} stroke={B.ink} strokeWidth={8}>S</text>
    <Bulb x={640} y={410} s={1.1} rays={false} />
  </svg>
);

// ---------------- WORDMARK ----------------
/** "sujhaav sakha" wordmark with a small glowing bulb as a spark after the name. */
export const Wordmark2: React.FC<{ width?: number; hindi?: boolean; tagline?: boolean }> = ({ width = 900, hindi = true, tagline = true }) => (
  <svg width={width} height={width * 0.4} viewBox="0 0 1200 480">
    <text x={560} y={210} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={170} letterSpacing={-1}>
      <tspan fill={B.ink}>sujhaav</tspan>
      <tspan fill={B.coral}> sakha</tspan>
    </text>
    <Bulb x={1110} y={95} s={0.62} rays />
    {hindi && <text x={560} y={320} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={86} fill={B.tealDeep}>सुझाव सखा</text>}
    {tagline && <text x={560} y={420} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill={B.clayDeep} letterSpacing={8}>BUSINESS KA DOST</text>}
  </svg>
);

// ================= CHOSEN: Option B =================
/** Horizontal lockup: Advice-Bubble icon + "sujhaavsakha" name (+ optional tagline). */
export const Lockup2: React.FC<{ width?: number; tagline?: boolean; dark?: boolean }> = ({ width = 800, tagline = false, dark = false }) => (
  <svg width={width} height={width * ((tagline ? 480 : 400) / 1760)} viewBox={`0 0 1760 ${tagline ? 480 : 400}`}>
    <g transform="translate(0 0) scale(0.4)"><IconB size={1000} /></g>
    <text x={440} y={268} fontFamily={FONT} fontWeight={800} fontSize={200} letterSpacing={-2}>
      <tspan fill={dark ? "#FFF4DC" : B.ink}>sujhaav</tspan><tspan fill={B.coral}>sakha</tspan>
    </text>
    {tagline && <text x={448} y={420} fontFamily={FONT} fontWeight={800} fontSize={72} fill={dark ? B.yellow : B.tealDeep} letterSpacing={10}>BUSINESS KA DOST</text>}
  </svg>
);
