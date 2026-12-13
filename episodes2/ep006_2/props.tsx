// Episode 6 props (Raju's barber shop · khaali intezaar). Holi Pastel palette, thin plum ink.
import React from "react";
import { paletteFor2 } from "../../src2/palettes2";

export const P6 = paletteFor2("lifestyle");
export const INK = "#5B4A5E";
export const FONT = "'Baloo 2', DejaVu Sans, sans-serif";
export const GOLD = "#F2B705";
export const RED = "#D7263D";
export const GREEN = "#2E9E6E";
export const TEAL = "#1FB5A6";
export const WOOD = "#A0632F";

/** Wall clock. `min` = minute hand position (0–59), `hour` = hour hand (0–11.99). */
export const Clock6: React.FC<{ size?: number; min?: number; hour?: number; face?: string; rim?: string }> = ({ size = 160, min = 0, hour = 10, face = "#FFFFFF", rim = RED }) => {
  const r = 50;
  const hand = (deg: number, len: number, w: number) => { const a = ((deg - 90) * Math.PI) / 180; return <line x1={60} y1={60} x2={60 + Math.cos(a) * len} y2={60 + Math.sin(a) * len} stroke={INK} strokeWidth={w} strokeLinecap="round" />; };
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      <circle cx={60} cy={60} r={r + 6} fill={rim} stroke={INK} strokeWidth={3} />
      <circle cx={60} cy={60} r={r} fill={face} stroke={INK} strokeWidth={2} />
      {Array.from({ length: 12 }).map((_, i) => { const a = (i * 30 * Math.PI) / 180; return <line key={i} x1={60 + Math.sin(a) * 42} y1={60 - Math.cos(a) * 42} x2={60 + Math.sin(a) * (i % 3 ? 46 : 48)} y2={60 - Math.cos(a) * (i % 3 ? 46 : 48)} stroke={INK} strokeWidth={i % 3 ? 2 : 4} />; })}
      {hand(hour * 30 + min * 0.5, 26, 5)}
      {hand(min * 6, 38, 3)}
      <circle cx={60} cy={60} r={4} fill={INK} />
    </svg>
  );
};

/** Wooden waiting bench — drawn IN FRONT of people placed with `waist`, so they look seated. */
export const Bench6: React.FC<{ x: number; y: number; w: number; color?: string }> = ({ x, y, w, color = WOOD }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w }}>
    <div style={{ height: 34, background: "#C98546", border: `4px solid ${INK}`, borderRadius: 10 }} />
    <div style={{ position: "relative", height: 200, margin: "0 18px", background: color, borderLeft: `4px solid ${INK}`, borderRight: `4px solid ${INK}`, borderBottom: `4px solid ${INK}`, backgroundImage: "repeating-linear-gradient(0deg, transparent 0 46px, rgba(0,0,0,0.12) 46px 50px)" }} />
    <div style={{ display: "flex", justifyContent: "space-between", margin: "0 40px" }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 26, height: 60, background: "#7A4520", border: `4px solid ${INK}`, borderTop: "none" }} />)}</div>
  </div>
);

/** Red barber chair — drawn IN FRONT of the seated customer. */
export const BarberChair6: React.FC<{ x: number; y: number; w?: number; color?: string }> = ({ x, y, w = 360, color = RED }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w }}>
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      {[0, 1].map((i) => <div key={i} style={{ width: 54, height: 40, background: "#C0C7D0", border: `4px solid ${INK}`, borderRadius: 14 }} />)}
    </div>
    <div style={{ height: 150, margin: "-6px 0 0", background: color, border: `4px solid ${INK}`, borderRadius: "18px 18px 30px 30px", backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.25), transparent 40%)" }} />
    <div style={{ width: 40, height: 90, margin: "0 auto", background: "#C0C7D0", border: `4px solid ${INK}`, borderTop: "none" }} />
    <div style={{ width: w * 0.6, height: 26, margin: "0 auto", background: "#8D99AE", border: `4px solid ${INK}`, borderRadius: 999 }} />
  </div>
);

