// Episode 1 cover ideas (round 2): 6 different layouts, all key content inside the middle 1080×1440 grid crop (y 240–1680).
import { Clock6, Bench6, Akhbaar6, Radio6, Token6, Chai6, GoneHeads6, Kamaai6 } from "../episodes2/ep006_2/props";
import { SareeStand5, PriceTag5, Bill5 } from "../episodes2/ep005_2/props";
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "@fontsource/baloo-2/800.css";
import { Lockup2, BRAND2 } from "./Logo2";
import { Person2, Mood2 } from "../characters2/Person2";
import { castLook2 } from "../characters2/cast2";
import { paletteFor2 } from "../src2/palettes2";
import { Kulhad2, Glass2 } from "../src2/props2";
import { CoverTemplate2, COVER_EP001 } from "./CoverTemplate2";

const B = BRAND2;
const P = paletteFor2("food");
const FONT = "'Baloo 2', sans-serif";
const outline = (c: string, w = 5) => [[-w, -w], [w, -w], [-w, w], [w, w], [0, -w - 1], [0, w + 1], [-w - 1, 0], [w + 1, 0]].map(([x, y]) => `${x}px ${y}px 0 ${c}`).join(", ") + `, 0 ${w + 6}px 0 ${c}`;

const BG: React.FC<{ id: string }> = ({ id }) => <Img src={staticFile(`backgrounds2/rendered/${id}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />;
const Big: React.FC<{ size: number; color: string; children: React.ReactNode; stroke?: string; style?: React.CSSProperties }> = ({ size, color, children, stroke = B.ink, style }) => (
  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color, lineHeight: 0.98, letterSpacing: -2, textShadow: outline(stroke, size > 150 ? 6 : 4), ...style }}>{children}</div>
);
const Ramesh: React.FC<{ x: number; bottom: number; h: number; mood: Mood2; flip?: boolean }> = ({ x, bottom, h, mood, flip }) => (
  <div style={{ position: "absolute", left: x, bottom }}><Person2 look={castLook2("chaiwala", P)} palette={P} height={h} mood={mood} flip={flip} /></div>
);
const Logo: React.FC<{ top?: number; w?: number }> = ({ top = 250, w = 420 }) => <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center" }}><div style={{ background: "rgba(255,244,220,0.92)", borderRadius: 999, padding: "8px 26px", border: `4px solid ${B.ink}` }}><Lockup2 width={w} /></div></div>;
const Tag: React.FC<{ bg: string; color?: string; size?: number; rot?: number; children: React.ReactNode }> = ({ bg, color = "#FFFFFF", size = 60, rot = 0, children }) => (
  <div style={{ display: "inline-block", transform: `rotate(${rot}deg)`, background: bg, color, border: `5px solid ${B.ink}`, borderRadius: 24, padding: "8px 30px 0", fontFamily: FONT, fontWeight: 800, fontSize: size, boxShadow: "0 10px 0 rgba(61,51,85,0.25)" }}>{children}</div>
);

// 1 · Classic brand template (cream rays, character circle)
export const CoverA: React.FC = () => <CoverTemplate2 {...COVER_EP001} />;

// 2 · Real stall scene, worried Ramesh, pain + number
export const CoverB: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep001-chai-back-old" />
    <Ramesh x={240} bottom={330} h={900} mood="worried" />
    <BG id="ep001-chai-front" />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,244,220,0.95) 0%, rgba(255,244,220,0.85) 30%, rgba(255,244,220,0) 46%)" }} />
    <Logo />
    <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center" }}>
      <Big size={110} color={B.ink} stroke="#FFF4DC">12 saal chai bechi…</Big>
      <Big size={190} color={B.coral}>₹300 roz?</Big>
    </div>
    <div style={{ position: "absolute", top: 1180, left: 640 }}><Tag bg={B.clay} size={54} rot={-6}>😩 Kya galti?</Tag></div>
  </AbsoluteFill>
);

// 3 · Before / after split: glass ₹10 vs kulhad ₹20
export const CoverC: React.FC = () => (
  <AbsoluteFill style={{ background: B.cream }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: "linear-gradient(180deg,#D9D4CC,#BEB7AD)" }} />
    <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, background: `linear-gradient(180deg,${B.yellow},${B.coral})` }} />
    <div style={{ position: "absolute", left: 532, top: 0, width: 16, height: 1920, background: B.ink }} />
    <Logo />
    <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center" }}>
      <Big size={130} color="#FFFFFF">WAHI CHAI</Big>
      <Big size={170} color={B.yellow}>5× MUNAFA</Big>
    </div>
    <div style={{ position: "absolute", top: 720, left: 0, width: 540, textAlign: "center" }}>
      <Tag bg="#8E8A84" size={56}>PEHLE</Tag>
      <div style={{ marginTop: 30, display: "flex", justifyContent: "center" }}><Glass2 size={230} /></div>
      <Big size={110} color="#FFFFFF">₹10</Big>
      <Big size={64} color="#FFFFFF">₹300/din</Big>
    </div>
    <div style={{ position: "absolute", top: 720, left: 540, width: 540, textAlign: "center" }}>
      <Tag bg={B.teal} size={56}>AB</Tag>
      <div style={{ marginTop: 30, display: "flex", justifyContent: "center" }}><Kulhad2 size={230} /></div>
      <Big size={110} color="#FFFFFF">₹20</Big>
      <Big size={64} color="#FFFFFF">₹1500/din</Big>
    </div>
    <Ramesh x={350} bottom={250} h={520} mood="excited" />
  </AbsoluteFill>
);

// 4 · Big number jump
export const CoverD: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep001-chai-back-new" />
    <Ramesh x={300} bottom={330} h={880} mood="excited" />
    <BG id="ep001-chai-front" />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,244,220,0.97) 0%, rgba(255,244,220,0.97) 38%, rgba(255,244,220,0) 50%)" }} />
    <Logo />
    <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center" }}>
      <Big size={96} color={B.ink} stroke="#FFF4DC">Roz ka munafa</Big>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
        <Big size={150} color="#9A948C" style={{ textDecoration: "line-through", textDecorationThickness: 14 }}>₹300</Big>
        <Big size={120} color={B.ink} stroke="#FFF4DC">➜</Big>
        <Big size={170} color={B.coral}>₹1500</Big>
      </div>
    </div>
    <div style={{ position: "absolute", top: 1230, left: 60 }}><Tag bg={B.teal} size={54} rot={-5}>☕ Chai wahi!</Tag></div>
  </AbsoluteFill>
);

// 5 · Cafe vs thela question
export const CoverE: React.FC = () => (
  <AbsoluteFill style={{ background: B.cream }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 960, overflow: "hidden" }}><div style={{ position: "absolute", top: -230 }}><BG id="ep001-cafe" /></div></div>
    <div style={{ position: "absolute", left: 0, top: 960, width: 1080, height: 960, overflow: "hidden" }}><div style={{ position: "absolute", top: -480 }}><BG id="ep001-chai-back-old" /></div></div>
    <div style={{ position: "absolute", left: 0, top: 950, width: 1080, height: 20, background: B.ink }} />
    <Logo />
    <div style={{ position: "absolute", top: 720, left: 60 }}><Tag bg="#2C2640" size={60} rot={-4}>Cafe ₹60 · lambi line 👥👥</Tag></div>
    <div style={{ position: "absolute", top: 860, left: 0, right: 0, display: "flex", justifyContent: "center" }}><div style={{ width: 210, height: 210, borderRadius: "50%", background: B.coral, border: `8px solid ${B.ink}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Big size={110} color="#FFFFFF">VS</Big></div></div>
    <div style={{ position: "absolute", top: 1270, left: 40 }}><Tag bg={B.teal} size={56} rot={3}>Ramesh ₹10 · khaali 🪑</Tag></div>
    <Ramesh x={640} bottom={250} h={560} mood="surprised" />
    <div style={{ position: "absolute", top: 1430, left: 60, width: 560 }}><Big size={110} color={B.coral}>Aisa kyun?</Big></div>
  </AbsoluteFill>
);

// 6 · Hero kulhad + secret
export const CoverF: React.FC = () => (
  <AbsoluteFill>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill={B.teal} />
      {Array.from({ length: 18 }).map((_, i) => { const a1 = (i * 20 * Math.PI) / 180, a2 = ((i * 20 + 10) * Math.PI) / 180; return <path key={i} d={`M 540 1000 L ${540 + Math.cos(a1) * 2200} ${1000 + Math.sin(a1) * 2200} L ${540 + Math.cos(a2) * 2200} ${1000 + Math.sin(a2) * 2200} Z`} fill={B.tealDeep} opacity={0.5} />; })}
    </svg>
    <Logo />
    <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center" }}>
      <Big size={120} color="#FFFFFF">Ek ₹3 ka kulhad…</Big>
      <Big size={138} color={B.yellow}>kamaai 5 GUNA!</Big>
    </div>
    <div style={{ position: "absolute", top: 760, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ width: 560, height: 560, borderRadius: "50%", background: B.cream, border: `8px solid ${B.ink}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Kulhad2 size={380} /></div>
    </div>
    <Ramesh x={620} bottom={260} h={560} mood="excited" flip />
    <div style={{ position: "absolute", top: 1360, left: 70 }}><Tag bg={B.coral} size={60} rot={-5}>Kaise? 🤔</Tag></div>
  </AbsoluteFill>
);

export const COVER_IDEAS_EP001: { name: string; C: React.FC }[] = [
  { name: "1 · Classic (current style)", C: CoverA },
  { name: "2 · Thele ka dard", C: CoverB },
  { name: "3 · Pehle vs Ab", C: CoverC },
  { name: "4 · ₹300 ➜ ₹1500", C: CoverD },
  { name: "5 · Cafe vs Ramesh", C: CoverE },
  { name: "6 · ₹3 ka kulhad", C: CoverF },
];

const S = 0.34;
/** Review sheet: each cover with a dashed box showing the profile-grid crop (middle 1080×1440). */
export const CoverIdeasSheet2: React.FC = () => (
  <AbsoluteFill style={{ background: "#F2EFE8", fontFamily: FONT, padding: "24px 20px" }}>
    <div style={{ fontSize: 40, fontWeight: 800, color: B.ink, textAlign: "center" }}>Episode 1 · cover options (dashed box = profile grid crop)</div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 24, marginTop: 16 }}>
      {COVER_IDEAS_EP001.map(({ name, C }) => (
        <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ position: "relative", width: 1080 * S, height: 1920 * S, borderRadius: 22, overflow: "hidden", boxShadow: "0 6px 18px rgba(0,0,0,0.15)" }}>
            <div style={{ width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: "top left", position: "relative" }}><C /></div>
            <div style={{ position: "absolute", left: 3, right: 3, top: 240 * S, height: 1440 * S, border: "4px dashed rgba(255,255,255,0.9)", outline: "2px dashed rgba(61,51,85,0.6)" }} />
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, color: B.ink, marginTop: 8 }}>{name}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

// ---------- Series cover format (chosen from Ep1 option 6): teal sunburst, logo, 2-line hook, hero object in a cream circle, owner, "Kaise?" tag ----------
export const HeroCover2: React.FC<{ line1: string; line2: string; hero: React.ReactNode; cast: string; mood?: Mood2; tag?: string; line2Size?: number; category?: "food" | "lifestyle" | "retail" | "services" | "education"; charX?: number; flip?: boolean; heroShift?: number }> = ({ line1, line2, hero, cast, mood = "excited", tag = "Kaise? 🤔", line2Size = 138, category = "food", charX = 620, flip = true, heroShift = 0 }) => {
  const PP = paletteFor2(category);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect width={1080} height={1920} fill={B.teal} />
        {Array.from({ length: 18 }).map((_, i) => { const a1 = (i * 20 * Math.PI) / 180, a2 = ((i * 20 + 10) * Math.PI) / 180; return <path key={i} d={`M 540 1000 L ${540 + Math.cos(a1) * 2200} ${1000 + Math.sin(a1) * 2200} L ${540 + Math.cos(a2) * 2200} ${1000 + Math.sin(a2) * 2200} Z`} fill={B.tealDeep} opacity={0.5} />; })}
      </svg>
      <Logo />
      <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center" }}>
        <Big size={120} color="#FFFFFF">{line1}</Big>
        <Big size={line2Size} color={B.yellow}>{line2}</Big>
      </div>
      <div style={{ position: "absolute", top: 760, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ width: 560, height: 560, borderRadius: "50%", background: B.cream, border: `8px solid ${B.ink}`, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ transform: `translateX(${heroShift}px)` }}>{hero}</div></div>
      </div>
      <div style={{ position: "absolute", left: charX, bottom: 260 }}><Person2 look={castLook2(cast, PP)} palette={PP} height={560} mood={mood} flip={flip} /></div>
      <div style={{ position: "absolute", top: 1360, left: 70 }}><Tag bg={B.coral} size={60} rot={-5}>{tag}</Tag></div>
    </AbsoluteFill>
  );
};

/** Ep2 hero: Bunty's car-wash price board with the new middle option starred. */
const PriceBoard2: React.FC = () => {
  const row = (name: string, price: string, hot = false) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, padding: "10px 18px 4px", borderRadius: 16, background: hot ? B.yellow : "transparent", border: hot ? `5px solid ${B.ink}` : "5px solid transparent", transform: hot ? "scale(1.08)" : "none", fontFamily: FONT, fontWeight: 800, color: B.ink }}>
      <span style={{ fontSize: 38, lineHeight: 1 }}>{name}{hot && <div style={{ fontSize: 26, color: B.clayDeep, marginTop: 4, whiteSpace: "nowrap" }}>⭐ Sabse popular</div>}</span><span style={{ fontSize: 50, color: hot ? B.ink : B.clay }}>{price}</span>
    </div>
  );
  return (
    <div style={{ width: 400, position: "relative" }}>
      <div style={{ background: "#2E86DE", color: "#FFFFFF", fontFamily: FONT, fontWeight: 800, fontSize: 40, textAlign: "center", borderRadius: "18px 18px 0 0", border: `5px solid ${B.ink}`, padding: "8px 0 2px" }}>🚿 CAR WASH</div>
      <div style={{ background: "#FFFFFF", border: `5px solid ${B.ink}`, borderTop: "none", borderRadius: "0 0 18px 18px", padding: "14px 10px", display: "flex", flexDirection: "column", gap: 12 }}>
        {row("Wash", "₹300")}
        {row("Wash + Interior", "₹700", true)}
        {row("Full Detailing", "₹1500")}
      </div>
    </div>
  );
};

export const CoverEp002: React.FC = () => (
  <HeroCover2 line1="Board pe ek line…" line2="₹6,000 roz zyada!" line2Size={128} hero={<PriceBoard2 />} cast="carwash" category="services" charX={720} flip={false} heroShift={-36} />
);

/** Ep2 hook options (original kept as A). */
export const COVER_EP002_HOOKS: { name: string; line1: string; line2: string; size: number }[] = [
  { name: "A · Original", line1: "Ek teesra option…", line2: "+₹6,000 roz!", size: 160 },
  { name: "B · Ek line", line1: "Board pe ek line…", line2: "₹6,000 roz zyada!", size: 128 },
  { name: "C · Dard se jeet", line1: "Pehle sirf dhool…", line2: "ab ₹6,000 roz!", size: 150 },
  { name: "D · Number jump", line1: "Roz ki kamaai", line2: "₹12,500 ➜ ₹18,500", size: 112 },
];
const PB = () => { const C = CoverEp002Hero; return <C />; };
export const CoverEp002Hero: React.FC = () => <PriceBoard2 />;
export const CoverEp002HooksSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#F2EFE8", fontFamily: FONT, padding: "24px 20px" }}>
    <div style={{ fontSize: 40, fontWeight: 800, color: B.ink, textAlign: "center" }}>Episode 2 · cover hook options</div>
    <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 16 }}>
      {COVER_EP002_HOOKS.map((h) => (
        <div key={h.name} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 1080 * 0.3, height: 1920 * 0.3, borderRadius: 20, overflow: "hidden", boxShadow: "0 6px 18px rgba(0,0,0,0.15)" }}>
            <div style={{ width: 1080, height: 1920, transform: "scale(0.3)", transformOrigin: "top left", position: "relative" }}>
              <HeroCover2 line1={h.line1} line2={h.line2} line2Size={h.size} hero={<PB />} cast="carwash" category="services" charX={720} flip={false} heroShift={-36} />
            </div>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: B.ink, marginTop: 8 }}>{h.name}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

/** Ep3 hero: phone with a photo of a checked copy and the nightly message to parents. */
const CopyPhone3: React.FC = () => (
  <div style={{ width: 300, height: 470, background: "#2C2640", borderRadius: 40, border: `6px solid ${B.ink}`, padding: 12, boxSizing: "border-box" }}>
    <div style={{ width: "100%", height: "100%", background: "#E7F5E1", borderRadius: 28, overflow: "hidden", fontFamily: FONT, fontWeight: 800, color: B.ink }}>
      <div style={{ background: "#2E8C83", color: "#FFFFFF", fontSize: 24, padding: "10px 14px 4px" }}>👩‍🏫 Sangeeta Ma'am</div>
      <div style={{ margin: "12px 12px 8px", background: "#FFFFFF", borderRadius: 14, border: `3px solid ${B.ink}`, padding: 10, height: 190, boxSizing: "border-box", backgroundImage: "repeating-linear-gradient(0deg, transparent 0 26px, #BFD7F0 26px 28px)" }}>
        {["12 × 4 = 48", "LCM (6, 8) = 24", "3/4 + 1/4 = 1"].map((t, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#2F4A7A", lineHeight: "36px" }}><span>{t}</span><span style={{ color: "#D7263D", fontSize: 28 }}>✓</span></div>
        ))}
        <div style={{ textAlign: "right", color: "#D7263D", fontSize: 30, marginTop: 2 }}>17/20 ⭐</div>
      </div>
      <div style={{ margin: "0 12px", background: "#DCF8C6", borderRadius: 14, border: `3px solid ${B.ink}`, padding: "8px 10px 4px", fontSize: 22, lineHeight: 1.15 }}>Aaj 20 sawaal, Riya ke 17 sahi. Kal LCM. ✅</div>
    </div>
  </div>
);
export const CoverEp003: React.FC = () => (
  <HeroCover2 line1="Mehnat nahi…" line2="saboot chahiye!" line2Size={140} hero={<CopyPhone3 />} cast="sangeeta" category="education" charX={680} heroShift={-50} />
);

/** Ep3 alt heroes */
const ProgressCard3: React.FC = () => (
  <div style={{ width: 360, background: "#FFFFFF", border: `6px solid ${B.ink}`, borderRadius: 22, overflow: "hidden", fontFamily: FONT, fontWeight: 800, color: B.ink, transform: "rotate(-4deg)" }}>
    <div style={{ background: B.coral, color: "#FFFFFF", fontSize: 34, textAlign: "center", padding: "10px 0 4px" }}>📋 Progress Card</div>
    <div style={{ padding: "12px 20px", fontSize: 28, lineHeight: 1.55 }}>
      <div>Riya · Class 5</div>
      {[["Maths", "17/20", "⬆"], ["LCM", "✓", "⭐"], ["Homework", "6/6", "✅"]].map(([a, b, c]) => (
        <div key={a} style={{ display: "flex", justifyContent: "space-between", borderTop: "3px dashed #E5DCC8" }}><span>{a}</span><span style={{ color: "#2E8C83" }}>{b} {c}</span></div>
      ))}
    </div>
  </div>
);
const RedPenCopy3: React.FC = () => (
  <div style={{ position: "relative", width: 360, height: 300 }}>
    <div style={{ position: "absolute", inset: 0, background: "#FFFFFF", border: `6px solid ${B.ink}`, borderRadius: 14, backgroundImage: "repeating-linear-gradient(0deg, transparent 0 34px, #BFD7F0 34px 37px)", transform: "rotate(-5deg)" }} />
    <div style={{ position: "absolute", left: 30, top: 40, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#2F4A7A", lineHeight: "37px", transform: "rotate(-5deg)" }}>12 × 4 = 48 <span style={{ color: "#D7263D" }}>✓</span><br />LCM = 24 <span style={{ color: "#D7263D" }}>✓</span><br />3/4 + 1/4 = 1 <span style={{ color: "#D7263D" }}>✓</span></div>
    <div style={{ position: "absolute", right: 10, bottom: 20, fontFamily: FONT, fontWeight: 800, fontSize: 64, color: "#D7263D", transform: "rotate(-12deg)" }}>12 AM 🌙</div>
  </div>
);

type HookOpt = { name: string; line1: string; line2: string; size: number; hero: "phone" | "card" | "copy"; tag?: string; mood?: Mood2 };
export const COVER_EP003_HOOKS: HookOpt[] = [
  { name: "A · Original", line1: "Roz ek photo…", line2: "10 mein se 9 ruke!", size: 124, hero: "phone" },
  { name: "B · Dard", line1: "Marks achhe…", line2: "phir bhi bachche gaye!", size: 104, hero: "copy", tag: "Kyun? 🤔", mood: "sad" },
  { name: "C · Raaz", line1: "Padhai utni hi…", line2: "phir bhi sab ruke!", size: 128, hero: "card" },
  { name: "D · Saboot", line1: "Mehnat nahi…", line2: "saboot chahiye!", size: 140, hero: "phone" },
  { name: "E · Wapsi", line1: "Jo papa gaye the…", line2: "wahi wapas aaye!", size: 132, hero: "card" },
  { name: "F · Raat 12 baje", line1: "Raat 12 baje tak…", line2: "mehnat dikhi nahi!", size: 124, hero: "copy", tag: "Phir? 🤔", mood: "sad" },
];
const hero3 = (h: HookOpt["hero"]) => h === "phone" ? <CopyPhone3 /> : h === "card" ? <ProgressCard3 /> : <RedPenCopy3 />;
export const CoverEp003Opt: React.FC<{ i: number }> = ({ i }) => { const h = COVER_EP003_HOOKS[i]; return <HeroCover2 line1={h.line1} line2={h.line2} line2Size={h.size} hero={hero3(h.hero)} cast="sangeeta" category="education" charX={680} heroShift={h.hero === "phone" ? -50 : -40} tag={h.tag} mood={h.mood ?? "excited"} />; };
export const CoverEp003HooksSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#F2EFE8", fontFamily: FONT, padding: "24px 20px" }}>
    <div style={{ fontSize: 40, fontWeight: 800, color: B.ink, textAlign: "center" }}>Episode 3 · cover options</div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, marginTop: 16 }}>
      {COVER_EP003_HOOKS.map((h, i) => (
        <div key={h.name} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 324, height: 576, borderRadius: 20, overflow: "hidden", boxShadow: "0 6px 18px rgba(0,0,0,0.15)" }}>
            <div style={{ width: 1080, height: 1920, transform: "scale(0.3)", transformOrigin: "top left", position: "relative" }}><CoverEp003Opt i={i} /></div>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: B.ink, marginTop: 8 }}>{h.name}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

// ---------- Episode 4: Gupta ji's dhaba, 1-star review ----------
const Stars4: React.FC<{ n: number; size?: number }> = ({ n, size = 44 }) => (
  <span style={{ fontSize: size, letterSpacing: 2 }}>{Array.from({ length: 5 }).map((_, i) => <span key={i} style={{ color: i < n ? "#F5B400" : "#D8D2C4" }}>★</span>)}</span>
);
/** Phone with the 1-star review and Gupta ji's reply. */
const ReviewPhone4: React.FC = () => (
  <div style={{ width: 320, height: 480, background: "#2C2640", borderRadius: 40, border: `6px solid ${B.ink}`, padding: 12, boxSizing: "border-box" }}>
    <div style={{ width: "100%", height: "100%", background: "#FFFFFF", borderRadius: 28, overflow: "hidden", fontFamily: FONT, fontWeight: 800, color: B.ink, padding: 14, boxSizing: "border-box" }}>
      <div style={{ fontSize: 24, color: "#888" }}>Reviews</div>
      <div style={{ marginTop: 8, borderRadius: 14, border: "3px solid #EEE", padding: 10 }}>
        <Stars4 n={1} size={36} />
        <div style={{ fontSize: 26, lineHeight: 1.15 }}>"Roti kachchi thi." 😠</div>
      </div>
      <div style={{ marginTop: 12, borderRadius: 14, background: "#E7F5E1", border: `3px solid #2E8C83`, padding: 10, fontSize: 22, lineHeight: 1.2 }}>
        <div style={{ color: "#2E8C83", fontSize: 20 }}>↳ Owner ka jawab</div>
        "Aap sahi ho beta. Galti humari hai. Agli baar khana humari taraf se." 🙏
      </div>
    </div>
  </div>
);
/** Rating jump 3.4 → 4.6 card. */
const Rating4: React.FC = () => (
  <div style={{ fontFamily: FONT, fontWeight: 800, color: B.ink, textAlign: "center" }}>
    <div style={{ fontSize: 34 }}>Google Rating</div>
    <div style={{ display: "flex", alignItems: "center", gap: 18, justifyContent: "center" }}>
      <div><div style={{ fontSize: 80, color: "#999", textDecoration: "line-through", textDecorationColor: "#D7263D", textDecorationThickness: 8 }}>3.4</div><Stars4 n={3} size={30} /></div>
      <div style={{ fontSize: 70, color: B.coral }}>➜</div>
      <div><div style={{ fontSize: 110, color: "#2E8C83" }}>4.6</div><Stars4 n={5} size={30} /></div>
    </div>
  </div>
);
/** Big single-star review sticker. */
const OneStar4: React.FC = () => (
  <div style={{ fontFamily: FONT, fontWeight: 800, color: B.ink, textAlign: "center", transform: "rotate(-5deg)" }}>
    <div style={{ fontSize: 230, color: "#F5B400", lineHeight: 0.9, textShadow: `0 0 0 ${B.ink}, 6px 6px 0 ${B.ink}` }}>★</div>
    <div style={{ background: "#FFFFFF", border: `5px solid ${B.ink}`, borderRadius: 18, padding: "8px 18px 2px", fontSize: 38, marginTop: 6 }}>"Roti kachchi thi." 😠</div>
  </div>
);
type Hook4 = { name: string; line1: string; line2: string; size: number; hero: "phone" | "rating" | "star"; tag?: string; mood?: Mood2 };
export const COVER_EP004_HOOKS: Hook4[] = [
  { name: "A · 1-star ne bachaya", line1: "1-star review ne…", line2: "dhaba bacha liya!", size: 132, hero: "star" },
  { name: "B · Jawab", line1: "Ek jawab ne…", line2: "80 naye grahak!", size: 140, hero: "phone" },
  { name: "C · Rating jump", line1: "Bura review aaya…", line2: "rating 3.4 ➜ 4.6!", size: 124, hero: "rating" },
  { name: "D · Galti maani", line1: "Galti maani…", line2: "bikri dugni!", size: 160, hero: "phone" },
  { name: "E · Delete nahi", line1: "Delete nahi kiya…", line2: "bikri dugni ho gayi!", size: 116, hero: "star" },
  { name: "F · Zameen", line1: "Zameen bechni thi…", line2: "1 review ne bachaya!", size: 116, hero: "rating", tag: "Kaise? 🤔" },
];
const hero4 = (h: Hook4["hero"]) => h === "phone" ? <ReviewPhone4 /> : h === "rating" ? <Rating4 /> : <OneStar4 />;
export const CoverEp004Opt: React.FC<{ i: number }> = ({ i }) => { const h = COVER_EP004_HOOKS[i]; return <HeroCover2 line1={h.line1} line2={h.line2} line2Size={h.size} hero={hero4(h.hero)} cast="gupta-dhaba" category="food" charX={700} flip={false} heroShift={h.hero === "phone" ? -50 : -30} tag={h.tag} mood={h.mood ?? "excited"} />; };
export const CoverEp004HooksSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#F2EFE8", fontFamily: FONT, padding: "24px 20px" }}>
    <div style={{ fontSize: 40, fontWeight: 800, color: B.ink, textAlign: "center" }}>Episode 4 · cover options</div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, marginTop: 16 }}>
      {COVER_EP004_HOOKS.map((h, i) => (
        <div key={h.name} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 324, height: 576, borderRadius: 20, overflow: "hidden", boxShadow: "0 6px 18px rgba(0,0,0,0.15)" }}>
            <div style={{ width: 1080, height: 1920, transform: "scale(0.3)", transformOrigin: "top left", position: "relative" }}><CoverEp004Opt i={i} /></div>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: B.ink, marginTop: 8 }}>{h.name}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

