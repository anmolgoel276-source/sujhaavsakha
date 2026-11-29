// Reel cover template for sujhaavsakha (1080×1920; key content inside the middle 1080×1440 grid crop).
// Layout: logo lockup → 3-line hook (one highlighted line) → character in a circle → episode pill.
// Colours: Mango Lassi brand palette (cream + mango rays, plum text, coral highlight, teal circle).
import React from "react";
import { AbsoluteFill } from "remotion";
import "@fontsource/baloo-2/800.css";
import { Lockup2, BRAND2 } from "./Logo2";
import { Person2, Mood2 } from "../characters2/Person2";
import { castLook2 } from "../characters2/cast2";
import { paletteFor2 } from "../src2/palettes2";

const B = BRAND2;
const FONT = "'Baloo 2', sans-serif";

export type Cover2Props = {
  lines: [string, string, string]; // 3 hook lines
  highlightLine?: 0 | 1 | 2;       // which line is coral + biggest
  character: string;               // cast id
  mood?: Mood2;
  episode: string;                 // e.g. "EP 01 · Chai wahi, pehchaan nayi"
};

const Rays: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <rect width={1080} height={1920} fill={B.cream} />
    {Array.from({ length: 18 }).map((_, i) => {
      const a1 = (i * 20 * Math.PI) / 180, a2 = ((i * 20 + 10) * Math.PI) / 180, cx = 540, cy = 1080, r = 2200;
      return <path key={i} d={`M ${cx} ${cy} L ${cx + Math.cos(a1) * r} ${cy + Math.sin(a1) * r} L ${cx + Math.cos(a2) * r} ${cy + Math.sin(a2) * r} Z`} fill={B.creamDeep} opacity={0.7} />;
    })}
    <radialGradient id="cv-glow" cx="0.5" cy="0.56" r="0.6"><stop offset="0" stopColor="#FFFDF6" stopOpacity="0.9" /><stop offset="1" stopColor="#FFFDF6" stopOpacity="0" /></radialGradient>
    <rect width={1080} height={1920} fill="url(#cv-glow)" />
  </svg>
);

export const CoverTemplate2: React.FC<Cover2Props> = ({ lines, highlightLine = 2, character, mood = "worried", episode }) => {
  const P = paletteFor2("food");
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Rays />
      {/* logo */}
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Lockup2 width={470} /></div>
      {/* hook */}
      <div style={{ position: "absolute", top: 455, left: 40, right: 40, textAlign: "center", fontWeight: 800, lineHeight: 1.0 }}>
        {lines.map((l, i) => (
          <div key={i} style={{
            fontSize: i === highlightLine ? 210 : 126,
            color: i === highlightLine ? B.coral : B.ink,
            textShadow: `0 7px 0 ${i === highlightLine ? "#B9542F" : "rgba(61,51,85,0.22)"}`,
            WebkitTextStroke: i === highlightLine ? `4px ${B.ink}` : undefined,
            letterSpacing: -2,
          }}>{l}</div>
        ))}
      </div>
      {/* character in circle */}
      <div style={{ position: "absolute", top: 1015, left: 540 - 340, width: 680, height: 680 }}>
        <div style={{ position: "absolute", inset: -12, borderRadius: "50%", background: "#FFFDF6", border: `6px solid ${B.ink}` }} />
        <div style={{ position: "absolute", inset: 10, borderRadius: "50%", background: B.teal, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, bottom: 18, width: 660, display: "flex", justifyContent: "center" }}>
            <Person2 look={castLook2(character, P)} palette={P} height={600} mood={mood} />
          </div>
        </div>
      </div>
      {/* episode pill */}
      <div style={{ position: "absolute", top: 1712, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ background: B.ink, color: B.cream, borderRadius: 999, padding: "10px 44px 2px", fontSize: 58, fontWeight: 800, border: `5px solid ${B.cream}`, boxShadow: "0 8px 20px rgba(61,51,85,0.25)" }}>{episode}</div>
      </div>
    </AbsoluteFill>
  );
};

export const COVER_EP001: Cover2Props = {
  lines: ["12 saal ki chai,", "munafa sirf", "₹300?"],
  highlightLine: 2,
  character: "chaiwala",
  mood: "worried",
  episode: "EP 01 · Chai wahi, pehchaan nayi",
};
