// Episode 4 props (highway dhaba · pratfall effect). Mango Lassi palette, thin plum ink.
import React from "react";
import { paletteFor2 } from "../../src2/palettes2";

export const P4 = paletteFor2("food");
export const INK = "#5B4A5E";
export const FONT = "'Baloo 2', DejaVu Sans, sans-serif";
const STAR = "#F5B700";

/** Row of 5 stars, `n` filled (supports .5 steps). */
export const Stars4: React.FC<{ n: number; size?: number }> = ({ n, size = 34 }) => (
  <span style={{ letterSpacing: 2, fontSize: size, lineHeight: 1 }}>
    {Array.from({ length: 5 }).map((_, i) => <span key={i} style={{ color: i < Math.round(n) ? STAR : "#D9D3C7" }}>★</span>)}
  </span>
);

/** Phone frame. */
export const Phone4: React.FC<{ scale?: number; children: React.ReactNode; title?: string }> = ({ scale = 1, children, title = "Gupta Dhaba · Reviews" }) => (
  <div style={{ width: 360 * scale, height: 660 * scale, background: "#2F3945", borderRadius: 50 * scale, border: `5px solid ${INK}`, padding: 16 * scale, boxShadow: "0 14px 34px rgba(0,0,0,0.28)", boxSizing: "border-box" }}>
    <div style={{ width: "100%", height: "100%", background: "#FFFDF7", borderRadius: 36 * scale, padding: 16 * scale, fontFamily: FONT, boxSizing: "border-box", overflow: "hidden" }}>
      <div style={{ fontSize: 22 * scale, fontWeight: 800, color: P4.text, borderBottom: `2px solid #EEE4CF`, paddingBottom: 6 * scale }}>{title}</div>
      <div style={{ marginTop: 10 * scale }}>{children}</div>
    </div>
  </div>
);

/** A customer review card. */
export const Review4: React.FC<{ name: string; stars: number; text: React.ReactNode; scale?: number; hot?: boolean }> = ({ name, stars, text, scale = 1, hot }) => (
  <div style={{ background: hot ? "#FFF1EE" : "#FFFFFF", border: `3px solid ${hot ? "#E85D3A" : "#E3D9C4"}`, borderRadius: 18 * scale, padding: `${10 * scale}px ${12 * scale}px ${6 * scale}px`, marginBottom: 10 * scale }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8 * scale }}>
      <div style={{ width: 34 * scale, height: 34 * scale, borderRadius: "50%", background: "#9FD3F0", border: `2px solid ${INK}`, fontSize: 18 * scale, fontWeight: 800, color: "#FFF", textAlign: "center", lineHeight: `${34 * scale}px` }}>{name[0]}</div>
      <div style={{ fontSize: 20 * scale, fontWeight: 800, color: P4.text }}>{name}</div>
    </div>
    <div style={{ marginTop: 4 * scale }}><Stars4 n={stars} size={24 * scale} /></div>
    <div style={{ fontSize: 26 * scale, fontWeight: 800, color: P4.text, lineHeight: 1.15, marginTop: 4 * scale }}>{text}</div>
  </div>
);

/** Owner's reply under a review. */
export const Reply4: React.FC<{ text: React.ReactNode; scale?: number }> = ({ text, scale = 1 }) => (
  <div style={{ marginLeft: 18 * scale, background: "#E9F7F5", borderLeft: `6px solid ${P4.primary}`, borderRadius: 14 * scale, padding: `${8 * scale}px ${12 * scale}px ${4 * scale}px`, marginBottom: 10 * scale }}>
    <div style={{ fontSize: 17 * scale, fontWeight: 800, color: P4.primary }}>Reply from owner · Gupta ji</div>
    <div style={{ fontSize: 22 * scale, fontWeight: 600, color: P4.text, lineHeight: 1.2 }}>{text}</div>
  </div>
);

/** Big rating badge. */
export const RatingBadge4: React.FC<{ value: string; good?: boolean; width?: number }> = ({ value, good = false, width = 330 }) => (
  <div style={{ width, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 30, padding: "14px 18px 8px", fontFamily: FONT, textAlign: "center", boxShadow: "0 10px 24px rgba(0,0,0,0.15)" }}>
    <div style={{ fontSize: 26, fontWeight: 800, color: "#8A7E70" }}>Rating</div>
    <div style={{ fontSize: 110, fontWeight: 800, lineHeight: 1, color: good ? "#2E9E6E" : "#D7263D" }}>{value}<span style={{ color: STAR, fontSize: 80 }}>★</span></div>
    <Stars4 n={parseFloat(value)} size={40} />
  </div>
);