// ---------- Episode 5: Seema's saree shop, Anchoring ----------
const SareeAnchor5: React.FC = () => (
  <div style={{ position: "relative", width: 380, height: 440, display: "flex", justifyContent: "center" }}>
    <SareeStand5 width={250} glow />
    <div style={{ position: "absolute", right: -10, top: 40 }}><PriceTag5 price="₹25,000" size={46} rot={10} bg={B.yellow} /></div>
  </div>
);
const Sasti5: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
    <PriceTag5 price="₹25,000" size={52} rot={-6} />
    <div style={{ fontSize: 60, color: B.coral, lineHeight: 0.6 }}>⬇</div>
    <div style={{ position: "relative" }}><PriceTag5 price="₹6,000" size={70} rot={4} bg={B.yellow} />
      <div style={{ position: "absolute", right: -60, top: -40, background: "#2E9E6E", color: "#FFF", fontFamily: FONT, fontWeight: 800, fontSize: 30, borderRadius: 999, padding: "4px 16px 0", border: `4px solid ${B.ink}`, transform: "rotate(12deg)", whiteSpace: "nowrap" }}>"Sasti hai!"</div></div>
  </div>
);
const BillJump5: React.FC = () => <Bill5 width={380} from="₹4,000" to="₹7,500" />;
type Hook5 = { name: string; line1: string; line2: string; size: number; hero: "saree" | "sasti" | "bill"; tag?: string };
export const COVER_EP005_HOOKS: Hook5[] = [
  { name: "A · Bikti nahi", line1: "Jo saree bikti nahi…", line2: "bikri dugni kar di!", size: 120, hero: "saree" },
  { name: "B · ₹25,000", line1: "₹25,000 ki saree…", line2: "bikri dugni kar di!", size: 120, hero: "saree" },
  { name: "C · Mehngi se sasti", line1: "\"Mehngi hai\" se…", line2: "\"Pack kar dijiye!\"", size: 116, hero: "sasti" },
  { name: "D · Daam wahi", line1: "Daam wahi rakha…", line2: "bikri dugni!", size: 160, hero: "sasti" },
  { name: "E · Bill jump", line1: "Har bill", line2: "₹4,000 ➜ ₹7,500", size: 120, hero: "bill" },
  { name: "F · Darwaze pe raaz", line1: "Darwaze pe saree…", line2: "aur bikri dugni!", size: 136, hero: "saree" },
];
const hero5 = (h: Hook5["hero"]) => h === "saree" ? <SareeAnchor5 /> : h === "sasti" ? <Sasti5 /> : <div style={{ transform: "scale(1.25)" }}><Bill5 width={380} from="₹4,000" to="₹7,500" /></div>;
export const CoverEp005Opt: React.FC<{ i: number }> = ({ i }) => { const h = COVER_EP005_HOOKS[i]; return <HeroCover2 line1={h.line1} line2={h.line2} line2Size={h.size} hero={hero5(h.hero)} cast="seema-saree" category="lifestyle" charX={700} flip={false} heroShift={-40} tag={h.tag} />; };
export const CoverEp005HooksSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#F2EFE8", fontFamily: FONT, padding: "24px 20px" }}>
    <div style={{ fontSize: 40, fontWeight: 800, color: B.ink, textAlign: "center" }}>Episode 5 · cover options</div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, marginTop: 16 }}>
      {COVER_EP005_HOOKS.map((h, i) => (
        <div key={h.name} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 324, height: 576, borderRadius: 20, overflow: "hidden", boxShadow: "0 6px 18px rgba(0,0,0,0.15)" }}>
            <div style={{ width: 1080, height: 1920, transform: "scale(0.3)", transformOrigin: "top left", position: "relative" }}><CoverEp005Opt i={i} /></div>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: B.ink, marginTop: 8 }}>{h.name}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

