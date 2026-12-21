// Episode 7 props (Tanya's Tin · Scarcity Effect · Christmas). Mango Lassi palette + Christmas red/green/gold.
import React from "react";
import { paletteFor2 } from "../../src2/palettes2";

export const P7 = paletteFor2("food");
export const INK = "#5B4A5E";
export const FONT = "'Baloo 2', DejaVu Sans, sans-serif";
export const XRED = "#D62839";
export const XGREEN = "#2D6A4F";
export const GOLD = "#F2B705";
export const GREEN = "#2E9E6E";
export const COOKIE = "#D9A15B";

/** One round cookie with choco chips. */
const Cookie: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={COOKIE} stroke={INK} strokeWidth={2} />
    {[[-0.4, -0.3], [0.35, -0.2], [0, 0.35], [-0.3, 0.3], [0.4, 0.35]].map(([dx, dy], i) => <circle key={i} cx={cx + dx * r} cy={cy + dy * r} r={r * 0.13} fill="#5A3A22" />)}
  </g>
);

/** Glass cookie jar with red ribbon and an optional number tag ("17 of 50"). `count` = cookies inside. */
export const Jar7: React.FC<{ width?: number; count?: number; tag?: string; lid?: string; empty?: boolean }> = ({ width = 220, count = 9, tag, lid = XRED, empty }) => {
  const rows = empty ? [] : Array.from({ length: count });
  return (
    <svg width={width} height={width * 1.3} viewBox="0 0 200 260">
      <rect x={40} y={18} width={120} height={30} rx={8} fill={lid} stroke={INK} strokeWidth={3} />
      <rect x={30} y={44} width={140} height={200} rx={30} fill="#EAF7FB" stroke={INK} strokeWidth={3} opacity={0.95} />
      {rows.map((_, i) => <Cookie key={i} cx={62 + (i % 3) * 38} cy={220 - Math.floor(i / 3) * 34} r={18} />)}
      <rect x={30} y={96} width={140} height={20} fill={XRED} stroke={INK} strokeWidth={2} />
      <path d="M 100 106 l -22 -14 v 28 Z M 100 106 l 22 -14 v 28 Z" fill={XRED} stroke={INK} strokeWidth={2} />
      <circle cx={100} cy={106} r={6} fill={GOLD} stroke={INK} strokeWidth={2} />
      <path d="M 46 60 q -6 60 0 160" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.7} />
      {tag && <g><rect x={48} y={132} width={104} height={44} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={2.5} /><text x={100} y={162} textAnchor="middle" fontSize={22} fontWeight={800} fill={XRED} fontFamily={FONT}>{tag}</text></g>}
    </svg>
  );
};

/** Row of many jars (stock on a table). */
export const JarRow7: React.FC<{ n: number; width?: number; tag?: (i: number) => string | undefined }> = ({ n, width = 110, tag }) => (
  <div style={{ display: "flex", gap: 6 }}>{Array.from({ length: n }).map((_, i) => <Jar7 key={i} width={width} count={6} tag={tag?.(i)} lid={[XRED, XGREEN, GOLD][i % 3]} />)}</div>
);

/** Plum cake (dark loaf with cherries and nuts) on a paper base. */
export const PlumCake7: React.FC<{ width?: number }> = ({ width = 240 }) => (
  <svg width={width} height={width * 0.62} viewBox="0 0 240 150">
    <path d="M 10 70 L 230 70 L 220 140 L 20 140 Z" fill="#FFF3E0" stroke={INK} strokeWidth={3} />
    <path d="M 20 70 Q 120 20 220 70 L 214 128 L 26 128 Z" fill="#6B3A2A" stroke={INK} strokeWidth={3} />
    {[[60, 70], [100, 58], [140, 60], [180, 72], [80, 100], [130, 96], [170, 104], [50, 108]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={i % 2 ? "#E63946" : "#F2C14E"} stroke={INK} strokeWidth={1.5} />)}
  </svg>
);

