// Episode 6 · "Raju Ki Kursi" — Khaali Intezaar (David Maister, The Psychology of Waiting Lines, 1985)
// All animations are triggered by the exact spoken word (words2.json, hand-checked with the medium model).
// Voice says numbers in Hindi; captions show digits (10 grahak, 40 minute, ₹5, 40% …).
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/800.css";
import WORDS from "./words2.json";
import { Captions2, Word2 } from "../../src2/Captions2";
import { pop, fade, ease, blinkAt, msToF } from "../../src2/anim2";
import { Person2, Look2, Mood2 } from "../../characters2/Person2";
import { castLook2 } from "../../characters2/cast2";
import { Watermark2 } from "../../brand2/Outro2";
import { P6, INK, FONT, RED, GREEN, TEAL, GOLD, Clock6, Bench6, Chai6, Radio6, Akhbaar6, FilmiMag6, Token6, Kamaai6, BarberPole6 } from "./props";
import { ChairBack6, Reflection6 } from "./Chair6";

const words = WORDS as (Word2 & { dev: string })[];
const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
const F = (ms: number) => msToF(ms);
const paraStart = (p: number) => F(words.find((w) => w.para === p)!.startMs);
const find = (p: number, text: string, nth = 0) => {
  const ws = words.filter((w) => w.para === p && clean(w.text) === clean(text));
  const w = ws[nth] ?? ws[ws.length - 1];
  if (!w) throw new Error(`word not found: p${p} "${text}"`);
  return F(w.startMs);
};
const END = F(words[words.length - 1].endMs) + 30;
export const EP006_DURATION = END;

// ---------------- building blocks ----------------
const BG: React.FC<{ id: string; zoom?: number; origin?: string }> = ({ id, zoom = 1, origin = "50% 60%" }) => <Img src={staticFile(`backgrounds2/rendered/${id}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${zoom})`, transformOrigin: origin }} />;
const look = (id: string, extra: Partial<Look2> = {}): Look2 => ({ ...castLook2(id, P6), ...extra });
const RAJU = (extra: Partial<Look2> = {}) => look("raju-nai", extra);
const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>;
const Center: React.FC<{ y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, children, style }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", ...style }}>{children}</div>;
const Tint: React.FC<{ c: string; o?: number }> = ({ c, o = 1 }) => <AbsoluteFill style={{ background: c, opacity: o }} />;

