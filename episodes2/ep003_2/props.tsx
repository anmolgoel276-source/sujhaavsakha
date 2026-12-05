// Episode 3 props (home tuition · labour illusion). Nimbu Pani palette, thin plum ink.
import React from "react";
import { paletteFor2 } from "../../src2/palettes2";

export const P3 = paletteFor2("education");
export const INK = "#5B4A5E";
export const FONT = "'Baloo 2', DejaVu Sans, sans-serif";

/** Phone showing a message card (coaching SMS / WhatsApp). */
export const PhoneMsg3: React.FC<{ app: string; lines: React.ReactNode; tone?: "green" | "blue"; scale?: number; to?: string }> = ({ app, lines, tone = "green", scale = 1, to }) => (
  <div style={{ width: 320 * scale, height: 600 * scale, background: "#2F3945", borderRadius: 46 * scale, border: `5px solid ${INK}`, padding: 18 * scale, boxShadow: "0 12px 30px rgba(0,0,0,0.25)" }}>
    <div style={{ width: "100%", height: "100%", background: tone === "green" ? "#E7F7EC" : "#EAF3FF", borderRadius: 32 * scale, padding: 18 * scale, fontFamily: FONT, boxSizing: "border-box" }}>
      <div style={{ fontSize: 22 * scale, fontWeight: 800, color: tone === "green" ? "#1E7A4C" : "#2F5D9E" }}>{app}</div>
      {to && <div style={{ fontSize: 18 * scale, color: "#7A8794", marginTop: 2 * scale }}>to: {to}</div>}
      <div style={{ marginTop: 16 * scale, background: "#FFFFFF", border: `3px solid ${tone === "green" ? "#3DBE8B" : "#7B9CFF"}`, borderRadius: 18 * scale, padding: `${12 * scale}px ${14 * scale}px ${6 * scale}px`, fontSize: 28 * scale, fontWeight: 800, color: P3.text, lineHeight: 1.2 }}>{lines}</div>
      <div style={{ marginTop: 10 * scale, fontSize: 16 * scale, color: "#7A8794", textAlign: "right" }}>✓✓ 9:15 PM</div>
    </div>
  </div>
);

/** Report card with a marks jump. */
export const ReportCard3: React.FC<{ name: string; from: number; to: number; rot?: number }> = ({ name, from, to, rot = 0 }) => (
  <div style={{ width: 240, background: "#FFFFFF", border: `4px solid ${INK}`, borderRadius: 14, fontFamily: FONT, transform: `rotate(${rot}deg)`, boxShadow: "0 8px 18px rgba(0,0,0,0.15)", overflow: "hidden" }}>
    <div style={{ background: P3.primary, color: "#FFF", fontWeight: 800, fontSize: 22, padding: "4px 10px 0" }}>REPORT · {name}</div>
    <div style={{ padding: "8px 12px 6px", fontSize: 40, fontWeight: 800, color: P3.text }}>{from} <span style={{ color: "#2E9E6E" }}>→ {to} ↑</span></div>
  </div>
);