// ---------- Episode 6: Raju's salon, waiting time ----------
const EmptyBench6: React.FC = () => (
  <div style={{ position: "relative", width: 440, height: 360 }}>
    <div style={{ position: "absolute", left: 150, top: 0 }}><Clock6 size={140} min={40} hour={11} /></div>
    <Bench6 x={20} y={150} w={400} />
    <div style={{ position: "absolute", left: 120, top: 90, fontSize: 60 }}>💨</div>
  </div>
);
const Waiting6: React.FC = () => (
  <div style={{ position: "relative", width: 460, height: 380 }}>
    <div style={{ position: "absolute", left: 10, top: 20 }}><Akhbaar6 width={220} rot={-8} /></div>
    <div style={{ position: "absolute", left: 230, top: 0 }}><Radio6 size={190} /></div>
    <div style={{ position: "absolute", left: 60, top: 220 }}><Token6 n={3} width={150} rot={-6} /></div>
    <div style={{ position: "absolute", left: 270, top: 220 }}><Chai6 size={120} /></div>
  </div>
);
const Gone6: React.FC = () => <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, color: B.ink }}><div style={{ fontSize: 40, marginBottom: 10 }}>Har Sunday 😔</div><GoneHeads6 n={10} gone={10} size={80} /></div>;
type Hook6 = { name: string; line1: string; line2: string; size: number; hero: "bench" | "wait" | "gone" | "kamaai"; tag?: string };
export const COVER_EP006_HOOKS: Hook6[] = [
  { name: "A · Khaali bench", line1: "Ek khaali bench…", line2: "10 grahak gaye!", size: 150, hero: "bench", tag: "Kyun? 🤔" },
  { name: "B · Intezaar wahi", line1: "Intezaar wahi…", line2: "kamaai +40%!", size: 160, hero: "wait" },
  { name: "C · Jaldi ho gaya", line1: "\"Arey Raju…", line2: "aaj toh jaldi ho gaya!\"", size: 104, hero: "wait" },
  { name: "D · Har Sunday", line1: "Har Sunday…", line2: "10 grahak laut jaate!", size: 116, hero: "gone", tag: "Phir? 🤔" },
  { name: "E · ₹5 ka jugaad", line1: "₹5 ka jugaad…", line2: "line ruk gayi!", size: 150, hero: "wait" },
  { name: "F · Tez nahi", line1: "Tez nahi kaata…", line2: "phir bhi sab ruke!", size: 128, hero: "kamaai" },
];
const hero6 = (h: Hook6["hero"]) => h === "bench" ? <EmptyBench6 /> : h === "wait" ? <Waiting6 /> : h === "gone" ? <Gone6 /> : <div style={{ transform: "scale(1.0)" }}><Kamaai6 width={440} /></div>;
export const CoverEp006Opt: React.FC<{ i: number }> = ({ i }) => { const h = COVER_EP006_HOOKS[i]; return <HeroCover2 line1={h.line1} line2={h.line2} line2Size={h.size} hero={hero6(h.hero)} cast="raju-nai" category="lifestyle" charX={700} flip={false} heroShift={-30} tag={h.tag} />; };
export const CoverEp006HooksSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#F2EFE8", fontFamily: FONT, padding: "24px 20px" }}>
    <div style={{ fontSize: 40, fontWeight: 800, color: B.ink, textAlign: "center" }}>Episode 6 · cover options</div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, marginTop: 16 }}>
      {COVER_EP006_HOOKS.map((h, i) => (
        <div key={h.name} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 324, height: 576, borderRadius: 20, overflow: "hidden", boxShadow: "0 6px 18px rgba(0,0,0,0.15)" }}>
            <div style={{ width: 1080, height: 1920, transform: "scale(0.3)", transformOrigin: "top left", position: "relative" }}><CoverEp006Opt i={i} /></div>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: B.ink, marginTop: 8 }}>{h.name}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
