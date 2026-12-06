// Episode 5 props (saree shop · anchoring effect). Holi Pastel palette, thin plum ink.
import React from "react";
import { paletteFor2 } from "../../src2/palettes2";

export const P5 = paletteFor2("lifestyle");
export const INK = "#5B4A5E";
export const FONT = "'Baloo 2', DejaVu Sans, sans-serif";
export const GOLD = "#F2B705";
export const RED = "#D7263D";
export const GREEN = "#2E9E6E";

/** Hanging price tag (string + tag). */
export const PriceTag5: React.FC<{ price: string; bg?: string; color?: string; size?: number; rot?: number; strike?: boolean }> = ({ price, bg = "#FFFFFF", color = P5.text, size = 46, rot = -6, strike }) => (
  <div style={{ display: "inline-flex", alignItems: "center", transform: `rotate(${rot}deg)`, fontFamily: FONT }}>
    <div style={{ width: 34, height: 3, background: INK }} />
    <div style={{ position: "relative", background: bg, color, border: `4px solid ${INK}`, borderRadius: "10px 18px 18px 10px", padding: "6px 20px 0 28px", fontWeight: 800, fontSize: size, whiteSpace: "nowrap", boxShadow: "0 6px 14px rgba(0,0,0,0.18)", textDecoration: strike ? "line-through" : undefined }}>
      <div style={{ position: "absolute", left: 8, top: "50%", width: 12, height: 12, marginTop: -6, borderRadius: "50%", background: "#FFF", border: `3px solid ${INK}` }} />
      {price}
    </div>
  </div>
);

/** A saree draped on a T-stand (body, zari border, buttis, paisley pallu). `glow` adds sparkle. */
export const SareeStand5: React.FC<{ width?: number; body?: string; border?: string; motif?: string; glow?: boolean; stand?: boolean }> = ({ width = 300, body = "#B0123A", border = GOLD, motif = "#FFD86B", glow, stand = true }) => {
  const s = width / 300;
  return (
    <svg width={width} height={560 * s} viewBox="0 0 300 560" style={{ overflow: "visible" }}>
      {glow && <><ellipse cx={150} cy={250} rx={190} ry={260} fill="#FFE27A" opacity={0.35} /><ellipse cx={150} cy={250} rx={140} ry={210} fill="#FFF3B0" opacity={0.35} /></>}
      {stand && <><rect x={142} y={10} width={16} height={530} rx={6} fill="#9C6B45" stroke={INK} strokeWidth={3} /><rect x={90} y={528} width={120} height={20} rx={8} fill="#7E5434" stroke={INK} strokeWidth={3} /><rect x={40} y={20} width={220} height={16} rx={8} fill="#B07A4F" stroke={INK} strokeWidth={3} /></>}
      {/* main drape */}
      <path d="M 50 36 L 250 36 L 262 470 Q 200 490 150 470 Q 100 490 38 470 Z" fill={body} stroke={INK} strokeWidth={4} />
      {/* folds */}
      {[90, 130, 170, 210].map((x) => <path key={x} d={`M ${x} 40 Q ${x + 8} 250 ${x - 4} 468`} stroke="#000" strokeOpacity={0.12} strokeWidth={6} fill="none" />)}
      {/* buttis */}
      {Array.from({ length: 18 }).map((_, i) => <g key={i} transform={`translate(${70 + (i % 4) * 50 + (Math.floor(i / 4) % 2) * 22} ${70 + Math.floor(i / 4) * 70})`}><path d="M 0 -9 L 6 0 L 0 9 L -6 0 Z" fill={motif} stroke={INK} strokeWidth={1} /></g>)}
      {/* zari border bottom + sides */}
      <path d="M 38 420 Q 100 440 150 420 Q 200 440 262 420 L 262 470 Q 200 490 150 470 Q 100 490 38 470 Z" fill={border} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M ${48 + i * 20} 448 q 6 -12 12 0 q -6 12 -12 0`} fill={body} opacity={0.8} />)}
      <rect x={50} y={36} width={16} height={400} fill={border} stroke={INK} strokeWidth={2} /><rect x={234} y={36} width={16} height={400} fill={border} stroke={INK} strokeWidth={2} />
      {/* pallu falling over the bar */}
      <path d="M 236 30 L 290 40 L 284 330 L 230 320 Z" fill={body} stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${246 + i * 4} ${110 + i * 70} q 18 -26 30 0 q -8 28 -30 0`} fill={border} stroke={INK} strokeWidth={1.5} />)}
      <rect x={230} y={292} width={56} height={30} fill={border} stroke={INK} strokeWidth={2} />
      {glow && [[40, 80], [270, 120], [30, 380], [280, 420], [150, 20]].map(([x, y], i) => <path key={i} d={`M ${x} ${y - 16} L ${x + 5} ${y - 5} L ${x + 16} ${y} L ${x + 5} ${y + 5} L ${x} ${y + 16} L ${x - 5} ${y + 5} L ${x - 16} ${y} L ${x - 5} ${y - 5} Z`} fill="#FFFFFF" stroke={GOLD} strokeWidth={2} />)}
    </svg>
  );
};