/** Open notebook — messy (first copy) or neat (today). */
export const Notebook3: React.FC<{ neat?: boolean; width?: number; label: string }> = ({ neat = false, width = 380, label }) => (
  <div style={{ width, fontFamily: FONT }}>
    <svg width={width} height={width * 0.72} viewBox="0 0 380 274">
      <rect x={4} y={4} width={372} height={266} rx={10} fill="#FFFDF6" stroke={INK} strokeWidth={4} />
      <line x1={190} y1={4} x2={190} y2={270} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 9 }).map((_, i) => <g key={i}><line x1={14} y1={34 + i * 26} x2={180} y2={34 + i * 26} stroke="#B8D4F0" strokeWidth={2} /><line x1={200} y1={34 + i * 26} x2={366} y2={34 + i * 26} stroke="#B8D4F0" strokeWidth={2} /></g>)}
      {Array.from({ length: 7 }).map((_, i) => (
        neat
          ? <g key={i}><path d={`M ${24 + (i % 2) * 176} ${46 + Math.floor(i / 2) * 52} h ${110 + (i % 3) * 14}`} stroke="#2F4A7A" strokeWidth={4} strokeLinecap="round" /><path d={`M ${150 + (i % 2) * 176} ${40 + Math.floor(i / 2) * 52} l 8 8 l 14 -16`} stroke="#2E9E6E" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
          : <g key={i}><path d={`M ${24 + (i % 2) * 176} ${46 + Math.floor(i / 2) * 52} q 20 -10 40 4 q 30 14 70 -6`} stroke="#2F4A7A" strokeWidth={4} fill="none" strokeLinecap="round" />{i % 2 === 0 && <path d={`M ${140 + (i % 2) * 176} ${34 + Math.floor(i / 2) * 52} l 22 22 m 0 -22 l -22 22`} stroke="#D7263D" strokeWidth={5} strokeLinecap="round" />}</g>
      ))}
      {!neat && <ellipse cx={300} cy={200} rx={30} ry={16} fill="#7B6A5E" opacity={0.25} />}
    </svg>
    <div style={{ textAlign: "center", fontWeight: 800, fontSize: 30, color: neat ? "#2E9E6E" : "#B33A3A" }}>{label}</div>
  </div>
);

/** Weekly progress card with stars + mini graph. */
export const ProgressCard3: React.FC<{ width?: number }> = ({ width = 420 }) => (
  <div style={{ width, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 22, padding: "14px 20px", fontFamily: FONT, boxShadow: "0 10px 24px rgba(0,0,0,0.15)" }}>
    <div style={{ fontSize: 30, fontWeight: 800, color: P3.primary }}>📊 Sunday Progress Card</div>
    <div style={{ fontSize: 24, fontWeight: 600, color: P3.text }}>Riya · Class 6 · Maths</div>
    <svg width={width - 40} height={110} viewBox="0 0 380 110">
      {[40, 52, 58, 66, 75].map((v, i) => <rect key={i} x={20 + i * 72} y={100 - v} width={46} height={v} rx={6} fill={i === 4 ? P3.primary : "#BFE6D3"} stroke={INK} strokeWidth={2} />)}
    </svg>
    <div style={{ fontSize: 28 }}>⭐⭐⭐⭐☆</div>
  </div>
);

/** Two coin jars: hidden work vs visible work. */
export const CoinJars3: React.FC<{ coins?: number }> = ({ coins = 6 }) => (
  <svg width={760} height={460} viewBox="0 0 760 460">
    {[0, 1].map((j) => { const x = 60 + j * 400; return (
      <g key={j}>
        <path d={`M ${x} 120 Q ${x} 90 ${x + 30} 90 L ${x + 250} 90 Q ${x + 280} 90 ${x + 280} 120 L ${x + 280} 400 Q ${x + 280} 440 ${x + 240} 440 L ${x + 40} 440 Q ${x} 440 ${x} 400 Z`} fill={j === 1 ? "#E7F7EC" : "#E9E4DE"} stroke={INK} strokeWidth={5} />
        <rect x={x + 20} y={60} width={240} height={36} rx={10} fill={j === 1 ? P3.primary : "#9A8F86"} stroke={INK} strokeWidth={4} />
        {j === 0 && <path d={`M ${x + 10} 130 Q ${x + 140} 170 ${x + 270} 130 L ${x + 270} 430 L ${x + 10} 430 Z`} fill="#7A6E64" opacity={0.85} />}
        {j === 1 && Array.from({ length: coins }).map((_, k) => <ellipse key={k} cx={x + 70 + (k % 4) * 46} cy={410 - Math.floor(k / 4) * 22} rx={24} ry={10} fill="#FFD23F" stroke={INK} strokeWidth={3} />)}
        <text x={x + 140} y={300} textAnchor="middle" fontSize={40} fontWeight={800} fill={j === 1 ? P3.text : "#FFFFFF"} fontFamily={FONT}>{j === 0 ? "Chhupa kaam" : "Dikhta kaam"}</text>
      </g>
    ); })}
  </svg>
);
