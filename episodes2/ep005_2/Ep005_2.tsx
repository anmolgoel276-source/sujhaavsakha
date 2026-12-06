// Episode 5 · "Pacchees Hazaar Wali Saree" — Anchoring Effect (Seema ki saree dukaan)
// All animations are triggered by the exact spoken word (words2.json from Whisper chunks + align2.py, hand-checked with the medium model).
// Voice says numbers in Hindi; captions show digits (₹25,000 …).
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
import { P5, INK, FONT, GOLD, RED, GREEN, PriceTag5, SareeStand5, SpreadSaree5, Bill5, HouseCard5, AnchorPrice5, Compare5 } from "./props";
import { ShopCounter5, EmporiumCounter5 } from "./StoryboardFrames5";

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
export const EP005_DURATION = END;

// ---------------- building blocks ----------------
const BG: React.FC<{ id: string; zoom?: number; origin?: string }> = ({ id, zoom = 1, origin = "50% 60%" }) => <Img src={staticFile(`backgrounds2/rendered/${id}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${zoom})`, transformOrigin: origin }} />;
const look = (id: string, extra: Partial<Look2> = {}): Look2 => ({ ...castLook2(id, P5), ...extra });
const SEEMA = (extra: Partial<Look2> = {}) => look("seema-saree", extra);
const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>;
const Center: React.FC<{ y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, children, style }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", ...style }}>{children}</div>;
const Tint: React.FC<{ c: string; o?: number }> = ({ c, o = 1 }) => <AbsoluteFill style={{ background: c, opacity: o }} />;

