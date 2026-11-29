import React from "react";
import { AbsoluteFill } from "remotion";
import { IconA, IconB, IconC, Wordmark2, BRAND2 } from "./Logo2";

const OPTIONS: { id: string; name: string; idea: string; Icon: React.FC<{ size?: number }> }[] = [
  { id: "A", name: "A · Kulhad Bulb", idea: "Chai ki bhaap se idea ka bulb — desi, warm, friendly", Icon: IconA },
  { id: "B", name: "B · Advice Bubble", idea: "Dost ki baat (bubble) + bulb mein growth arrow", Icon: IconB },
  { id: "C", name: "C · Vintage Stamp", idea: "Purani mohar jaisa badge — nostalgic, bharosemand", Icon: IconC },
];

export const LogoSheet2: React.FC = () => (
  <AbsoluteFill style={{ background: "#FAF7F0", fontFamily: "'Baloo 2', sans-serif", padding: 50 }}>
    <div style={{ textAlign: "center", fontSize: 64, fontWeight: 800, color: BRAND2.ink }}>sujhaavsakha — logo options</div>
    <div style={{ display: "flex", justifyContent: "space-around", marginTop: 30 }}>
      {OPTIONS.map(({ id, name, idea, Icon }) => (
        <div key={id} style={{ width: 700, display: "flex", flexDirection: "column", alignItems: "center", background: "#FFFFFF", borderRadius: 40, padding: "36px 20px", boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}>
          <Icon size={460} />
          <div style={{ fontSize: 48, fontWeight: 800, color: BRAND2.ink, marginTop: 16 }}>{name}</div>
          <div style={{ fontSize: 28, color: "#6B5F55", textAlign: "center", height: 70 }}>{idea}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 6 }}>
            <div style={{ fontSize: 22, color: "#999" }}>Instagram DP:</div>
            <div style={{ width: 160, height: 160, borderRadius: "50%", overflow: "hidden" }}><Icon size={160} /></div>
            <div style={{ width: 70, height: 70, borderRadius: "50%", overflow: "hidden" }}><Icon size={70} /></div>
          </div>
        </div>
      ))}
    </div>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 60, marginTop: 40 }}>
      <div style={{ fontSize: 34, fontWeight: 800, color: "#6B5F55" }}>Wordmark (works with any icon) →</div>
      <Wordmark2 width={820} />
    </div>
  </AbsoluteFill>
);