/** Saree being opened out by a salesman (flat spread with border, wavy edge). */
export const SpreadSaree5: React.FC<{ width?: number; body?: string; border?: string; motif?: string; shine?: boolean }> = ({ width = 520, body = RED, border = GOLD, motif = "#FFE08A", shine }) => {
  const s = width / 520;
  return (
    <svg width={width} height={300 * s} viewBox="0 0 520 300" style={{ overflow: "visible" }}>
      <path d="M 10 20 Q 260 0 510 20 L 500 250 Q 380 290 260 260 Q 140 290 20 250 Z" fill={body} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={50 + (i % 8) * 60 + (Math.floor(i / 8) % 2) * 30} cy={60 + Math.floor(i / 8) * 55} r={8} fill={motif} stroke={INK} strokeWidth={1.2} />)}
      <path d="M 20 205 Q 140 240 260 215 Q 380 240 500 205 L 500 250 Q 380 290 260 260 Q 140 290 20 250 Z" fill={border} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M ${36 + i * 30} 236 q 8 -14 16 0 q -8 14 -16 0`} fill={body} opacity={0.75} />)}
      {shine && [[60, 40], [460, 60], [250, 120], [400, 180]].map(([x, y], i) => <path key={i} d={`M ${x} ${y - 18} L ${x + 5} ${y - 5} L ${x + 18} ${y} L ${x + 5} ${y + 5} L ${x} ${y + 18} L ${x - 5} ${y + 5} L ${x - 18} ${y} L ${x - 5} ${y - 5} Z`} fill="#FFFFFF" stroke={GOLD} strokeWidth={2} />)}
    </svg>
  );
};

/** Bill / receipt slip. */
export const Bill5: React.FC<{ width?: number; from: string; to: string }> = ({ width = 380, from, to }) => {
  const s = width / 380;
  return (
    <div style={{ width, background: "#FFFDF4", border: `4px solid ${INK}`, borderRadius: 10 * s, padding: `${16 * s}px ${22 * s}px ${10 * s}px`, fontFamily: FONT, boxShadow: "0 10px 22px rgba(0,0,0,0.18)", transform: "rotate(3deg)" }}>
      <div style={{ fontSize: 26 * s, fontWeight: 800, color: P5.accent, textAlign: "center", letterSpacing: 2 }}>SEEMA SAREES</div>
      <div style={{ fontSize: 18 * s, color: "#8A7E70", textAlign: "center", borderBottom: `3px dashed #D9CFC0`, paddingBottom: 8 * s }}>Aminabad · Lucknow</div>
      <div style={{ fontSize: 26 * s, fontWeight: 800, color: P5.text, marginTop: 10 * s }}>Har bill (average)</div>
      <div style={{ fontSize: 54 * s, fontWeight: 800, lineHeight: 1.05 }}><s style={{ color: RED, fontSize: 40 * s }}>{from}</s> → <span style={{ color: GREEN }}>{to}</span></div>
      <div style={{ fontSize: 20 * s, color: "#8A7E70", marginTop: 6 * s, textAlign: "center" }}>Dhanyavaad 🙏 phir padhariye</div>
    </div>
  );
};