/** Character on the floor (feet) or behind a counter (waist). Breathing + blinking; optional slide-in / walk-out. */
const Who: React.FC<{ l: Look2; x: number; feet?: number; waist?: number; h?: number; mood?: Mood2; flip?: boolean; seed?: number; enter?: number; dir?: 1 | -1; leave?: number; leaveDir?: 1 | -1 }> = ({ l, x, feet = 1575, waist, h = 800, mood = "happy", flip, seed = 0, enter, dir = 1, leave, leaveDir = 1 }) => {
  const f = useCurrentFrame();
  const gap = h * (30 / 800);
  const bottom = waist !== undefined ? 1920 - (waist - h * (559 / 800)) - h : 1920 - feet - gap;
  let dx = 0, op = 1;
  if (enter !== undefined) { if (f < enter) return null; dx = (1 - ease(f, enter, enter + 14)) * 700 * dir; }
  if (leave !== undefined && f >= leave) { const k = ease(f, leave, leave + 24); dx += k * 520 * leaveDir; op = 1 - k * 0.9; }
  const breathe = 1 + Math.sin(f * 0.1 + seed) * 0.006;
  return (
    <div style={{ position: "absolute", left: x + dx, bottom, opacity: op, transformOrigin: "50% 100%", transform: `scaleY(${breathe})` }}>
      {waist === undefined && <div style={{ position: "absolute", left: h * 0.12, width: h * 0.26, bottom: gap - h * 0.018, height: h * 0.045, borderRadius: "50%", background: "rgba(40,30,20,0.25)" }} />}
      <Person2 look={l} palette={P5} height={h} mood={mood} flip={flip} blink={blinkAt(f, seed)} />
    </div>
  );
};
const Title: React.FC<{ at: number; y: number; size?: number; children: React.ReactNode }> = ({ at, y, size = 70, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = pop(f, at);
  return (
    <Center y={y} style={{ transform: `scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k) }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: P5.text, textAlign: "center", lineHeight: 1.08, padding: "10px 30px 2px", margin: "0 40px", background: "rgba(255,253,250,0.93)", borderRadius: 26 }}>{children}</div>
    </Center>
  );
};
const Pill: React.FC<{ bg?: string; color?: string; size?: number; children: React.ReactNode }> = ({ bg = "#FFFFFF", color = P5.text, size = 46, children }) => (
  <div style={{ display: "inline-block", background: bg, color, border: `4px solid ${INK}`, borderRadius: 999, padding: "6px 26px 0", fontFamily: FONT, fontWeight: 800, fontSize: size, whiteSpace: "nowrap" }}>{children}</div>
);
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 30, padding: "20px 30px", fontFamily: FONT, color: P5.text, boxShadow: "0 12px 28px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Bubble: React.FC<{ children: React.ReactNode; thought?: boolean; style?: React.CSSProperties }> = ({ children, thought, style }) => (
  <div style={{ position: "absolute", background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: thought ? 80 : 40, padding: "18px 30px 12px", fontFamily: FONT, fontWeight: 800, fontSize: 48, color: P5.text, textAlign: "center", lineHeight: 1.15, boxShadow: "0 10px 24px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const PopIn: React.FC<{ at: number; x: number; y: number; rot?: number; origin?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, x, y, rot = 0, origin = "50% 50%", children, style }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return <At x={x} y={y} style={{ transform: `rotate(${rot}deg) scale(${pop(f, at)})`, transformOrigin: origin, ...style }}>{children}</At>;
};
/** Full-frame pop wrapper (for bubbles that use absolute left/top). */
const PopLayer: React.FC<{ at: number; origin?: string; shake?: boolean; children: React.ReactNode }> = ({ at, origin = "50% 30%", shake, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const sx = shake && f < at + 12 ? Math.sin(f * 3) * 7 : 0;
  return <div style={{ position: "absolute", inset: 0, transform: `translateX(${sx}px) scale(${pop(f, at)})`, transformOrigin: origin }}>{children}</div>;
};
const Twinkle: React.FC<{ pts: [number, number][]; size?: number; from?: number }> = ({ pts, size = 60, from = 0 }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  return <>{pts.map(([x, y], i) => <At key={i} x={x} y={y} style={{ fontSize: size, opacity: 0.55 + 0.45 * Math.sin(f * 0.25 + i * 1.7), transform: `scale(${0.8 + 0.25 * Math.sin(f * 0.2 + i)})` }}>✨</At>)}</>;
};
const count = (f: number, t0: number, t1: number, a: number, b: number) => a + (b - a) * ease(f, t0, t1);
const rupees = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: fade(f, 0, 8), overflow: "hidden" }}>{children}</AbsoluteFill>;
};
const Sfx: React.FC<{ at: number; name: string; vol?: number }> = ({ at, name, vol = 0.45 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={45} layout="none"><Audio src={staticFile(`sfx2/${name}.wav`)} volume={vol} /></Sequence>
);
const L = (from: number) => (t: number) => t - from;
/** Banarasi stand with a gentle sway. */
const Banarasi: React.FC<{ x: number; y: number; width?: number; at?: number; glow?: boolean; stand?: boolean }> = ({ x, y, width = 300, at = 0, glow = true, stand = true }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return <At x={x} y={y} style={{ transform: `scale(${pop(f, at)}) rotate(${Math.sin(f * 0.06) * 1.2}deg)`, transformOrigin: "50% 100%" }}><SareeStand5 width={width} glow={glow} stand={stand} /></At>;
};

// =====================================================================
// SCENES
// =====================================================================
// P0 · Hook
const S01: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const t25 = l(find(0, "25000")), tD = l(find(0, "dugni"));
  return (
    <Scene>
      <BG id="ep005-shopfront" />
      <Banarasi x={140} y={860} at={0} />
      <PopIn at={t25} x={330} y={1010} rot={-8} origin="0% 50%"><PriceTag5 price="₹25,000" bg={GOLD} /></PopIn>
      <Who l={SEEMA()} x={560} feet={1650} h={820} mood={f >= tD ? "excited" : "happy"} seed={1} />
      <Title at={t25} y={280} size={64}><span style={{ color: P5.accent }}>₹25,000</span> ki saree ne<br />{f >= tD ? <>bikri <span style={{ color: GREEN }}>dugni</span> kar di! 📈</> : "…"}</Title>
      <Twinkle pts={[[120, 900], [400, 1260], [260, 820]]} />
      <Sfx at={t25} name="drum2" vol={0.6} /><Sfx at={tD} name="ching2" vol={0.5} />
    </Scene>
  );
};
const S02: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tS = l(find(0, "shayad")), tB = l(find(0, "bikti"));
  return (
    <Scene>
      <BG id="ep005-shopfront" />
      <Tint c="rgba(253,240,245,1)" o={0.55 * ease(f, 0, 10)} />
      <Center y={500} style={{ transform: `scale(${0.75 + 0.25 * ease(f, 0, 14)})`, transformOrigin: "50% 60%" }}><SareeStand5 width={400} glow /></Center>
      <PopIn at={tB} x={640} y={720}><div style={{ fontSize: 120 }}>🤫</div></PopIn>
      {f >= tS && <Center y={300} style={{ transform: `scale(${pop(f, tS)})` }}><Pill bg={P5.highlight} size={52}>Aur woh saree… shayad hi bikti hai!</Pill></Center>}
      <Sfx at={1} name="whoosh2" vol={0.35} /><Sfx at={tB} name="pop2" vol={0.5} />
    </Scene>
  );
};
// P1 · Pehle
const S03: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tA = l(find(1, "aminabad")), tB = l(find(1, "badhiya")), tI = l(find(1, "imaandaar"));
  return (
    <Scene>
      <BG id="ep005-shop" />
      <Who l={SEEMA()} x={150} waist={1290} h={820} mood="happy" seed={1} />
      {f >= 2 && <At x={60} y={280 - (1 - ease(f, 2, 12)) * 60} style={{ opacity: ease(f, 2, 10) }}><Pill size={44}>📍 {f >= tA ? "Aminabad, Lucknow" : "Lucknow"}</Pill></At>}
      {f >= tB && <At x={640} y={640}><Card style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.3, padding: "16px 26px", transform: `scale(${pop(f, tB)})` }}>Kapda badhiya ✅<br /><span style={{ opacity: f >= tI ? 1 : 0 }}>Daam imaandaar ✅</span></Card></At>}
      <ShopCounter5 />
      <Sfx at={2} name="pop2" vol={0.3} /><Sfx at={tB} name="tick2" vol={0.4} /><Sfx at={tI} name="tick2" vol={0.4} />
    </Scene>
  );
};
const S04: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const t6 = l(find(1, "6000")), tM = l(find(1, "mehngi"));
  return (
    <Scene>
      <BG id="ep005-shop" />
      <Who l={SEEMA()} x={40} waist={1290} h={820} mood={f >= tM ? "worried" : "happy"} seed={1} />
      <Who l={look("mrs-kapoor")} x={620} feet={1660} h={800} mood={f >= t6 ? "surprised" : "neutral"} flip seed={2} enter={2} />
      <At x={160} y={1080}><SpreadSaree5 width={380} body="#1FB5A6" /></At>
      <PopIn at={t6 - 6} x={250} y={1020} rot={6} origin="0% 50%"><PriceTag5 price="₹6,000" size={40} rot={0} /></PopIn>
      <PopLayer at={t6} origin="70% 20%" shake><Bubble style={{ left: 420, top: 300, maxWidth: 600 }}>"<span style={{ color: RED }}>Chhe hazaar?!</span>{f >= tM && <><br />Itni mehngi?" 😱</>}</Bubble></PopLayer>
      <ShopCounter5 />
      <Sfx at={t6} name="stamp2" vol={0.5} /><Sfx at={tM} name="meh2" vol={0.35} />
    </Scene>
  );
};
const S05: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tK = l(find(1, "khaali")), tB = l(find(1, "bikri"));
  return (
    <Scene>
      <BG id="ep005-shop" />
      <Tint c="rgba(110,110,130,1)" o={0.05 + 0.15 * ease(f, tB - 10, tB + 10)} />
      <Who l={SEEMA({ prop: "none" })} x={120} waist={1290} h={820} mood={f >= tB ? "sad" : "worried"} seed={1} />
      <Who l={look("mrs-kapoor")} x={640} feet={1660} h={760} mood="neutral" seed={2} leave={tK} />
      <PopIn at={tK} x={600} y={600}><Pill size={40}>Khaali haath… 👋</Pill></PopIn>
      <PopIn at={tB} x={60} y={290}><Pill size={48}>Bikri <span style={{ color: RED }}>½</span> 📉</Pill></PopIn>
      <ShopCounter5 />
      <Sfx at={tK} name="whoosh2" vol={0.35} />{[0, 1, 2].map((i) => <Sfx key={i} at={tB + i * 6} name="tick2" vol={0.25} />)}
    </Scene>
  );
};
const S06: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tS = l(find(1, "sasta")), tD = l(find(1, "dil")), tA = l(find(1, "achha"));
  return (
    <Scene>
      <BG id="ep005-shop" />
      <Who l={SEEMA({ prop: "none" })} x={60} waist={1290} h={820} mood={f >= tA ? "happy" : "neutral"} seed={1} />
      <Who l={look("seema-pati")} x={620} feet={1660} h={820} mood="neutral" flip seed={2} enter={0} />
      <PopLayer at={tS} origin="75% 20%"><Bubble style={{ left: 520, top: 300 }}>"Sasta maal<br />rakh lo." 🤷‍♂️</Bubble></PopLayer>
      {f >= tD && <At x={60} y={560} style={{ fontFamily: FONT, fontWeight: 800, fontSize: 70, transform: `scale(${pop(f, tD)})` }}>🙅‍♀️</At>}
      <PopLayer at={tA} origin="20% 40%"><Bubble thought style={{ left: 40, top: 560, fontSize: 40 }}>Sirf achha, <span style={{ color: P5.accent }}>tikau kapda</span> 💪</Bubble></PopLayer>
      <ShopCounter5 />
      <Sfx at={tS} name="pop2" /><Sfx at={tD} name="stamp2" vol={0.35} /><Sfx at={tA} name="ding2" vol={0.4} />
    </Scene>
  );
};
// P2 · Turning point
const S07: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tC = l(find(2, "chandni")), tK = l(find(2, "kamaal"));
  return (
    <Scene>
      <BG id="ep005-emporium" zoom={1.08 - 0.08 * ease(f, 0, 60)} origin="50% 30%" />
      <Who l={look("cc-salesman")} x={330} waist={1290} h={800} mood="happy" seed={3} />
      <EmporiumCounter5 />
      <Who l={SEEMA({ prop: "none" })} x={10} feet={1700} h={700} mood={f >= tK ? "surprised" : "happy"} seed={1} enter={2} dir={-1} />
      <Who l={look("tanvi-bride")} x={760} feet={1700} h={700} mood="happy" flip seed={2} />
      <PopIn at={tC} x={0} y={430} style={{ width: 1080, display: "flex", justifyContent: "center" }}><Pill bg={GOLD} size={50}>📍 Chandni Chowk, Dilli 🛍️</Pill></PopIn>
      <Twinkle pts={[[230, 120], [790, 130]]} size={50} />
      <Sfx at={tC} name="pop2" vol={0.4} /><Sfx at={tK} name="twinkle2" vol={0.4} />
    </Scene>
  );
};
const S08: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const t30 = l(find(2, "30000")), tKh = l(find(2, "khol")), tZ = l(find(2, "zari")), tR = l(find(2, "resham")), tC = l(find(2, "chamak"));
  const open = ease(f, tKh - 4, tKh + 10);
  return (
    <Scene>
      <BG id="ep005-emporium" />
      <Who l={look("cc-salesman")} x={330} waist={1290} h={800} mood={f >= tKh ? "excited" : "happy"} seed={3} />
      {f >= tKh - 4 && <At x={250} y={1060} style={{ transform: `scaleX(${0.2 + 0.8 * open})`, transformOrigin: "50% 50%", opacity: open }}><SpreadSaree5 width={540} body={RED} shine={f >= tC} /></At>}
      <EmporiumCounter5 />
      <PopIn at={t30} x={600} y={960} rot={8} origin="0% 50%"><PriceTag5 price="₹30,000" bg={GOLD} size={48} rot={0} /></PopIn>
      <Who l={look("tanvi-bride")} x={720} feet={1700} h={700} mood={f >= tKh ? "surprised" : "happy"} flip seed={2} />
      <Who l={look("bansal-mummy")} x={860} feet={1720} h={680} mood={f >= tC ? "excited" : "happy"} flip seed={4} />
      {f >= tZ && <Center y={420} style={{ transform: `scale(${pop(f, tZ)})` }}><Pill size={52}>Zari{f >= tR && <> · Resham</>}{f >= tC && <> · <span style={{ color: P5.accent }}>Chamak</span> ✨</>}</Pill></Center>}
      <Twinkle pts={[[200, 980], [780, 1080], [480, 940]]} from={tC} />
      <Sfx at={t30} name="pop2" /><Sfx at={tKh - 4} name="whoosh2" vol={0.45} /><Sfx at={tZ} name="tick2" vol={0.3} /><Sfx at={tR} name="tick2" vol={0.3} /><Sfx at={tC} name="twinkle2" vol={0.5} />
    </Scene>
  );
};
const S09: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const t9 = l(find(2, "9000")), tA = l(find(2, "arey")), tS = l(find(2, "sasti")), t9b = l(find(2, "9000", 1)), tS2 = l(find(2, "sasti", 1));
  const open = ease(f, t9 - 6, t9 + 8);
  return (
    <Scene>
      <BG id="ep005-emporium" />
      <Who l={look("cc-salesman")} x={330} waist={1290} h={800} mood="happy" seed={3} />
      <At x={290} y={1080} style={{ transform: `scaleX(${0.2 + 0.8 * open})`, opacity: open }}><SpreadSaree5 width={460} body="#7B2CBF" border="#FFD86B" /></At>
      <EmporiumCounter5 />
      <PopIn at={t9} x={560} y={990} rot={6} origin="0% 50%"><PriceTag5 price="₹9,000" size={46} rot={0} /></PopIn>
      <Who l={SEEMA({ prop: "none" })} x={10} feet={1700} h={700} mood={f >= t9b ? "surprised" : "neutral"} seed={1} />
      <Who l={look("tanvi-bride")} x={760} feet={1700} h={700} mood={f >= tA ? "excited" : "happy"} flip seed={2} />
      <PopLayer at={tA} origin="75% 25%"><Bubble style={{ left: 540, top: 420 }}>"Arey, yeh toh<br />{f >= tS ? <span style={{ color: GREEN }}>sasti</span> : "…"} hai!" 😍</Bubble></PopLayer>
      <PopLayer at={t9b} origin="15% 40%" shake><Bubble thought style={{ left: 30, top: 640, fontSize: 40 }}>₹9,000… aur {f >= tS2 ? <span style={{ color: RED }}>sasti?!</span> : "…"} 🤯</Bubble></PopLayer>
      <Sfx at={t9} name="pop2" vol={0.4} /><Sfx at={tS} name="ching2" vol={0.5} /><Sfx at={t9b} name="whoosh2" vol={0.35} /><Sfx at={tS2} name="stamp2" vol={0.45} />
    </Scene>
  );
};
// P3 · Concept
const S10: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tA = l(find(3, "anchoring")), tY = l(find(3, "yaani")), tP = l(find(3, "pehle")), tN = l(find(3, "naapta"));
  const drop = ease(f, tP, tP + 10);
  return (
    <Scene>
      <BG id="ep005-concept" />
      {f >= tA && <Center y={300} style={{ transform: `scale(${pop(f, tA)})` }}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 118, color: P5.text, textAlign: "center", lineHeight: 0.95 }}>ANCHORING<br />EFFECT</div></Center>}
      {f >= tY && <At x={60} y={580 + (1 - ease(f, tY, tY + 10)) * 120} style={{ width: 960, opacity: ease(f, tY, tY + 8) }}><Card style={{ textAlign: "center", fontSize: 48, fontWeight: 800, background: P5.highlight }}>Jo daam pehle dikhe…{f >= tN - 10 && <><br />dimaag sab usi se naapta hai 🧠</>}</Card></At>}
      {f >= tP && <Center y={860 - (1 - drop) * 500} style={{ opacity: drop }}><AnchorPrice5 price="₹30,000" size={330} /></Center>}
      <Sfx at={tA} name="drum2" vol={0.6} /><Sfx at={tY} name="pop2" /><Sfx at={tP + 8} name="stamp2" vol={0.5} />
    </Scene>
  );
};
const S11: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tD = l(find(3, "daniel")), tR = l(find(3, "research"));
  return (
    <Scene>
      <BG id="ep005-concept" />
      <Center y={320 + (1 - ease(f, 0, 12)) * 120} style={{ opacity: ease(f, 0, 10) }}><Card style={{ textAlign: "center", padding: "18px 40px" }}><div style={{ fontSize: 34, opacity: 0.7, fontWeight: 600 }}>Nobel Prize 🏅</div><div style={{ fontSize: 66, fontWeight: 800, opacity: f >= tD ? 1 : 0.15 }}>Daniel Kahneman</div><div style={{ fontSize: 34, fontWeight: 800, color: P5.primary }}>Psychologist · research, 1974</div></Card></Center>
      <PopIn at={tR} x={0} y={700} style={{ width: 1080, textAlign: "center", fontSize: 200 }}>🧠⚓</PopIn>
      <PopIn at={tR + 6} x={0} y={980} style={{ width: 1080, display: "flex", justifyContent: "center" }}><Pill bg={P5.highlight} size={44}>Pehla number = dimaag ka khoonta</Pill></PopIn>
      <Sfx at={2} name="ding2" vol={0.4} /><Sfx at={tR} name="pop2" />
    </Scene>
  );
};
const S12: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tE = l(find(3, "ek")), tZ = l(find(3, "zyada")), tL = l(find(3, "lakhon"));
  const shake = f >= tL && f < tL + 12 ? Math.sin(f * 3) * 6 : 0;
  return (
    <Scene>
      <BG id="ep005-suburb" />
      <Tint c="rgba(255,255,255,0.35)" />
      <PopIn at={2} x={0} y={280} style={{ width: 1080, display: "flex", justifyContent: "center" }}><Pill size={46}>🇺🇸 Ek hi ghar 🏠 · property dealers</Pill></PopIn>
      <PopIn at={tE} x={40} y={420}><HouseCard5 width={480} listed="Kam daam" guess="normal 🙂" /></PopIn>
      <PopIn at={tZ} x={560} y={420}><div style={{ transform: `translateX(${shake}px)` }}><HouseCard5 width={480} listed="Zyada daam" guess={f >= tL ? "lakhon zyada! 😮" : "…"} high /></div></PopIn>
      <Who l={look("us-dealer")} x={330} feet={1700} h={760} mood={f >= tL ? "surprised" : "neutral"} seed={2} />
      <PopIn at={tL + 8} x={0} y={1060} style={{ width: 1080, display: "flex", justifyContent: "center" }}><Pill bg={P5.highlight} size={44}>Experts bhi phas gaye!</Pill></PopIn>
      <Sfx at={2} name="whoosh2" vol={0.3} /><Sfx at={tE} name="pop2" vol={0.35} /><Sfx at={tZ} name="pop2" vol={0.35} /><Sfx at={tL} name="ching2" vol={0.5} />
    </Scene>
  );
};
const S13: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tD = l(find(3, "dekhta")), tT = l(find(3, "tulna"));
  return (
    <Scene>
      <BG id="ep005-concept" />
      <PopIn at={2} x={0} y={300} style={{ width: 1080, display: "flex", justifyContent: "center" }}><Pill size={44}>Wahi ₹9,000 ki saree 👇</Pill></PopIn>
      <PopIn at={6} x={60} y={420}><Compare5 width={960} /></PopIn>
      {f >= tD && <At x={60} y={960} style={{ width: 960, opacity: ease(f, tD, tD + 8) }}><Card style={{ textAlign: "center", fontSize: 50, fontWeight: 800 }}>Grahak daam nahi dekhta…{f >= tT - 12 && <> <span style={{ color: P5.accent }}>pehle wale daam se tulna karta hai</span></>}</Card></At>}
      <Sfx at={6} name="pop2" vol={0.35} /><Sfx at={tT} name="twinkle2" vol={0.45} />
    </Scene>
  );
};
// P4 · Badlaav
const S14: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tS = l(find(4, "sajaa")), t25 = l(find(4, "25000")), tSh = l(find(4, "shaahi"));
  return (
    <Scene>
      <BG id="ep005-shopfront" />
      <Banarasi x={140} y={860} at={tS - 4} glow={f >= tSh} />
      <PopIn at={t25} x={300} y={1040} rot={-8} origin="0% 50%"><PriceTag5 price="₹25,000" bg={GOLD} rot={0} /></PopIn>
      <Who l={SEEMA({ prop: "none" })} x={480} feet={1660} h={820} mood={f >= tSh ? "excited" : "happy"} seed={1} />
      <Title at={tSh} y={280} size={58}>Darwaze pe: <span style={{ color: RED }}>Shaahi Banarasi</span> ✨</Title>
      <Twinkle pts={[[120, 900], [400, 1250], [250, 820]]} from={tSh} />
      <Sfx at={tS - 4} name="whoosh2" vol={0.4} /><Sfx at={t25} name="pop2" /><Sfx at={tSh} name="twinkle2" vol={0.5} />
    </Scene>
  );
};
const S15: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tP = l(find(4, "pehle")), tY = l(find(4, "yeh")), tU = l(find(4, "uske")), tD = l(find(4, "daam")), tT = l(find(4, "tareeka"));
  return (
    <Scene>
      <BG id="ep005-shop" />
      <Banarasi x={700} y={560} width={250} at={tP - 6} stand={false} />
      <PopIn at={tP} x={720} y={540} rot={-4}><PriceTag5 price="₹25,000" bg={GOLD} size={36} rot={0} /></PopIn>
      <Who l={SEEMA({ prop: "none" })} x={60} waist={1290} h={820} mood="happy" seed={1} />
      <Who l={look("nirmala-ji")} x={700} feet={1700} h={720} mood={f >= tY ? "surprised" : "happy"} flip seed={2} enter={0} />
      {f >= tP && <At x={60} y={290}><Card style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.3, padding: "14px 24px", transform: `scale(${pop(f, tP)})`, transformOrigin: "0% 0%" }}>1️⃣ Pehle: ₹25,000 Banarasi<br /><span style={{ opacity: f >= tU ? 1 : 0 }}>2️⃣ Phir: ₹6,000–9,000 sarees</span></Card></At>}
      <ShopCounter5 />
      <PopIn at={tD} x={110} y={1660}><Pill bg={P5.highlight} size={38}>Daam same ✓{f >= tT && <> · Sirf tareeka badla 🔄</>}</Pill></PopIn>
      <Sfx at={tP} name="pop2" /><Sfx at={tU} name="pop2" vol={0.35} /><Sfx at={tD} name="tick2" vol={0.4} /><Sfx at={tT} name="ding2" vol={0.45} />
    </Scene>
  );
};
// P5 · Result
const S16: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tY = l(find(5, "yeh")), tB = l(find(5, "bill")), t75 = l(find(5, "7500")), tDu = l(find(5, "dugni"));
  const v = count(f, t75 - 4, t75 + 12, 4000, 7500);
  return (
    <Scene>
      <BG id="ep005-shop" />
      <PopIn at={2} x={0} y={1120} style={{ width: 640, display: "flex", justifyContent: "center" }}><Pill size={40}>📅 3 mahine baad…</Pill></PopIn>
      <Who l={SEEMA()} x={60} waist={1290} h={820} mood={f >= tY ? "excited" : "happy"} seed={1} />
      <Who l={look("pallavi-office")} x={680} feet={1700} h={740} mood="excited" flip seed={2} enter={0} />
      <PopLayer at={tY} origin="75% 20%"><Bubble style={{ left: 540, top: 290 }}>"Yeh wali <span style={{ color: GREEN }}>pack</span><br />kar dijiye!" 🛍️</Bubble></PopLayer>
      <PopIn at={tB} x={50} y={290} rot={0} origin="0% 0%"><Bill5 width={400} from="₹4,000" to={rupees(f >= t75 - 4 ? v : 4000)} /></PopIn>
      <PopIn at={tDu} x={610} y={540}><Pill bg={GOLD} size={46}>Bikri × 2 📈</Pill></PopIn>
      <ShopCounter5 />
      <Sfx at={tY} name="pop2" /><Sfx at={tB} name="click2" vol={0.5} /><Sfx at={t75} name="ching2" vol={0.5} /><Sfx at={tDu} name="ching2" vol={0.4} />
    </Scene>
  );
};
const S17: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tB = l(find(5, "banarasi")), tC = l(find(5, "chupchaap"));
  return (
    <Scene>
      <BG id="ep005-shopfront" />
      <Banarasi x={140} y={860} at={0} />
      <PopIn at={tC} x={330} y={900}><div style={{ fontSize: 90 }}>😉</div></PopIn>
      <Who l={look("nirmala-ji")} x={440} feet={1680} h={640} mood="happy" seed={1} enter={2} />
      <Who l={look("pallavi-office")} x={620} feet={1700} h={660} mood="excited" flip seed={2} enter={6} />
      <Who l={look("mrs-kapoor")} x={800} feet={1690} h={650} mood="happy" flip seed={3} enter={10} />
      <Title at={tB} y={280} size={52}>Aaj bhi darwaze pe…{f >= tC && <><br /><span style={{ color: P5.accent }}>chupchaap apna kaam</span> 🤫</>}</Title>
      <Twinkle pts={[[120, 900], [400, 1250], [250, 820]]} />
      <Sfx at={tB} name="twinkle2" vol={0.4} /><Sfx at={tC} name="pop2" vol={0.45} />
    </Scene>
  );
};
// P6 · Closing + CTA
const S18: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tT = l(find(6, "tulna")), tA = l(find(6, "aapki")), tC = l(find(6, "comment")), tF = l(find(6, "follow"));
  return (
    <Scene>
      <BG id="ep005-shopfront" />
      <Tint c="rgba(255,200,150,0.14)" />
      <Banarasi x={110} y={900} width={240} at={0} />
      <Who l={SEEMA()} x={330} feet={1660} h={800} mood="excited" seed={1} />
      <Who l={look("seema-pati", { prop: "none" })} x={640} feet={1670} h={800} mood="excited" flip seed={2} />
      <At x={60} y={560} style={{ width: 960, opacity: pop(f, 2), transform: `scale(${0.9 + 0.1 * pop(f, 2)})` }}><Card style={{ textAlign: "center", fontSize: 52, fontWeight: 800 }}>Daam ghatane se pehle…{f >= tT && <> <span style={{ color: P5.accent }}>tulna sahi dikhaiye</span></>}</Card></At>
      <PopIn at={tA} x={60} y={290} origin="0% 50%"><Pill bg={P5.highlight} size={34}>💬 Aapki "₹25,000 wali saree" kaun si? 👇</Pill></PopIn>
      <PopIn at={tF} x={420} y={400}><Pill bg={P5.accent} color="#FFFFFF" size={36}>➕ Follow · Sujhaav Sakha</Pill></PopIn>
      <Sfx at={tT} name="ding2" vol={0.4} /><Sfx at={tA} name="pop2" vol={0.35} /><Sfx at={tC} name="pop2" /><Sfx at={tF} name="ching2" vol={0.5} />
    </Scene>
  );
};

// =====================================================================
export const Ep005_2: React.FC = () => {
  const cuts = [
    0, find(0, "aur"),
    paraStart(1), find(1, "par"), find(1, "grahak"), find(1, "pati"),
    paraStart(2), find(2, "salesman"), find(2, "phir", 1),
    paraStart(3), find(3, "nobel"), find(3, "america"), find(3, "grahak"),
    paraStart(4), find(4, "har"),
    paraStart(5), find(5, "aur"),
    paraStart(6),
    END,
  ].map((c, i) => (i === 0 ? 0 : Math.max(0, c - 4)));
  for (let i = 1; i < cuts.length; i++) if (cuts[i] < cuts[i - 1] + 10) cuts[i] = cuts[i - 1] + 10;
  const scenes: React.FC<{ from: number }>[] = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18];
  return (
    <AbsoluteFill style={{ backgroundColor: P5.bg }}>
      {scenes.map((S, i) => (
        <Sequence key={i} from={cuts[i]} durationInFrames={cuts[i + 1] - cuts[i] + (i < scenes.length - 1 ? 10 : 0)}>
          <S from={cuts[i]} />
        </Sequence>
      ))}
      <Watermark2 top={140} />
      <Audio src={staticFile("audio2/ep005_2.mp3")} />
      <Captions2
        words={words}
        palette={P5}
        keywords={["25000", "dugni", "bikti", "6000", "mehngi", "aadhi", "tikau", "kamaal", "30000", "chamak", "9000", "sasti", "anchoring", "effect", "kahneman", "lakhon", "tulna", "banarasi", "60009000", "tareeka", "pack", "7500", "chupchaap", "sujhaav"]}
      />
    </AbsoluteFill>
  );
};