/** Social media post containing the reply screenshot. */
export const SocialPost4: React.FC<{ width?: number; viral?: boolean }> = ({ width = 520, viral = true }) => {
  const s = width / 520;
  return (
    <div style={{ width, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 30 * s, fontFamily: FONT, boxShadow: "0 14px 30px rgba(0,0,0,0.2)", overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 * s, padding: `${14 * s}px ${18 * s}px` }}>
        <div style={{ width: 52 * s, height: 52 * s, borderRadius: "50%", background: "linear-gradient(135deg,#FF8A5C,#FFD23F)", border: `3px solid ${INK}` }} />
        <div><div style={{ fontSize: 26 * s, fontWeight: 800, color: P4.text }}>foodie_rahul</div><div style={{ fontSize: 18 * s, color: "#8A7E70" }}>Highway trip 🚚</div></div>
      </div>
      <div style={{ margin: `0 ${18 * s}px`, background: "#F6F1E6", border: `3px dashed #CDBFA6`, borderRadius: 18 * s, padding: 12 * s }}>
        <Review4 name="Rahul" stars={1} text={"Roti kachchi thi."} scale={s * 0.9} />
        <Reply4 scale={s * 0.95} text={<>"Aap sahi ho beta… <b>Galti humari hai.</b> Agli baar khana humari taraf se."</>} />
      </div>
      <div style={{ padding: `${12 * s}px ${18 * s}px ${6 * s}px`, fontSize: 30 * s, fontWeight: 800, color: P4.text, lineHeight: 1.15 }}>"Aisa jawab kabhi nahi dekha 🙏"</div>
      <div style={{ display: "flex", gap: 26 * s, padding: `${6 * s}px ${18 * s}px ${14 * s}px`, fontSize: 34 * s }}>
        <span>❤️</span><span>💬</span><span>🔁</span>{viral && <span style={{ marginLeft: "auto", fontSize: 26 * s, fontWeight: 800, color: "#E85D3A" }}>Viral 🔥</span>}
      </div>
    </div>
  );
};

/** The counter board. */
export const CounterBoard4: React.FC<{ width?: number }> = ({ width = 560 }) => {
  const s = width / 560;
  return (
    <div style={{ width, background: "#3E4A44", border: `8px solid #9C6B45`, borderRadius: 18 * s, padding: `${22 * s}px ${24 * s}px ${14 * s}px`, fontFamily: FONT, textAlign: "center", boxShadow: "0 12px 26px rgba(0,0,0,0.25)" }}>
      <div style={{ fontSize: 46 * s, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.12 }}>Humse galti ho toh<br />bataiye…</div>
      <div style={{ fontSize: 40 * s, fontWeight: 800, color: "#FFD23F", lineHeight: 1.15, marginTop: 10 * s }}>agla khana humari<br />taraf se 🙏</div>
      <div style={{ fontSize: 24 * s, fontWeight: 600, color: "#F6E7B4", marginTop: 10 * s }}>— Gupta ji</div>
    </div>
  );
};

/** Avis 1962 ad (plain recreation of the famous line, no logo). */
export const AdPoster4: React.FC<{ width?: number }> = ({ width = 520 }) => {
  const s = width / 520;
  return (
    <div style={{ width, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 10 * s, padding: `${30 * s}px ${30 * s}px ${20 * s}px`, fontFamily: "Georgia, 'DejaVu Serif', serif", boxShadow: "0 14px 30px rgba(0,0,0,0.2)", transform: "rotate(-2deg)" }}>
      <div style={{ fontSize: 22 * s, fontWeight: 700, color: "#8A7E70", letterSpacing: 2 }}>CAR RENTAL · AMERICA · 1962</div>
      <div style={{ fontSize: 76 * s, fontWeight: 900, color: "#C8102E", lineHeight: 1, marginTop: 14 * s }}>We're<br />No. 2.</div>
      <div style={{ fontSize: 50 * s, fontWeight: 900, color: "#222", lineHeight: 1.05, marginTop: 12 * s }}>We try harder.</div>
      <div style={{ fontFamily: FONT, fontSize: 30 * s, fontWeight: 800, color: P4.text, marginTop: 16 * s, borderTop: "2px solid #EEE", paddingTop: 10 * s }}>"Hum number do hain… isliye zyada mehnat karte hain"</div>
      <div style={{ fontSize: 30 * s, fontWeight: 900, color: "#C8102E", marginTop: 10 * s, textAlign: "right" }}>AVIS</div>
    </div>
  );
};

/** Loss → profit bars (no numbers). */
export const ProfitBars4: React.FC<{ width?: number; profit?: boolean }> = ({ width = 520, profit = true }) => {
  const s = width / 520;
  const vals = [-0.5, -0.65, -0.4, -0.6, profit ? 0.9 : 0];
  return (
    <div style={{ width, height: 360 * s, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 24 * s, position: "relative", fontFamily: FONT, boxShadow: "0 10px 24px rgba(0,0,0,0.15)" }}>
      <div style={{ position: "absolute", left: 20 * s, right: 20 * s, top: 180 * s, height: 3, background: INK }} />
      {vals.map((v, i) => <div key={i} style={{ position: "absolute", left: (36 + i * 92) * s, width: 64 * s, top: v > 0 ? (180 - v * 160) * s : 180 * s, height: Math.abs(v) * 160 * s, background: v > 0 ? "#2E9E6E" : "#E85D3A", border: `3px solid ${INK}`, borderRadius: 8 * s }} />)}
      <div style={{ position: "absolute", left: 30 * s, bottom: 8 * s, fontSize: 28 * s, fontWeight: 800, color: "#E85D3A" }}>Ghaata…</div>
      {profit && <div style={{ position: "absolute", left: 30 * s, top: 10 * s, fontSize: 30 * s, fontWeight: 800, color: "#2E9E6E" }}>Munafa! ↑</div>}
    </div>
  );
};
