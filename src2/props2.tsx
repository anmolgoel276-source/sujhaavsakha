// Reusable props / UI pieces for sujhaavsakha episodes (style C: thin plum ink, soft shading).
import React from "react";
import type { Palette2 } from "./palettes2";

export const INK = "#5B4A5E";
export const FONT2 = "'Baloo 2', DejaVu Sans, sans-serif";

export const Kulhad2: React.FC<{ size?: number; steam?: number }> = ({ size = 200, steam = 1 }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 200 240" style={{ overflow: "visible" }}>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${70 + i * 30} ${40 - i * 4} q 14 -22 0 -44 q -14 -22 0 -44`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.35 * steam} />
    ))}
    <path d="M 30 70 L 170 70 L 150 220 Q 100 236 50 220 Z" fill="#C8693F" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={100} cy={70} rx={70} ry={16} fill="#B05A35" stroke={INK} strokeWidth={4} />
    <ellipse cx={100} cy={72} rx={58} ry={11} fill="#C98B4E" />
    <path d="M 45 110 Q 100 125 155 110" stroke="#E8A070" strokeWidth={6} fill="none" opacity={0.7} />
    <path d="M 140 90 L 128 205" stroke="#000" strokeWidth={14} opacity={0.08} />
  </svg>
);

export const Glass2: React.FC<{ size?: number }> = ({ size = 200 }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 200 240" style={{ overflow: "visible" }}>
    <path d="M 50 50 L 150 50 L 138 220 L 62 220 Z" fill="#EAF6FA" stroke={INK} strokeWidth={4} strokeLinejoin="round" opacity={0.95} />
    <path d="M 56 100 L 144 100 L 138 220 L 62 220 Z" fill="#C98B4E" opacity={0.9} />
    <path d="M 70 60 L 66 200" stroke="#FFFFFF" strokeWidth={8} opacity={0.7} strokeLinecap="round" />
  </svg>
);

export const Clock2: React.FC<{ size?: number; hours: number; palette: Palette2 }> = ({ size = 220, hours, palette }) => {
  const ha = (hours % 12) * 30 - 90, ma = ((hours * 60) % 60) * 6 - 90;
  const hand = (a: number, l: number, w: number) => (
    <line x1={100} y1={100} x2={100 + Math.cos((a * Math.PI) / 180) * l} y2={100 + Math.sin((a * Math.PI) / 180) * l} stroke={INK} strokeWidth={w} strokeLinecap="round" />
  );
  return (
    <svg width={size} height={size} viewBox="0 0 200 200">
      <circle cx={100} cy={100} r={90} fill="#FFFDF6" stroke={INK} strokeWidth={6} />
      <circle cx={100} cy={100} r={80} fill="none" stroke={palette.highlight} strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={100 + Math.cos((i * Math.PI) / 6) * 66} cy={100 + Math.sin((i * Math.PI) / 6) * 66} r={4} fill={INK} />)}
      {hand(ha, 42, 9)}
      {hand(ma, 60, 5)}
      <circle cx={100} cy={100} r={8} fill={palette.accent} />
    </svg>
  );
};

export const WineGlass2: React.FC<{ size?: number; color?: string }> = ({ size = 220, color = "#9B2C4F" }) => (
  <svg width={size} height={size * 1.4} viewBox="0 0 200 280">
    <path d="M 40 20 L 160 20 Q 170 120 100 150 Q 30 120 40 20 Z" fill="#F2F7FA" stroke={INK} strokeWidth={4} />
    <path d="M 46 60 L 154 60 Q 158 118 100 142 Q 42 118 46 60 Z" fill={color} />
    <rect x={94} y={148} width={12} height={90} fill="#F2F7FA" stroke={INK} strokeWidth={3} />
    <ellipse cx={100} cy={250} rx={58} ry={14} fill="#F2F7FA" stroke={INK} strokeWidth={4} />
    <path d="M 62 34 Q 58 80 72 110" stroke="#FFFFFF" strokeWidth={7} fill="none" opacity={0.8} strokeLinecap="round" />
  </svg>
);

