// Shows how the chosen logo (Option B) is used in reels: watermark, end card, cover.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Lockup2, IconB, BRAND2 } from "./Logo2";
import { Outro2, Watermark2 } from "./Outro2";
import { Person2 } from "../characters2/Person2";
import { castLook2 } from "../characters2/cast2";
import { paletteFor2 } from "../src2/palettes2";

const B = BRAND2;
const S = 0.42;
const Frame: React.FC<{ children: React.ReactNode; label: string; note: string }> = ({ children, label, note }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 1080 * S + 40 }}>
    <div style={{ width: 1080 * S, height: 1920 * S, borderRadius: 26, overflow: "hidden", boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}>
      <div style={{ width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: "top left", position: "relative" }}>{children}</div>
    </div>
    <div style={{ fontSize: 40, fontWeight: 800, color: B.ink, marginTop: 16 }}>{label}</div>
    <div style={{ fontSize: 24, color: "#6B5F55", textAlign: "center" }}>{note}</div>
  </div>
);

export const Cover2: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile("backgrounds2/rendered/ep001-chai-back-new.png")} style={{ position: "absolute", width: 1080, height: 1920 }} />
    <div style={{ position: "absolute", left: 300, bottom: 1920 - (1080 - 740 * (559 / 800) + 70) - 740 }}>
      <Person2 look={castLook2("chaiwala", paletteFor2("food"))} palette={paletteFor2("food")} height={740} mood="excited" />
    </div>
    <Img src={staticFile("backgrounds2/rendered/ep001-chai-front.png")} style={{ position: "absolute", width: 1080, height: 1920 }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,244,220,1) 0%, rgba(255,244,220,0.96) 31%, rgba(255,244,220,0) 37%)" }} />
    <div style={{ position: "absolute", top: 200, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Lockup2 width={600} /></div>
    <div style={{ position: "absolute", top: 330, left: 60, right: 60, textAlign: "center", fontFamily: "'Baloo 2', sans-serif", fontWeight: 800, color: B.ink, fontSize: 104, lineHeight: 1.0 }}>
      12 saal…<br />munafa sirf <span style={{ color: "#D7263D" }}>₹300</span>?
    </div>
    <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ background: B.yellow, border: `5px solid ${B.ink}`, borderRadius: 999, padding: "6px 34px 0", fontFamily: "'Baloo 2', sans-serif", fontWeight: 800, fontSize: 56, color: B.ink }}>Ep 1 · Chai ka jaadu ☕</div>
    </div>
  </AbsoluteFill>
);

export const BrandUsage2: React.FC = () => (
  <AbsoluteFill style={{ background: "#FAF7F0", fontFamily: "'Baloo 2', sans-serif", padding: "36px 40px" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}>
      <Lockup2 width={760} tagline />
    </div>
    <div style={{ display: "flex", justifyContent: "space-around", marginTop: 24 }}>
      <Frame label="1 · Watermark" note="Chhota logo + naam, poore reel mein top-left">
        <Img src={staticFile("brand2/mock-frame2.png")} style={{ position: "absolute", width: 1080, height: 1920 }} />
        <Watermark2 />
      </Frame>
      <Frame label="2 · End card (3 sec)" note="Logo pop + naam + Follow karo — har reel ke end mein">
        <div style={{ position: "absolute", inset: 0 }}><OutroStill /></div>
      </Frame>
      <Frame label="3 · Reel cover" note="Grid mein ek jaisa brand look">
        <Cover2 />
      </Frame>
    </div>
  </AbsoluteFill>
);

/** Final frame of the outro (all elements visible) for the usage sheet. */
const OutroStill: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 38%, #FFFDF6 0%, ${B.cream} 55%, ${B.creamDeep} 100%)`, alignItems: "center", fontFamily: "'Baloo 2', sans-serif" }}>
    <div style={{ marginTop: 430, filter: `drop-shadow(0 0 24px ${B.yellow})` }}><IconB size={480} /></div>
    <div style={{ marginTop: 30, fontSize: 150, fontWeight: 800, letterSpacing: -2 }}><span style={{ color: B.ink }}>sujhaav</span><span style={{ color: B.coral }}>sakha</span></div>
    <div style={{ fontSize: 56, fontWeight: 800, color: B.tealDeep, letterSpacing: 10 }}>BUSINESS KA DOST</div>
    <div style={{ marginTop: 60, background: B.teal, color: "#FFFFFF", border: `5px solid ${B.ink}`, borderRadius: 999, padding: "10px 46px 2px", fontSize: 64, fontWeight: 800 }}>➕ Follow karo</div>
  </AbsoluteFill>
);