/** American house listing card (same house, different listed price). */
export const HouseCard5: React.FC<{ width?: number; listed: string; guess: string; high?: boolean }> = ({ width = 440, listed, guess, high }) => {
  const s = width / 440;
  return (
    <div style={{ width, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 26 * s, padding: 16 * s, fontFamily: FONT, boxShadow: "0 12px 26px rgba(0,0,0,0.18)", textAlign: "center" }}>
      <svg width={300 * s} height={190 * s} viewBox="0 0 300 190">
        <rect x={0} y={150} width={300} height={40} fill="#8FD694" />
        <path d="M 40 90 L 150 20 L 260 90 Z" fill="#C8553D" stroke={INK} strokeWidth={4} />
        <rect x={60} y={88} width={180} height={80} fill="#F6E7C8" stroke={INK} strokeWidth={4} />
        <rect x={135} y={115} width={34} height={53} fill="#7FB3D5" stroke={INK} strokeWidth={3} />
        <rect x={78} y={105} width={38} height={30} fill="#BFE6FF" stroke={INK} strokeWidth={3} /><rect x={188} y={105} width={38} height={30} fill="#BFE6FF" stroke={INK} strokeWidth={3} />
        {Array.from({ length: 13 }).map((_, i) => <rect key={i} x={i * 24} y={150} width={10} height={34} fill="#FFFFFF" stroke={INK} strokeWidth={2} />)}
      </svg>
      <div style={{ fontSize: 26 * s, fontWeight: 800, color: "#8A7E70" }}>Listed price</div>
      <div style={{ fontSize: 50 * s, fontWeight: 800, color: high ? RED : P5.primary, lineHeight: 1 }}>{listed}</div>
      <div style={{ fontSize: 26 * s, fontWeight: 800, color: P5.text, marginTop: 8 * s }}>Dealer ka andaaza: <span style={{ color: high ? RED : P5.primary }}>{guess}</span></div>
    </div>
  );
};

/** "Pehla daam = khoonta" — an anchor with a price tag on its chain. */
export const AnchorPrice5: React.FC<{ price: string; size?: number }> = ({ price, size = 300 }) => (
  <div style={{ position: "relative", width: size, height: size * 1.25, fontFamily: FONT }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: size * 0.32, textAlign: "center", fontSize: size * 0.8, lineHeight: 1 }}>⚓</div>
    <div style={{ position: "absolute", left: size * 0.5 - 2, top: 0, width: 4, height: size * 0.36, background: INK }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: size * 0.02, display: "flex", justifyContent: "center" }}><PriceTag5 price={price} bg={GOLD} rot={0} size={size * 0.16} /></div>
  </div>
);

/** Same ₹9,000 saree, two different first prices → two different feelings. */
export const Compare5: React.FC<{ width?: number }> = ({ width = 960 }) => {
  const s = width / 960;
  const Col: React.FC<{ first: string; feel: string; emoji: string; good: boolean }> = ({ first, feel, emoji, good }) => (
    <div style={{ flex: 1, background: good ? "#E7F7EC" : "#FFE9EC", border: `4px solid ${INK}`, borderRadius: 24 * s, padding: `${14 * s}px ${10 * s}px ${8 * s}px`, textAlign: "center" }}>
      <div style={{ fontSize: 26 * s, fontWeight: 800, color: "#8A7E70" }}>Pehle dekha</div>
      <div style={{ fontSize: 48 * s, fontWeight: 800, color: P5.text }}>{first}</div>
      <div style={{ fontSize: 34 * s }}>⬇️</div>
      <div style={{ fontSize: 44 * s, fontWeight: 800, color: P5.text }}>₹9,000</div>
      <div style={{ fontSize: 40 * s, fontWeight: 800, color: good ? GREEN : RED }}>{emoji} {feel}</div>
    </div>
  );
  return (
    <div style={{ width, display: "flex", gap: 24 * s, fontFamily: FONT }}>
      <Col first="₹3,000" feel="Mehngi!" emoji="😱" good={false} />
      <Col first="₹30,000" feel="Sasti!" emoji="😍" good />
    </div>
  );
};