/** Phone showing a social-media post (generic app, no real logo). */
export const Phone7: React.FC<{ width?: number; title: React.ReactNode; likes?: string; orders?: string; bg?: string }> = ({ width = 420, title, likes, orders, bg = "#FFF4DC" }) => (
  <div style={{ width, height: width * 1.75, background: "#2C2640", borderRadius: width * 0.1, border: `5px solid ${INK}`, padding: width * 0.04, boxSizing: "border-box", boxShadow: "0 16px 30px rgba(0,0,0,0.25)" }}>
    <div style={{ width: "100%", height: "100%", background: "#FFFFFF", borderRadius: width * 0.07, overflow: "hidden", fontFamily: FONT, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", fontWeight: 800, fontSize: width * 0.06, color: INK }}>
        <div style={{ width: width * 0.11, height: width * 0.11, borderRadius: "50%", background: XRED, border: `3px solid ${GOLD}` }} />tanyas.tin
      </div>
      <div style={{ flex: 1, background: bg, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 14, fontWeight: 800, color: INK, fontSize: width * 0.085, lineHeight: 1.12 }}><div>{title}</div></div>
      <div style={{ padding: "12px 16px", fontWeight: 800, fontSize: width * 0.065, color: INK, display: "flex", justifyContent: "space-between" }}>
        <span>❤️ {likes ?? ""}</span><span>{orders ?? ""}</span>
      </div>
    </div>
  </div>
);

/** Instagram-style story bubble with a countdown line. */
export const Story7: React.FC<{ text: string; width?: number }> = ({ text, width = 360 }) => (
  <div style={{ width, padding: "18px 20px", borderRadius: 30, border: `5px solid ${INK}`, background: "linear-gradient(135deg,#FF6F91,#FFC75F)", fontFamily: FONT, fontWeight: 800, fontSize: 44, color: "#FFFFFF", textAlign: "center", boxShadow: "0 10px 22px rgba(0,0,0,0.2)", textShadow: "0 2px 0 rgba(0,0,0,0.25)" }}>{text}</div>
);

/** Red rubber stamp text. */
export const Stamp7: React.FC<{ text: string; size?: number; rot?: number; color?: string }> = ({ text, size = 90, rot = -12, color = XRED }) => (
  <div style={{ display: "inline-block", transform: `rotate(${rot}deg)`, border: `8px solid ${color}`, borderRadius: 18, padding: "6px 26px 0", fontFamily: FONT, fontWeight: 800, fontSize: size, color, background: "rgba(255,255,255,0.85)", letterSpacing: 2 }}>{text}</div>
);

/** Home oven; `on` shows an orange glow, off shows a dark window and an OFF light. */
export const Oven7: React.FC<{ width?: number; on?: boolean }> = ({ width = 300, on = true }) => (
  <svg width={width} height={width * 0.85} viewBox="0 0 300 255">
    <rect x={10} y={10} width={280} height={235} rx={18} fill="#E9ECEF" stroke={INK} strokeWidth={4} />
    <rect x={30} y={60} width={190} height={160} rx={12} fill={on ? "#FF9F1C" : "#3A3A48"} stroke={INK} strokeWidth={3} />
    {on && <rect x={50} y={150} width={150} height={14} rx={4} fill="#B5651D" stroke={INK} strokeWidth={2} />}
    <rect x={30} y={22} width={190} height={20} rx={8} fill="#CED4DA" stroke={INK} strokeWidth={2} />
    {[0, 1, 2].map((i) => <circle key={i} cx={255} cy={70 + i * 50} r={16} fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}
    <circle cx={255} cy={220} r={10} fill={on ? "#2E9E6E" : XRED} stroke={INK} strokeWidth={2} />
  </svg>
);

/** Chalk easel board outside the old bakery. */
export const Easel7: React.FC<{ width?: number; lines: string[] }> = ({ width = 360, lines }) => (
  <div style={{ position: "relative", width, height: width * 1.25 }}>
    <div style={{ position: "absolute", left: width * 0.12, top: width * 0.9, width: 14, height: width * 0.35, background: "#8B5A2B", border: `3px solid ${INK}`, transform: "rotate(8deg)" }} />
    <div style={{ position: "absolute", right: width * 0.12, top: width * 0.9, width: 14, height: width * 0.35, background: "#8B5A2B", border: `3px solid ${INK}`, transform: "rotate(-8deg)" }} />
    <div style={{ position: "absolute", left: 0, top: 0, width, height: width * 0.95, background: "#1F3B2D", border: `10px solid #8B5A2B`, borderRadius: 12, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", fontFamily: FONT, fontWeight: 800, color: "#FFFFFF", textAlign: "center", lineHeight: 1.1, padding: 10, boxShadow: "0 10px 20px rgba(0,0,0,0.25)" }}>
      {lines.map((l, i) => <div key={i} style={{ fontSize: i === 0 ? width * 0.11 : width * 0.1, color: i === lines.length - 1 ? GOLD : "#FFFFFF" }}>{l}</div>)}
    </div>
  </div>
);

/** The Worchel study: two identical jars, one with 10 cookies, one with 2. */
export const StudyJars7: React.FC<{ width?: number }> = ({ width = 900 }) => (
  <div style={{ display: "flex", justifyContent: "space-between", width }}>
    <div style={{ textAlign: "center", width: width * 0.45 }}><Jar7 width={width * 0.34} count={10} lid={XGREEN} /><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 52, color: INK }}>10 cookies</div><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "#8A7E70" }}>"theek hai" 😐</div></div>
    <div style={{ textAlign: "center", width: width * 0.45 }}><Jar7 width={width * 0.34} count={2} lid={XRED} /><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 52, color: INK }}>sirf 2</div><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: XRED }}>"zyada tasty!" 😋</div></div>
  </div>
);

/** Small Christmas tree with baubles and a star. */
export const Tree7: React.FC<{ width?: number }> = ({ width = 220 }) => (
  <svg width={width} height={width * 1.3} viewBox="0 0 200 260">
    <rect x={88} y={210} width={24} height={36} fill="#8B5A2B" stroke={INK} strokeWidth={3} />
    {[[100, 30, 60, 100], [100, 80, 80, 160], [100, 130, 96, 215]].map(([x, top, half, bot], i) => <path key={i} d={`M ${x} ${top} L ${x + half} ${bot} L ${x - half} ${bot} Z`} fill={XGREEN} stroke={INK} strokeWidth={3} />)}
    {[[90, 90, XRED], [125, 140, GOLD], [70, 160, "#7B9CFF"], [110, 190, XRED], [140, 200, GOLD], [60, 205, XRED]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={8} fill={c as string} stroke={INK} strokeWidth={2} />)}
    <path d="M 100 6 l 7 16 l 17 1 l -13 11 l 4 17 l -15 -9 l -15 9 l 4 -17 l -13 -11 l 17 -1 Z" fill={GOLD} stroke={INK} strokeWidth={2} />
  </svg>
);