/** Steel cutting-chai glass with steam. */
export const Chai6: React.FC<{ size?: number; steam?: boolean }> = ({ size = 90, steam = true }) => (
  <svg width={size} height={size * 1.5} viewBox="0 0 60 90">
    {steam && [16, 30, 44].map((x, i) => <path key={i} d={`M ${x} 30 q -8 -8 0 -15 q 8 -7 0 -14`} stroke="#FFFFFF" strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.95} />)}
    <path d="M 8 34 L 52 34 L 46 86 L 14 86 Z" fill="#E8F4FF" stroke={INK} strokeWidth={2.5} opacity={0.9} />
    <path d="M 10 46 L 50 46 L 46 84 L 14 84 Z" fill="#C8834A" />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={16 + i * 9} y1={36} x2={17 + i * 8} y2={84} stroke="#FFFFFF" strokeWidth={1.5} opacity={0.5} />)}
  </svg>
);

/** Old transistor radio with music notes. */
export const Radio6: React.FC<{ size?: number; notes?: boolean }> = ({ size = 220, notes = true }) => (
  <svg width={size} height={size * 0.9} viewBox="0 0 220 200">
    <line x1={160} y1={70} x2={200} y2={6} stroke={INK} strokeWidth={4} /><circle cx={200} cy={6} r={5} fill={INK} />
    <rect x={10} y={66} width={200} height={124} rx={22} fill="#E63946" stroke={INK} strokeWidth={4} />
    <rect x={24} y={80} width={100} height={96} rx={14} fill="#FFE8C2" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 5 }).map((_, c) => <circle key={`${r}${c}`} cx={40 + c * 17} cy={96 + r * 16} r={4} fill={INK} opacity={0.6} />))}
    <rect x={136} y={82} width={60} height={28} rx={6} fill="#FFF4D6" stroke={INK} strokeWidth={3} /><line x1={150} y1={86} x2={150} y2={106} stroke={RED} strokeWidth={3} />
    <circle cx={150} cy={146} r={16} fill={GOLD} stroke={INK} strokeWidth={3} /><circle cx={186} cy={146} r={12} fill={GOLD} stroke={INK} strokeWidth={3} />
    {notes && <g fill="#7B2CBF" stroke={INK} strokeWidth={1.5}><text x={10} y={50} fontSize={44}>♪</text><text x={70} y={34} fontSize={52} fill="#FF6F91">♫</text><text x={124} y={54} fontSize={40} fill={TEAL}>♪</text></g>}
  </svg>
);

/** Folded Hindi newspaper. */
export const Akhbaar6: React.FC<{ width?: number; rot?: number }> = ({ width = 260, rot = -4 }) => (
  <div style={{ width, transform: `rotate(${rot}deg)`, background: "#FBF7EC", border: `4px solid ${INK}`, borderRadius: 6, padding: "8px 12px", fontFamily: FONT, boxShadow: "0 6px 14px rgba(0,0,0,0.18)" }}>
    <div style={{ fontWeight: 800, fontSize: width * 0.12, color: INK, borderBottom: `3px solid ${INK}`, textAlign: "center" }}>दैनिक समाचार</div>
    <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
      <div style={{ flex: 1 }}>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ height: 6, background: "#B8AFA0", margin: "6px 0", borderRadius: 3 }} />)}</div>
      <div style={{ width: width * 0.35, height: width * 0.28, background: "#7FC8F8", border: `2px solid ${INK}` }} />
    </div>
  </div>
);

/** Old film magazine cover (generic star silhouette, no real person). */
export const FilmiMag6: React.FC<{ width?: number; rot?: number; color?: string; title?: string }> = ({ width = 200, rot = 6, color = "#FF6F91", title = "FILMI DUNIYA" }) => (
  <div style={{ width, height: width * 1.3, transform: `rotate(${rot}deg)`, background: color, border: `4px solid ${INK}`, borderRadius: 8, position: "relative", overflow: "hidden", fontFamily: FONT, boxShadow: "0 6px 14px rgba(0,0,0,0.18)" }}>
    <div style={{ background: "#FFFFFF", color: RED, fontWeight: 800, fontSize: width * 0.12, textAlign: "center", borderBottom: `3px solid ${INK}` }}>{title}</div>
    <svg width={width} height={width} viewBox="0 0 100 100" style={{ position: "absolute", bottom: 0, left: 0 }}>
      <circle cx={50} cy={40} r={20} fill="#F2CDA8" stroke={INK} strokeWidth={2} /><path d="M 30 36 Q 32 14 52 16 Q 72 16 70 38 Q 62 24 46 26 Q 36 28 30 36 Z" fill="#2A2220" />
      <path d="M 14 100 Q 18 64 50 62 Q 82 64 86 100 Z" fill="#FFC300" stroke={INK} strokeWidth={2} />
      <text x={78} y={24} fontSize={16}>⭐</text>
    </svg>
  </div>
);

