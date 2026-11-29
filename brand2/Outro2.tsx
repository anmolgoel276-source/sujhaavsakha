// Animated end card (≈3 s) for every sujhaavsakha reel: icon pops, name slides in, tagline + follow.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, spring } from "remotion";
import "@fontsource/baloo-2/800.css";
import { IconB, BRAND2 } from "./Logo2";

const B = BRAND2;
export const OUTRO2_FRAMES = 96;

export const Outro2: React.FC = () => {
  const f = useCurrentFrame();
  const sp = (at: number, d = 12) => (f < at ? 0 : spring({ frame: f - at, fps: 30, config: { damping: d, stiffness: 150, mass: 0.6 } }));
  const icon = sp(0, 9);
  const name = interpolate(f, [14, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const glow = 0.5 + 0.5 * Math.sin(f * 0.25);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 38%, #FFFDF6 0%, ${B.cream} 55%, ${B.creamDeep} 100%)`, fontFamily: "'Baloo 2', sans-serif", alignItems: "center" }}>
      {[[140, 330, 90, B.yellow], [930, 560, 120, B.coral], [160, 1300, 110, B.teal], [900, 1480, 80, B.yellow]].map(([x, y, r, c], i) => (
        <div key={i} style={{ position: "absolute", left: (x as number) - (r as number), top: (y as number) - (r as number), width: (r as number) * 2, height: (r as number) * 2, borderRadius: "50%", background: c as string, opacity: 0.18 }} />
      ))}
      <div style={{ marginTop: 430, transform: `scale(${icon}) rotate(${(1 - icon) * -20}deg)`, filter: `drop-shadow(0 0 ${30 * glow}px ${B.yellow})` }}>
        <IconB size={480} />
      </div>
      <div style={{ marginTop: 30, fontSize: 150, fontWeight: 800, letterSpacing: -2, opacity: name, transform: `translateY(${(1 - name) * 60}px)` }}>
        <span style={{ color: B.ink }}>sujhaav</span><span style={{ color: B.coral }}>sakha</span>
      </div>
      <div style={{ fontSize: 56, fontWeight: 800, color: B.tealDeep, letterSpacing: 10, opacity: interpolate(f, [30, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        BUSINESS KA DOST
      </div>
      <div style={{ marginTop: 60, transform: `scale(${sp(46)})`, background: B.teal, color: "#FFFFFF", border: `5px solid ${B.ink}`, borderRadius: 999, padding: "10px 46px 2px", fontSize: 64, fontWeight: 800 }}>
        ➕ Follow karo
      </div>
      <Sequence from={0} durationInFrames={30} layout="none"><Audio src={staticFile("sfx2/pop2.wav")} volume={0.6} /></Sequence>
      <Sequence from={14} durationInFrames={30} layout="none"><Audio src={staticFile("sfx2/whoosh2.wav")} volume={0.5} /></Sequence>
      <Sequence from={46} durationInFrames={40} layout="none"><Audio src={staticFile("sfx2/ding2.wav")} volume={0.5} /></Sequence>
    </AbsoluteFill>
  );
};

/** Small corner watermark shown during the reel (top-left, below Instagram's top bar). */
export const Watermark2: React.FC<{ opacity?: number; top?: number }> = ({ opacity = 0.92, top = 230 }) => {
  return (
    <div style={{ position: "absolute", left: 40, top, opacity, background: "rgba(255,253,246,0.85)", borderRadius: 999, padding: "8px 22px 8px 10px", border: `3px solid ${B.ink}`, display: "flex", alignItems: "center", gap: 10, fontFamily: "'Baloo 2', sans-serif" }}>
      <IconB size={64} />
      <span style={{ fontSize: 38, fontWeight: 800, letterSpacing: -0.5, paddingTop: 4 }}><span style={{ color: B.ink }}>sujhaav</span><span style={{ color: B.coral }}>sakha</span></span>
    </div>
  );
};