/** Character on the floor (feet) or seated behind a bench (waist). Breathing + blinking; optional slide-in / walk-out; `closed` keeps eyes shut. */
const Who: React.FC<{ l: Look2; x: number; feet?: number; waist?: number; h?: number; mood?: Mood2; flip?: boolean; seed?: number; enter?: number; dir?: 1 | -1; leave?: number; leaveDir?: 1 | -1; closed?: boolean; shake?: number }> = ({ l, x, feet = 1650, waist, h = 800, mood = "happy", flip, seed = 0, enter, dir = 1, leave, leaveDir = 1, closed, shake }) => {
  const f = useCurrentFrame();
  const gap = h * (30 / 800);
  const bottom = waist !== undefined ? 1920 - (waist - h * (559 / 800)) - h : 1920 - feet - gap;
  let dx = 0, op = 1;
  if (enter !== undefined) { if (f < enter) return null; dx = (1 - ease(f, enter, enter + 14)) * 700 * dir; }
  if (leave !== undefined && f >= leave) { const k = ease(f, leave, leave + 24); dx += k * 620 * leaveDir; op = 1 - k * 0.9; }
  if (shake !== undefined && f >= shake && f < shake + 14) dx += Math.sin(f * 3) * 8;
  const breathe = 1 + Math.sin(f * 0.1 + seed) * 0.006;
  return (
    <div style={{ position: "absolute", left: x + dx, bottom, opacity: op, transformOrigin: "50% 100%", transform: `scaleY(${breathe})` }}>
      {waist === undefined && <div style={{ position: "absolute", left: h * 0.12, width: h * 0.26, bottom: gap - h * 0.018, height: h * 0.045, borderRadius: "50%", background: "rgba(40,30,20,0.25)" }} />}
      <Person2 look={l} palette={P6} height={h} mood={mood} flip={flip} blink={closed ? 1 : blinkAt(f, seed)} />
    </div>
  );
};
const Title: React.FC<{ at: number; y: number; size?: number; children: React.ReactNode }> = ({ at, y, size = 70, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = pop(f, at);
  return (
    <Center y={y} style={{ transform: `scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k) }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: P6.text, textAlign: "center", lineHeight: 1.08, padding: "10px 30px 2px", margin: "0 40px", background: "rgba(255,253,250,0.94)", border: `4px solid ${INK}`, borderRadius: 26, boxShadow: "0 10px 24px rgba(0,0,0,0.15)" }}>{children}</div>
    </Center>
  );
};
const Pill: React.FC<{ bg?: string; color?: string; size?: number; children: React.ReactNode }> = ({ bg = "#FFFFFF", color = P6.text, size = 46, children }) => (
  <div style={{ display: "inline-block", background: bg, color, border: `4px solid ${INK}`, borderRadius: 999, padding: "6px 26px 0", fontFamily: FONT, fontWeight: 800, fontSize: size, whiteSpace: "nowrap", boxShadow: "0 6px 14px rgba(0,0,0,0.12)" }}>{children}</div>
);
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 30, padding: "20px 30px", fontFamily: FONT, color: P6.text, boxShadow: "0 12px 28px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Bubble: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 40, padding: "18px 30px 12px", fontFamily: FONT, fontWeight: 800, fontSize: 48, color: P6.text, textAlign: "center", lineHeight: 1.15, boxShadow: "0 10px 24px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const PopIn: React.FC<{ at: number; x: number; y: number; rot?: number; origin?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, x, y, rot = 0, origin = "50% 50%", children, style }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return <At x={x} y={y} style={{ transform: `rotate(${rot}deg) scale(${pop(f, at)})`, transformOrigin: origin, ...style }}>{children}</At>;
};
const PopLayer: React.FC<{ at: number; origin?: string; children: React.ReactNode }> = ({ at, origin = "50% 30%", children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return <div style={{ position: "absolute", inset: 0, transform: `scale(${pop(f, at)})`, transformOrigin: origin }}>{children}</div>;
};
const Twinkle: React.FC<{ pts: [number, number][]; size?: number; from?: number }> = ({ pts, size = 60, from = 0 }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  return <>{pts.map(([x, y], i) => <At key={i} x={x} y={y} style={{ fontSize: size, opacity: 0.55 + 0.45 * Math.sin(f * 0.25 + i * 1.7), transform: `scale(${0.8 + 0.25 * Math.sin(f * 0.2 + i)})` }}>✨</At>)}</>;
};
const Bob: React.FC<{ x: number; y: number; size?: number; children: string; speed?: number; from?: number }> = ({ x, y, size = 70, children, speed = 0.2, from = 0 }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  return <At x={x} y={y + Math.sin(f * speed) * 10} style={{ fontSize: size, opacity: Math.min(1, (f - from) / 6) }}>{children}</At>;
};
const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: fade(f, 0, 8), overflow: "hidden" }}>{children}</AbsoluteFill>;
};
const Sfx: React.FC<{ at: number; name: string; vol?: number }> = ({ at, name, vol = 0.45 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={45} layout="none"><Audio src={staticFile(`sfx2/${name}.wav`)} volume={vol} /></Sequence>
);
const L = (from: number) => (t: number) => t - from;
const SpotBench: React.FC = () => <div style={{ position: "absolute", left: 0, top: 1080, width: 520, height: 560, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,240,160,0.75), rgba(255,240,160,0) 70%)" }} />;

// =====================================================================
// SCENES
// =====================================================================
// P0 · Hook
const S01: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const t10 = l(find(0, "10")), tL = l(find(0, "laut"));
  return (
    <Scene>
      <BG id="ep006-street" />
      <Who l={RAJU()} x={350} feet={1500} h={760} mood={f >= tL ? "worried" : "neutral"} seed={1} />
      <Who l={look("bike-bhaiya")} x={-60} feet={1690} h={780} mood="angry" flip seed={2} leave={tL} leaveDir={-1} />
      <Who l={look("college-boy")} x={720} feet={1700} h={760} mood="sad" seed={3} leave={tL + 4} leaveDir={1} />
      <Bob x={60} y={1240} from={tL}>💨</Bob><Bob x={960} y={1260} from={tL + 4}>💨</Bob>
      <Title at={t10} y={270} size={62}>Har <span style={{ color: P6.accent }}>Sunday</span>: <span style={{ color: RED }}>10 grahak</span><br />{f >= tL ? <>bina cutting laut gaye! ✂️❌</> : "…"}</Title>
      <Sfx at={t10} name="drum2" vol={0.6} /><Sfx at={tL} name="whoosh2" vol={0.4} />
    </Scene>
  );
};
const S02: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tD = l(find(0, "daam")), tK = l(find(0, "kaam")), tB = l(find(0, "bench"));
  return (
    <Scene>
      <BG id="ep006-saloon" />
      <ChairBack6 mirror={2} />
      <Tint c="rgba(40,30,60,1)" o={0.28 * ease(f, 0, 10)} />
      {f >= tB - 6 && <div style={{ opacity: ease(f, tB - 6, tB + 6) }}><SpotBench /></div>}
      <Bench6 x={30} y={1320} w={440} />
      <Who l={RAJU()} x={440} feet={1650} h={800} mood="worried" seed={1} />
      <PopIn at={tB} x={210} y={1180}><div style={{ fontSize: 110 }}>❓</div></PopIn>
      <PopIn at={tD} x={60} y={290} origin="0% 50%"><Pill size={46}>💰 Daam? ✅ theek</Pill></PopIn>
      <PopIn at={tK} x={60} y={390} origin="0% 50%"><Pill size={46}>✂️ Kaam? ✅ badhiya</Pill></PopIn>
      <Title at={tB} y={510} size={70}>Wajah… <span style={{ color: RED }}>ek khaali bench!</span> 🪑</Title>
      <Sfx at={tD} name="tick2" vol={0.4} /><Sfx at={tK} name="tick2" vol={0.4} /><Sfx at={tB} name="drum2" vol={0.55} />
    </Scene>
  );
};
// P1 · Pehle
const S03: React.FC<{ from: number }> = ({ from }) => {
  const l = L(from);
  const tH = l(find(1, "haath")), tM = l(find(1, "mohalla"));
  return (
    <Scene>
      <BG id="ep006-street" />
      <At x={110} y={740}><BarberPole6 height={300} /></At>
      <Who l={RAJU()} x={360} feet={1500} h={760} mood="happy" seed={1} />
      <Who l={look("chhotu-saloon")} x={680} feet={1510} h={660} mood="excited" flip seed={2} enter={4} dir={1} />
      <PopIn at={2} x={60} y={280} origin="0% 50%"><Pill bg={GOLD} size={42}>📍 Govind Nagar, Kanpur</Pill></PopIn>
      <PopIn at={tH} x={60} y={1080} origin="0% 0%"><Card style={{ fontSize: 36, fontWeight: 800, padding: "10px 20px", lineHeight: 1.2 }}>Haath saaf ✂️<br /><span style={{ opacity: 1 }}>Poora mohalla yahin 🏘️</span></Card></PopIn>
      <Twinkle pts={[[600, 900], [300, 1000]]} from={tM} size={50} />
      <Sfx at={2} name="whoosh2" vol={0.3} /><Sfx at={tH} name="pop2" /><Sfx at={tM} name="twinkle2" vol={0.35} />
    </Scene>
  );
};
const S04: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tLi = l(find(1, "lambi")), tR = l(find(1, "raju", 1)), tB = l(find(1, "bas"));
  return (
    <Scene>
      <BG id="ep006-saloon" />
      <Reflection6 mirror={2} l={look("tiwari-ji")} mood="neutral" />
      <ChairBack6 mirror={2} l={look("tiwari-ji")} />
      <At x={110} y={260}><Clock6 size={150} min={(f / 30) * 2} hour={11} /></At>
      <Who l={look("akhbaar-uncle", { prop: "none" })} x={-50} waist={1340} h={620} mood="neutral" seed={2} />
      <Who l={look("bike-bhaiya")} x={110} waist={1340} h={640} mood="worried" seed={3} />
      <Who l={look("college-boy", { prop: "none" })} x={260} waist={1340} h={620} mood="sad" seed={4} />
      <Bench6 x={10} y={1310} w={500} />
      <Who l={RAJU()} x={470} feet={1660} h={800} mood={f >= tB ? "worried" : "neutral"} seed={1} />
      <PopIn at={tLi} x={300} y={285} origin="0% 50%"><Pill bg={P6.highlight} size={44}>Sunday = lambi line 😩</Pill></PopIn>
      <PopLayer at={tR} origin="15% 30%"><Bubble style={{ left: 30, top: 520 }}>"Raju bhai,<br />kitni der?" ⏳</Bubble></PopLayer>
      <PopLayer at={tB} origin="70% 25%"><Bubble style={{ left: 560, top: 400, fontSize: 42 }}>"Bas… thodi der" 😅</Bubble></PopLayer>
      <Sfx at={tLi} name="meh2" vol={0.35} /><Sfx at={tR} name="pop2" /><Sfx at={tB} name="pop2" vol={0.35} />
    </Scene>
  );
};
const S05: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const t10 = l(find(1, "10")), tBa = l(find(1, "baad", 1)), tK = l(find(1, "kabhi"));
  const min = 2 + 10 * ease(f, t10, t10 + 18);
  return (
    <Scene>
      <BG id="ep006-saloon" />
      <Reflection6 mirror={2} l={look("tiwari-ji")} mood="neutral" />
      <ChairBack6 mirror={2} l={look("tiwari-ji")} />
      <At x={110} y={260}><Clock6 size={150} min={min} hour={11} /></At>
      <PopIn at={t10} x={270} y={300} origin="0% 50%"><Pill bg={RED} color="#FFFFFF" size={40}>+10 min</Pill></PopIn>
      <Who l={look("akhbaar-uncle", { prop: "none" })} x={-50} waist={1340} h={620} mood="sad" seed={2} />
      <Bench6 x={10} y={1310} w={320} />
      <Who l={look("bike-bhaiya")} x={250} feet={1700} h={800} mood="angry" flip seed={3} leave={tK} leaveDir={-1} />
      <Who l={RAJU()} x={540} feet={1660} h={760} mood={f >= tK ? "sad" : "worried"} seed={1} />
      <PopLayer at={tBa} origin="25% 30%"><Bubble style={{ left: 120, top: 560 }}>"Baad mein<br />aata hoon!" 🚶</Bubble></PopLayer>
      <Bob x={40} y={980} from={tBa}>👋</Bob>
      <Title at={tK} y={420} size={48}>…aur woh <span style={{ color: RED }}>kabhi nahi aata</span> 💔</Title>
      <Sfx at={t10} name="tick2" vol={0.5} /><Sfx at={tBa} name="pop2" /><Sfx at={tK} name="meh2" vol={0.45} />
    </Scene>
  );
};
const S06: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tJ = l(find(1, "jaldi")), tB = l(find(1, "bigad"));
  const fast = f >= tJ && f < tB;
  return (
    <Scene>
      <BG id="ep006-saloon" />
      <Reflection6 mirror={1} l={look("college-boy")} mood={f >= tB ? "angry" : "neutral"} />
      <ChairBack6 mirror={1} l={look("college-boy")} />
      {f >= tB && <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: ease(f, tB, tB + 6) }}><ellipse cx={600} cy={845} rx={30} ry={22} fill="#F2CDA8" stroke={INK} strokeWidth={3} /><ellipse cx={500} cy={870} rx={18} ry={14} fill="#F2CDA8" stroke={INK} strokeWidth={2.5} /></svg>}
      <Who l={RAJU()} x={90 + (fast ? Math.sin(f * 2.2) * 10 : 0)} feet={1660} h={800} mood={f >= tB ? "worried" : "neutral"} seed={1} />
      {fast && <><At x={420 + Math.sin(f * 2) * 30} y={720} style={{ fontSize: 60 }}>✂️</At><At x={620} y={760} style={{ fontSize: 80 }}>⚡</At></>}
      <PopIn at={tJ} x={60} y={290} origin="0% 50%"><Pill size={44}>Jaldi jaldi kaata… ✂️⚡</Pill></PopIn>
      <Title at={tB} y={400} size={60}>Cutting <span style={{ color: RED }}>bigad gayi!</span> 😬</Title>
      <PopIn at={tB + 6} x={800} y={1080}><div style={{ fontSize: 70 }}>😬</div></PopIn>
      <Sfx at={tJ} name="whoosh2" vol={0.4} /><Sfx at={tB} name="meh2" vol={0.5} />
    </Scene>
  );
};
// P2 · Turning point (bank)
const S07: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const t40 = l(find(2, "40")), tTo = l(find(2, "token")), tN = l(find(2, "number")), tTv = l(find(2, "tv"));
  return (
    <Scene>
      <BG id="ep006-bank" />
      <Who l={RAJU({ prop: "none" })} x={150} feet={1680} h={800} mood="neutral" seed={1} enter={0} dir={-1} />
      <At x={720} y={1180}><Clock6 size={170} min={40 * ease(f, t40, t40 + 24)} hour={12} rim={TEAL} /></At>
      <PopIn at={t40} x={690} y={1090}><Pill bg={P6.highlight} size={40}>⏱️ 40 minute</Pill></PopIn>
      <PopIn at={tTo} x={470} y={1170} rot={-8}><Token6 n={52} width={200} rot={0} /></PopIn>
      <PopIn at={tN} x={760} y={540}><Pill size={34}>🔢 Number</Pill></PopIn>
      <PopIn at={tTv} x={60} y={590}><Pill size={34}>📺 TV</Pill></PopIn>
      <Sfx at={2} name="whoosh2" vol={0.3} /><Sfx at={t40} name="tick2" vol={0.4} /><Sfx at={tTo} name="pop2" /><Sfx at={tN} name="ding2" vol={0.35} /><Sfx at={tTv} name="pop2" vol={0.35} />
    </Scene>
  );
};
const S08: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tI = l(find(2, "itni")), tP = l(find(2, "pata"));
  return (
    <Scene>
      <BG id="ep006-bank" />
      <Tint c="rgba(255,236,200,0.35)" />
      <Who l={RAJU({ prop: "none" })} x={260} feet={1680} h={840} mood={f >= tI ? "surprised" : "neutral"} seed={1} />
      <PopLayer at={tI} origin="40% 30%"><Bubble style={{ left: 120, top: 560, fontSize: 52 }}>"Itni der ho gayi?{f >= tP && <><br /><span style={{ color: P6.accent }}>Pata hi nahi chala!</span></>}" 😲</Bubble></PopLayer>
      <At x={760} y={1060}><Clock6 size={180} min={40} hour={12} rim={TEAL} /></At>
      <PopIn at={tP} x={100} y={1100}><div style={{ fontSize: 90 }}>❓</div></PopIn>
      <Sfx at={tI} name="pop2" /><Sfx at={tP} name="ding2" vol={0.45} />
    </Scene>
  );
};
// P3 · Concept
const S09: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tM = l(find(3, "maister")), tS = l(find(3, "samjhaaya"));
  return (
    <Scene>
      <BG id="ep006-concept" />
      <Center y={300 + (1 - ease(f, 0, 12)) * 120} style={{ opacity: ease(f, 0, 10) }}><Card style={{ textAlign: "center", padding: "20px 44px" }}>
        <div style={{ fontSize: 34, opacity: 0.7, fontWeight: 600 }}>Harvard Business School 🎓</div>
        <div style={{ fontSize: 76, fontWeight: 800, opacity: f >= tM ? 1 : 0.15 }}>David Maister</div>
        <div style={{ fontSize: 32, fontWeight: 800, color: P6.accent }}>"The Psychology of Waiting Lines" · 1985</div>
      </Card></Center>
      <PopIn at={tM} x={0} y={720} style={{ width: 1080, textAlign: "center", fontSize: 210 }}>⏳🧠</PopIn>
      <PopIn at={tS} x={0} y={1040} style={{ width: 1080, display: "flex", justifyContent: "center" }}><Pill bg={P6.highlight} size={48}>Intezaar ka asar 🕰️</Pill></PopIn>
      <Sfx at={2} name="ding2" vol={0.4} /><Sfx at={tM} name="pop2" /><Sfx at={tS} name="twinkle2" vol={0.35} />
    </Scene>
  );
};
const S10: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tH = l(find(3, "haath")), tG = l(find(3, "ghante")), tM = l(find(3, "mann")), tP = l(find(3, "pal"));
  return (
    <Scene>
      <BG id="ep006-concept" />
      <PopIn at={tH} x={50} y={300} origin="50% 0%"><Card style={{ width: 440, height: 760, textAlign: "center", background: "#F1EEF6", boxSizing: "border-box" }}>
        <div style={{ fontSize: 44, fontWeight: 800 }}>Haath khaali 🫥</div>
        <div style={{ margin: "30px auto 10px", width: 220 }}><Clock6 size={220} min={(f - tH) * 0.12} hour={3} rim="#8D99AE" /></div>
        <div style={{ fontSize: 64, fontWeight: 800, color: RED }}>10 min</div>
        <div style={{ fontSize: 40, fontWeight: 800, opacity: f >= tG ? 1 : 0 }}>= ghante jaise 😩</div>
      </Card></PopIn>
      <PopIn at={tM} x={590} y={300} origin="50% 0%"><Card style={{ width: 440, height: 760, textAlign: "center", background: "#E7FAF3", boxSizing: "border-box" }}>
        <div style={{ fontSize: 44, fontWeight: 800 }}>Mann laga 😊</div>
        <div style={{ margin: "30px auto 10px", width: 220 }}><Clock6 size={220} min={(f - tM) * 1.2} hour={3} rim={TEAL} /></div>
        <div style={{ fontSize: 64, fontWeight: 800, color: GREEN }}>10 min</div>
        <div style={{ fontSize: 40, fontWeight: 800, opacity: f >= tP ? 1 : 0 }}>= pal mein ⚡</div>
      </Card></PopIn>
      <PopIn at={tP + 6} x={0} y={1110} style={{ width: 1080, display: "flex", justifyContent: "center" }}><Pill size={46}>Ghadi wahi… ehsaas alag! 🕰️</Pill></PopIn>
      <Sfx at={tH} name="pop2" /><Sfx at={tG} name="meh2" vol={0.35} /><Sfx at={tM} name="pop2" /><Sfx at={tP} name="ding2" vol={0.45} />
    </Scene>
  );
};
const S11: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tK = l(find(3, "khaali", 1));
  return (
    <Scene>
      <BG id="ep006-concept" />
      <PopIn at={2} x={0} y={290} style={{ width: 1080, display: "flex", justifyContent: "center" }}><Card style={{ textAlign: "center", fontSize: 60, fontWeight: 800, lineHeight: 1.15 }}>Grahak intezaar se nahi…{f >= tK && <><br /><span style={{ color: P6.accent }}>khaali intezaar</span> se bhaagta hai 🏃</>}</Card></PopIn>
      <PopIn at={tK} x={120} y={760}><div style={{ width: 360, textAlign: "center" }}><div style={{ fontSize: 150 }}>🪑</div><Pill bg="#EDEDED" size={38}>Khaali = 🏃💨</Pill></div></PopIn>
      <PopIn at={tK + 8} x={600} y={760}><div style={{ width: 360, textAlign: "center" }}><div style={{ fontSize: 150 }}>📰☕</div><Pill bg={P6.highlight} size={38}>Bhara = 😊</Pill></div></PopIn>
      <Sfx at={2} name="pop2" vol={0.35} /><Sfx at={tK} name="twinkle2" vol={0.5} />
    </Scene>
  );
};
// P4 · Badlaav
const S12: React.FC<{ from: number }> = ({ from }) => {
  const l = L(from);
  const tBh = l(find(4, "bhar")), tA = l(find(4, "aap")), tAb = l(find(4, "ab", 1));
  return (
    <Scene>
      <BG id="ep006-saloon" />
      <Reflection6 mirror={1} l={look("tiwari-ji")} mood="happy" />
      <ChairBack6 mirror={1} l={look("tiwari-ji")} />
      <Who l={RAJU()} x={60} feet={1660} h={800} mood="happy" seed={1} />
      <Who l={look("sharma-papa")} x={700} feet={1680} h={780} mood="happy" flip seed={2} enter={tA - 14} dir={1} />
      <Who l={look("golu")} x={880} feet={1690} h={520} mood="excited" flip seed={3} enter={tA - 10} dir={1} />
      <Title at={tBh} y={280} size={56}>Intezaar ko <span style={{ color: GREEN }}>bhar diya</span> 🧩</Title>
      <PopLayer at={tA} origin="20% 35%"><Bubble style={{ left: 30, top: 560, fontSize: 40, maxWidth: 400 }}>"Aap <span style={{ color: P6.accent }}>teesre number</span> pe ho… ⏱️ 20 minute"</Bubble></PopLayer>
      <PopIn at={tAb} x={160} y={420} origin="0% 50%"><Pill bg={P6.highlight} size={38}>Ab koi nahi poochta "kitni der?" 🙌</Pill></PopIn>
      <Sfx at={tBh} name="ding2" vol={0.45} /><Sfx at={tA} name="pop2" /><Sfx at={tAb} name="tick2" vol={0.4} />
    </Scene>
  );
};
const S13: React.FC<{ from: number }> = ({ from }) => {
  const l = L(from);
  const tA = l(find(4, "akhbaar")), tF = l(find(4, "filmi")), t5 = l(find(4, "5"));
  return (
    <Scene>
      <BG id="ep006-saloon" />
      <Reflection6 mirror={2} l={look("tiwari-ji")} mood="happy" />
      <ChairBack6 mirror={2} l={look("tiwari-ji")} />
      <Who l={look("akhbaar-uncle")} x={-30} waist={1340} h={640} mood="happy" seed={2} />
      <Who l={look("college-boy", { prop: "none" })} x={300} waist={1340} h={640} mood="excited" seed={3} />
      <Bench6 x={20} y={1310} w={600} />
      <PopIn at={tF} x={270} y={1120} rot={-10}><FilmiMag6 width={150} rot={0} /></PopIn>
      <PopIn at={tA} x={60} y={920} rot={6}><Akhbaar6 width={260} rot={0} /></PopIn>
      <PopIn at={tA} x={60} y={290} origin="0% 50%"><Pill size={44}>📰 Roz ka akhbaar + filmi magazine</Pill></PopIn>
      <PopIn at={t5} x={500} y={400}><Pill bg={GOLD} size={50}>Kharcha: sirf ₹5! 🪙</Pill></PopIn>
      <Sfx at={tA} name="pop2" /><Sfx at={tF} name="pop2" vol={0.35} /><Sfx at={t5} name="ching2" vol={0.5} />
    </Scene>
  );
};
const S14: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tR = l(find(4, "radio")), tC = l(find(4, "chai"));
  return (
    <Scene>
      <BG id="ep006-saloon" />
      <Who l={look("akhbaar-uncle")} x={-30} waist={1340} h={640} mood="happy" seed={2} />
      <Who l={look("sharma-papa")} x={300} waist={1340} h={660} mood={f >= tC ? "excited" : "happy"} seed={3} />
      <Bench6 x={20} y={1310} w={620} />
      <PopIn at={tR} x={690} y={830}><div style={{ transform: `rotate(${Math.sin(f * 0.3) * 3}deg)` }}><Radio6 size={300} /></div></PopIn>
      {f >= tR && <><Bob x={720} y={760} size={60} from={tR}>🎵</Bob><Bob x={900} y={720} size={50} speed={0.25} from={tR + 4}>🎶</Bob></>}
      <Who l={look("chhotu-saloon", { prop: "tray" })} x={720} feet={1660} h={680} mood="happy" flip seed={4} enter={tC - 12} dir={1} />
      <PopIn at={tC} x={130} y={1120}><Chai6 size={80} /></PopIn><PopIn at={tC + 4} x={430} y={1120}><Chai6 size={80} /></PopIn>
      <PopIn at={tR} x={60} y={290} origin="0% 50%"><Pill size={44}>📻 Radio pe Kishore Kumar 🎶</Pill></PopIn>
      <PopIn at={tC} x={360} y={400}><Pill bg={P6.accent} color="#FFFFFF" size={46}>☕ Haath mein garam chai</Pill></PopIn>
      <Sfx at={tR} name="twinkle2" vol={0.4} /><Sfx at={tC} name="pop2" />
    </Scene>
  );
};
const S15: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tD = l(find(4, "doosri")), tC = l(find(4, "champi")), tA = l(find(4, "aankhein")), tS = l(find(4, "shuru"));
  const closed = f >= tA - 4;
  const rub = f >= tC ? Math.sin(f * 0.9) * 12 : 0;
  return (
    <Scene>
      <BG id="ep006-saloon" />
      <Reflection6 mirror={1} l={look("tiwari-ji")} mood="happy" />
      <ChairBack6 mirror={1} l={look("tiwari-ji")} />
      <Reflection6 mirror={2} l={look("bike-bhaiya")} mood="happy" blink={closed ? 1 : 0} extra={f >= tC ? <div style={{ position: "absolute", left: 845 + rub * 0.6, top: 520, fontSize: 90 }}>🙌</div> : undefined} />
      <ChairBack6 mirror={2} l={look("bike-bhaiya")} chair="#7B2CBF" />
      <Who l={look("chhotu-saloon")} x={470} feet={1660} h={720} mood="excited" seed={2} enter={tD - 6} dir={-1} />
      {f >= tC && <><At x={850 + rub} y={770} style={{ fontSize: 100 }}>🙌</At><Bob x={760} y={820} size={56} speed={0.5} from={tC}>〰️</Bob><Bob x={990} y={820} size={56} speed={0.5} from={tC}>〰️</Bob></>}
      <Title at={tD} y={280} size={58}>Doosri kursi: {f >= tC ? <span style={{ color: P6.accent }}>2 min tel champi!</span> : "…"} 💆</Title>
      <PopIn at={tA} x={560} y={1090}><Pill size={32}>Aankhein band… sar halka 😌</Pill></PopIn>
      <PopIn at={tS} x={60} y={420} origin="0% 50%"><Pill bg={GREEN} color="#FFFFFF" size={38}>"Mera kaam shuru ho gaya!" ✅</Pill></PopIn>
      <Sfx at={tD} name="whoosh2" vol={0.35} /><Sfx at={tC} name="twinkle2" vol={0.5} /><Sfx at={tA} name="pop2" vol={0.3} /><Sfx at={tS} name="ding2" vol={0.45} />
    </Scene>
  );
};
// P5 · Result
const S16: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tU = l(find(5, "utna")), tA = l(find(5, "arey")), tJ = l(find(5, "jaldi"));
  return (
    <Scene>
      <BG id="ep006-saloon" />
      <At x={110} y={260}><Clock6 size={150} min={20} hour={11} /></At>
      <PopIn at={tU} x={270} y={300} origin="0% 50%"><Pill size={38}>Intezaar utna hi ⏱️</Pill></PopIn>
      <Who l={look("college-boy")} x={60} feet={1680} h={800} mood={f >= tA ? "excited" : "happy"} seed={2} />
      <Who l={RAJU()} x={600} feet={1650} h={800} mood={f >= tJ ? "excited" : "happy"} flip seed={1} />
      <PopLayer at={tA} origin="40% 25%"><Bubble style={{ left: 260, top: 460, fontSize: 52 }}>"Arey Raju,<br />aaj toh {f >= tJ ? <span style={{ color: GREEN }}>jaldi ho gaya!</span> : "…"}" 😄</Bubble></PopLayer>
      <Twinkle pts={[[480, 1000], [180, 960], [820, 980]]} from={tJ} size={60} />
      <Sfx at={tU} name="tick2" vol={0.4} /><Sfx at={tA} name="pop2" /><Sfx at={tJ} name="twinkle2" vol={0.5} />
    </Scene>
  );
};
const S17: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tB = l(find(5, "beech")), t40 = l(find(5, "40"));
  return (
    <Scene>
      <BG id="ep006-saloon" />
      <Who l={look("akhbaar-uncle")} x={-30} waist={1340} h={600} mood="happy" seed={2} />
      <Who l={look("sharma-papa")} x={180} waist={1340} h={620} mood="happy" seed={3} />
      <Who l={look("golu", { prop: "none" })} x={380} waist={1400} h={460} mood="excited" seed={4} />
      <Bench6 x={20} y={1310} w={620} />
      <PopIn at={4} x={620} y={700}><Kamaai6 width={420} after={ease(f, t40 - 6, t40 + 14)} /></PopIn>
      <PopIn at={tB} x={60} y={290} origin="0% 50%"><Pill size={44}>Koi beech mein nahi jaata 🙌</Pill></PopIn>
      <PopIn at={t40} x={640} y={1210}><Pill bg={GOLD} size={46}>Kamaai +40% 📈</Pill></PopIn>
      <Sfx at={tB} name="pop2" vol={0.35} /><Sfx at={t40} name="ching2" vol={0.55} />
    </Scene>
  );
};
// P6 · Closing + CTA
const S18: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tK = l(find(6, "khaali")), tA = l(find(6, "aapke")), tF = l(find(6, "follow"));
  return (
    <Scene>
      <BG id="ep006-street" />
      <Tint c="rgba(255,200,150,0.14)" />
      <At x={110} y={740}><BarberPole6 height={300} /></At>
      <Who l={RAJU()} x={300} feet={1500} h={760} mood="excited" seed={1} />
      <Who l={look("chhotu-saloon")} x={600} feet={1510} h={660} mood="excited" flip seed={2} />
      <At x={60} y={270} style={{ width: 960, opacity: pop(f, 2), transform: `scale(${0.9 + 0.1 * pop(f, 2)})` }}><Card style={{ textAlign: "center", fontSize: 50, fontWeight: 800, padding: "14px 24px" }}>Intezaar chhota nahi kiya…{f >= tK && <> <span style={{ color: P6.accent }}>bas khaali nahi rehne diya</span> ❤️</>}</Card></At>
      <PopIn at={tA} x={60} y={490} origin="0% 50%"><Pill bg={P6.highlight} size={36}>💬 Aapke grahak intezaar mein kya karte hain? 👇</Pill></PopIn>
      <PopIn at={tF} x={360} y={590}><Pill bg={P6.accent} color="#FFFFFF" size={38}>➕ Follow · Sujhaav Sakha</Pill></PopIn>
      <Sfx at={tK} name="ding2" vol={0.4} /><Sfx at={tA} name="pop2" vol={0.35} /><Sfx at={tF} name="ching2" vol={0.5} />
    </Scene>
  );
};

// =====================================================================
export const Ep006_2: React.FC = () => {
  const cuts = [
    0, find(0, "wajah"),
    paraStart(1), find(1, "par"), find(1, "10"), find(1, "raju", 2),
    paraStart(2), find(2, "bahar"),
    paraStart(3), find(3, "haath"), find(3, "grahak"),
    paraStart(4), find(4, "bench"), find(4, "radio"), find(4, "aur", 2),
    paraStart(5), find(5, "koi"),
    paraStart(6),
    END,
  ].map((c, i) => (i === 0 ? 0 : Math.max(0, c - 4)));
  for (let i = 1; i < cuts.length; i++) if (cuts[i] < cuts[i - 1] + 10) cuts[i] = cuts[i - 1] + 10;
  const scenes: React.FC<{ from: number }>[] = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18];
  return (
    <AbsoluteFill style={{ backgroundColor: P6.bg }}>
      {scenes.map((S, i) => (
        <Sequence key={i} from={cuts[i]} durationInFrames={cuts[i + 1] - cuts[i] + (i < scenes.length - 1 ? 10 : 0)}>
          <S from={cuts[i]} />
        </Sequence>
      ))}
      <Watermark2 top={140} />
      <Audio src={staticFile("audio2/ep006_2.mp3")} />
      <Captions2
        words={words}
        palette={P6}
        keywords={["10", "khaali", "bench", "saaf", "kitni", "kabhi", "bigad", "token", "pata", "maister", "ghante", "pal", "intezaar", "bhar", "teesre", "20", "5", "chai", "champi", "shuru", "jaldi", "40", "sujhaav"]}
      />
    </AbsoluteFill>
  );
};