/** Bank token slip. */
export const Token6: React.FC<{ n: number; width?: number; rot?: number }> = ({ n, width = 200, rot = -6 }) => (
  <div style={{ width, transform: `rotate(${rot}deg)`, background: "#FFF6C9", border: `4px solid ${INK}`, borderRadius: 10, padding: "6px 10px 2px", fontFamily: FONT, textAlign: "center", boxShadow: "0 6px 14px rgba(0,0,0,0.18)" }}>
    <div style={{ fontSize: width * 0.11, fontWeight: 800, color: "#8A7E70" }}>TOKEN</div>
    <div style={{ fontSize: width * 0.36, fontWeight: 800, color: P6.text, lineHeight: 1 }}>{n}</div>
  </div>
);

/** Customer-count strip: n little heads, the first `gone` of them crossed out and walking away. */
export const GoneHeads6: React.FC<{ n?: number; gone?: number; size?: number }> = ({ n = 10, gone = 10, size = 70 }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", maxWidth: size * 5 + 60 }}>
    {Array.from({ length: n }).map((_, i) => (
      <div key={i} style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 40 40"><circle cx={20} cy={14} r={9} fill={["#E6B78E", "#BC8156", "#F2CDA8", "#93603E", "#D49C6E"][i % 5]} stroke={INK} strokeWidth={2} /><path d="M 6 40 Q 8 25 20 25 Q 32 25 34 40 Z" fill={["#7B9CFF", "#FF6F91", "#1FB5A6", "#FFC75F", "#7B2CBF"][i % 5]} stroke={INK} strokeWidth={2} /></svg>
        {i < gone && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.8, color: RED, fontWeight: 800, fontFamily: FONT }}>✕</div>}
      </div>
    ))}
  </div>
);

/** Income bar chart: before vs after (+40%, example figures). */
export const Kamaai6: React.FC<{ width?: number; after?: number }> = ({ width = 420, after = 1 }) => (
  <div style={{ width, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 26, padding: "16px 22px 10px", fontFamily: FONT, boxShadow: "0 10px 24px rgba(0,0,0,0.15)" }}>
    <div style={{ fontSize: 34, fontWeight: 800, color: P6.text, textAlign: "center" }}>Sunday ki kamaai 💰</div>
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 50, height: 240, marginTop: 8 }}>
      <div style={{ textAlign: "center" }}><div style={{ width: 90, height: 140, background: "#C9C3D6", border: `4px solid ${INK}`, borderRadius: "10px 10px 0 0" }} /><div style={{ fontSize: 26, fontWeight: 800, color: "#8A7E70" }}>Pehle</div></div>
      <div style={{ textAlign: "center" }}><div style={{ position: "relative", width: 90, height: 140 + 56 * after, background: GREEN, border: `4px solid ${INK}`, borderRadius: "10px 10px 0 0" }}><div style={{ position: "absolute", top: -50, left: -20, right: -20, textAlign: "center", fontSize: 38, fontWeight: 800, color: GREEN }}>+40%</div></div><div style={{ fontSize: 26, fontWeight: 800, color: P6.text }}>Ab</div></div>
    </div>
  </div>
);

/** Barber pole (red/white/blue spiral). */
export const BarberPole6: React.FC<{ height?: number }> = ({ height = 260 }) => (
  <div style={{ width: 60, height: height + 60 }}>
    <div style={{ height: 30, background: "#C0C7D0", border: `4px solid ${INK}`, borderRadius: "16px 16px 4px 4px" }} />
    <div style={{ height, border: `4px solid ${INK}`, borderTop: "none", borderBottom: "none", backgroundImage: `repeating-linear-gradient(135deg, ${RED} 0 18px, #FFFFFF 18px 36px, #3A86FF 36px 54px, #FFFFFF 54px 72px)` }} />
    <div style={{ height: 30, background: "#C0C7D0", border: `4px solid ${INK}`, borderRadius: "4px 4px 16px 16px" }} />
  </div>
);
