import React from "react";
import { AbsoluteFill } from "remotion";
import { CoverTemplate2, COVER_EP001_OPTIONS } from "./CoverTemplate2";

const S = 0.36;
export const CoverOptions2: React.FC = () => (
  <AbsoluteFill style={{ background: "#F2EFE8", fontFamily: "'Baloo 2', sans-serif", padding: "30px 30px", display: "flex", flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 26 }}>
    {COVER_EP001_OPTIONS.map((o) => (
      <div key={o.name} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 1080 * S, height: 1920 * S, borderRadius: 22, overflow: "hidden", boxShadow: "0 6px 18px rgba(0,0,0,0.15)" }}>
          <div style={{ width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: "top left", position: "relative" }}><CoverTemplate2 {...o} /></div>
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, color: "#3D3355", marginTop: 8 }}>{o.name}</div>
      </div>
    ))}
  </AbsoluteFill>
);