/** Cream card with ink border (for bills, boards, steps). */
export const Card2: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; palette: Palette2 }> = ({ children, style, palette }) => (
  <div
    style={{
      background: "#FFFDF6",
      border: `5px solid ${INK}`,
      borderRadius: 34,
      boxShadow: "0 12px 30px rgba(60,40,30,0.18)",
      padding: "28px 36px",
      fontFamily: FONT2,
      color: palette.text,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Big rubber-stamp text. */
export const Stamp2: React.FC<{ text: string; color?: string; size?: number; rotate?: number; scale?: number }> = ({ text, color = "#D7263D", size = 96, rotate = -8, scale = 1 }) => (
  <div
    style={{
      display: "inline-block",
      transform: `rotate(${rotate}deg) scale(${scale})`,
      border: `8px solid ${color}`,
      borderRadius: 24,
      padding: "6px 30px 0",
      color,
      fontFamily: FONT2,
      fontWeight: 800,
      fontSize: size,
      letterSpacing: 2,
      background: "rgba(255,253,246,0.9)",
      boxShadow: "0 10px 26px rgba(0,0,0,0.15)",
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

/** Speech / thought bubble. */
export const Bubble2: React.FC<{ children: React.ReactNode; tail?: "left" | "right" | "none"; thought?: boolean; palette: Palette2; style?: React.CSSProperties }> = ({ children, tail = "left", thought = false, palette, style }) => (
  <div style={{ position: "relative", display: "inline-block", ...style }}>
    <div
      style={{
        background: "#FFFFFF",
        border: `5px solid ${INK}`,
        borderRadius: thought ? 80 : 40,
        padding: "22px 34px 16px",
        fontFamily: FONT2,
        fontWeight: 800,
        fontSize: 54,
        lineHeight: 1.15,
        color: palette.text,
        boxShadow: "0 10px 24px rgba(60,40,30,0.15)",
        textAlign: "center",
      }}
    >
      {children}
    </div>
    {tail !== "none" && !thought && (
      <svg width={70} height={60} style={{ position: "absolute", bottom: -52, [tail === "left" ? "left" : "right"]: 70 }} viewBox="0 0 70 60">
        <path d={tail === "left" ? "M 5 0 L 50 0 L 10 55 Z" : "M 20 0 L 65 0 L 60 55 Z"} fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <rect x={8} y={-6} width={54} height={10} fill="#FFFFFF" />
      </svg>
    )}
    {thought && (
      <>
        <div style={{ position: "absolute", bottom: -40, [tail === "right" ? "right" : "left"]: 80, width: 34, height: 34, borderRadius: 20, background: "#FFF", border: `5px solid ${INK}` }} />
        <div style={{ position: "absolute", bottom: -78, [tail === "right" ? "right" : "left"]: 56, width: 20, height: 20, borderRadius: 12, background: "#FFF", border: `4px solid ${INK}` }} />
      </>
    )}
  </div>
);

/** Small pill label. */
export const Pill2: React.FC<{ children: React.ReactNode; bg: string; color: string; size?: number; style?: React.CSSProperties }> = ({ children, bg, color, size = 46, style }) => (
  <div style={{ display: "inline-block", background: bg, color, border: `4px solid ${INK}`, borderRadius: 999, padding: "6px 26px 0", fontFamily: FONT2, fontWeight: 800, fontSize: size, whiteSpace: "nowrap", ...style }}>
    {children}
  </div>
);

/** Paper-grain + soft gradient background for concept cards. */
export const ConceptBg2: React.FC<{ palette: Palette2 }> = ({ palette }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <radialGradient id="cbg2" cx="0.5" cy="0.35" r="0.9"><stop offset="0" stopColor="#FFFDF6" /><stop offset="1" stopColor={palette.bg} /></radialGradient>
      <filter id="cgr2"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.3  0 0 0 0.9 0" /></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#cbg2)" />
    {[[120, 300, 90, palette.highlight], [960, 520, 120, palette.accent], [140, 1250, 110, palette.primary], [930, 1500, 80, palette.highlight]].map(([x, y, r, c], i) => (
      <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={c as string} opacity={0.22} />
    ))}
    <rect width={1080} height={1920} filter="url(#cgr2)" opacity={0.1} style={{ mixBlendMode: "multiply" }} />
  </svg>
);
