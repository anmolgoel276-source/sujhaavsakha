// Episode 4 · "Galti Humari Hai" — Pratfall Effect (Gupta ji ka dhaba)
// All animations are triggered by the exact spoken word (words2.json from Whisper chunks + align2.py, hand-checked with the medium model).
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
import { P4, INK, FONT, Phone4, Review4, Reply4, RatingBadge4, SocialPost4, CounterBoard4, AdPoster4, ProfitBars4 } from "./props";
import { CounterFront4 } from "./StoryboardFrames4";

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
export const EP004_DURATION = END;

// ---------------- building blocks ----------------
const BG: React.FC<{ id: string; zoom?: number }> = ({ id, zoom = 1 }) => <Img src={staticFile(`backgrounds2/rendered/${id}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${zoom})`, transformOrigin: "50% 60%" }} />;
const look = (id: string, extra: Partial<Look2> = {}): Look2 => ({ ...castLook2(id, P4), ...extra });
const GUPTA = (extra: Partial<Look2> = {}) => look("gupta-dhaba", extra);
const SONU = (extra: Partial<Look2> = {}) => look("sonu", extra);
const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>;
const Center: React.FC<{ y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, children, style }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", ...style }}>{children}</div>;
const Tint: React.FC<{ c: string; o?: number }> = ({ c, o = 1 }) => <AbsoluteFill style={{ background: c, opacity: o }} />;
const RED = "#D7263D", GREEN = "#2E9E6E", STAR = "#F5B700";

/** Character standing on the ground (feet) or behind the counter (waist). Breathing + blinking; optional slide-in. */
const Who: React.FC<{ l: Look2; x: number; feet?: number; waist?: number; h?: number; mood?: Mood2; flip?: boolean; seed?: number; enter?: number; dir?: 1 | -1 }> = ({ l, x, feet = 1575, waist, h = 800, mood = "happy", flip, seed = 0, enter, dir = 1 }) => {
  const f = useCurrentFrame();
  const gap = h * (30 / 800);
  const bottom = waist !== undefined ? 1920 - (waist - h * (559 / 800)) - h : 1920 - feet - gap;
  let dx = 0;
  if (enter !== undefined) { if (f < enter) return null; dx = (1 - ease(f, enter, enter + 14)) * 700 * dir; }
  const breathe = 1 + Math.sin(f * 0.1 + seed) * 0.006;
  return (
    <div style={{ position: "absolute", left: x + dx, bottom, transformOrigin: "50% 100%", transform: `scaleY(${breathe})` }}>
      {waist === undefined && <div style={{ position: "absolute", left: h * 0.12, width: h * 0.26, bottom: gap - h * 0.018, height: h * 0.045, borderRadius: "50%", background: "rgba(40,30,20,0.25)" }} />}
      <Person2 look={l} palette={P4} height={h} mood={mood} flip={flip} blink={blinkAt(f, seed)} />
    </div>
  );
};
const Title: React.FC<{ at: number; y: number; size?: number; children: React.ReactNode }> = ({ at, y, size = 70, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = pop(f, at);
  return (
    <Center y={y} style={{ transform: `scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k) }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: P4.text, textAlign: "center", lineHeight: 1.08, padding: "10px 30px 2px", margin: "0 40px", background: "rgba(255,253,246,0.92)", borderRadius: 26 }}>{children}</div>
    </Center>
  );
};
const Pill: React.FC<{ bg?: string; color?: string; size?: number; children: React.ReactNode }> = ({ bg = "#FFFFFF", color = P4.text, size = 46, children }) => (
  <div style={{ display: "inline-block", background: bg, color, border: `4px solid ${INK}`, borderRadius: 999, padding: "6px 26px 0", fontFamily: FONT, fontWeight: 800, fontSize: size, whiteSpace: "nowrap" }}>{children}</div>
);
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 30, padding: "20px 30px", fontFamily: FONT, color: P4.text, boxShadow: "0 12px 28px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Bubble: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 40, padding: "18px 30px 12px", fontFamily: FONT, fontWeight: 800, fontSize: 48, color: P4.text, textAlign: "center", lineHeight: 1.15, boxShadow: "0 10px 24px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
/** Pops its children in at frame `at` (scale from `origin`). */
const PopIn: React.FC<{ at: number; x: number; y: number; rot?: number; origin?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, x, y, rot = 0, origin = "50% 50%", children, style }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return <At x={x} y={y} style={{ transform: `rotate(${rot}deg) scale(${pop(f, at)})`, transformOrigin: origin, ...style }}>{children}</At>;
};
/** Number counting from a → b between frames t0 and t1. */
const count = (f: number, t0: number, t1: number, a: number, b: number) => a + (b - a) * ease(f, t0, t1);
const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: fade(f, 0, 8), overflow: "hidden" }}>{children}</AbsoluteFill>;
};
const Sfx: React.FC<{ at: number; name: string; vol?: number }> = ({ at, name, vol = 0.45 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={45} layout="none"><Audio src={staticFile(`sfx2/${name}.wav`)} volume={vol} /></Sequence>
);
const L = (from: number) => (t: number) => t - from;
const Crowd: React.FC<{ enter?: number; step?: number }> = ({ enter, step = 6 }) => (
  <>
    {([["biker", 0, 1600, 640], ["meenal", 190, 1640, 600], ["family-papa", 370, 1610, 640], ["family-kid", 560, 1650, 420], ["family-mummy", 640, 1640, 600], ["aunty-traveller", 820, 1650, 580]] as const).map(([id, x, feet, h], i) => (
      <Who key={i} l={look(id)} x={x} feet={feet} h={h} mood="happy" flip={i % 2 === 1} seed={i * 1.9} enter={enter !== undefined ? enter + i * step : undefined} dir={i < 3 ? -1 : 1} />
    ))}
  </>
);
const Floaty: React.FC<{ at: number; x: number; y: number; e: string; size?: number }> = ({ at, x, y, e, size = 70 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = f - at;
  return <At x={x} y={y - t * 1.4} style={{ fontSize: size, opacity: Math.max(0, 1 - t / 70), transform: `scale(${pop(f, at)})` }}>{e}</At>;
};

// =====================================================================
// SCENES
// =====================================================================
// P0 · Hook
const S01: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const t1 = l(find(0, "onestar")), t25 = l(find(0, "pachchees")), tB = l(find(0, "bacha"));
  return (
    <Scene>
      <BG id="ep004-dhaba-day" />
      <Who l={GUPTA()} x={80} feet={1600} h={860} mood="happy" seed={1} />
      <PopIn at={t1} x={540} y={760} rot={4}><Phone4 scale={0.85}><Review4 name="Rahul" stars={1} text="Roti kachchi thi." hot /></Phone4></PopIn>
      <Title at={t1} y={290} size={66}><span style={{ color: RED }}>1★</span> review ne bachaya<br />{f >= t25 ? <><span style={{ color: P4.accent }}>{Math.round(count(f, t25, t25 + 12, 0, 25))} saal</span> purana dhaba {f >= tB ? "🤯" : ""}</> : " "}</Title>
      <Sfx at={t1} name="drum2" vol={0.6} /><Sfx at={t25} name="tick2" vol={0.3} /><Sfx at={tB} name="pop2" vol={0.4} />
    </Scene>
  );
};
const S02: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const t1 = l(find(0, "onestar", 1));
  const k = pop(f, 0);
  const shake = f >= t1 && f < t1 + 10 ? Math.sin(f * 3) * 8 : 0;
  return (
    <Scene>
      <BG id="ep004-dhaba-day" />
      <Tint c="rgba(255,244,220,0.55)" />
      <Center y={560} style={{ transform: `translateX(${shake}px) scale(${0.3 + 0.7 * k + (f >= t1 ? 0.08 * pop(f, t1) : 0)})` }}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 340, color: RED, lineHeight: 1 }}>1<span style={{ color: STAR }}>★</span></div></Center>
      {f >= t1 && <Center y={980} style={{ transform: `scale(${pop(f, t1)})` }}><Pill bg={P4.highlight} size={64}>Haan… 1-star ne! 😮</Pill></Center>}
      <Sfx at={1} name="whoosh2" vol={0.4} /><Sfx at={t1} name="stamp2" vol={0.55} />
    </Scene>
  );
};
// P1 · Pehle
const S03: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tF = l(find(1, "food")), tAC = l(find(1, "ac")), tCh = l(find(1, "chamakti"));
  const flicker = f >= tCh ? (Math.floor(f / 3) % 4 === 0 ? 0.25 : 0) : 0.35;
  return (
    <Scene>
      <BG id="ep004-foodcourt" />
      <Tint c="rgba(20,10,40,1)" o={flicker} />
      <Who l={look("biker")} x={520} feet={1640} h={640} mood="happy" seed={2} enter={tF} />
      <Who l={look("meenal")} x={760} feet={1650} h={600} mood="excited" flip seed={3} enter={tF + 6} />
      <Title at={tF} y={280} size={60}>Naya food court{f >= tAC ? <> · <span style={{ color: "#3FA7F5" }}>AC</span> ✨</> : ""}</Title>
      {[0, 1, 2, 3].map((i) => <Floaty key={i} at={tAC + i * 4} x={120 + i * 230} y={620} e="❄️" size={56} />)}
      <Sfx at={tF} name="whoosh2" vol={0.35} /><Sfx at={tAC} name="twinkle2" vol={0.4} /><Sfx at={tCh} name="click2" vol={0.4} />
    </Scene>
  );
};
const S04: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tR = l(find(1, "rating")), tT = l(find(1, "three")), tB = l(find(1, "bikri"));
  const val = count(f, tR, tT + 6, 4.4, 3.4).toFixed(1);
  return (
    <Scene>
      <BG id="ep004-dhaba-day" />
      <Tint c="rgba(120,110,100,1)" o={0.05 + 0.15 * ease(f, 0, 20)} />
      <Who l={GUPTA()} x={330} feet={1560} h={820} mood={f >= tR ? "sad" : "neutral"} seed={1} />
      <PopIn at={tR} x={680} y={290}><RatingBadge4 value={val} width={330} /></PopIn>
      <PopIn at={tB} x={80} y={300}><Pill bg="#FFFFFF" size={44}>Bikri <span style={{ color: RED }}>½</span> 📉</Pill></PopIn>
      <Sfx at={tR} name="pop2" vol={0.35} />{[0, 1, 2].map((i) => <Sfx key={i} at={tR + 6 + i * 6} name="tick2" vol={0.25} />)}<Sfx at={tB} name="meh2" vol={0.4} />
    </Scene>
  );
};
const S05: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tP = l(find(1, "papa")), tZ = l(find(1, "zameen"));
  const swing = f >= tZ ? 6 + Math.sin((f - tZ) * 0.25) * 6 * Math.max(0, 1 - (f - tZ) / 40) : 6;
  return (
    <Scene>
      <BG id="ep004-dhaba-day" />
      <Tint c="rgba(120,110,100,0.12)" />
      <Who l={GUPTA({ prop: "none" })} x={60} feet={1580} h={820} mood="worried" seed={1} />
      <Who l={SONU()} x={560} feet={1600} h={800} mood="worried" flip seed={2} enter={2} />
      {f >= tP && <div style={{ position: "absolute", inset: 0, transform: `scale(${pop(f, tP)})`, transformOrigin: "70% 25%" }}><Bubble style={{ left: 380, top: 300, maxWidth: 640 }}>"Papa, <span style={{ color: RED }}>zameen bech</span> dete hain."</Bubble></div>}
      <PopIn at={tZ} x={760} y={600} rot={swing} origin="50% 0%"><div style={{ background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 10, padding: "8px 18px 2px", fontFamily: FONT, fontWeight: 800, fontSize: 44, color: RED }}>FOR SALE 🪧</div></PopIn>
      <Sfx at={tP} name="pop2" /><Sfx at={tZ} name="meh2" vol={0.4} />
    </Scene>
  );
};
const S06: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tT = l(find(1, "thande"));
  const sway = Math.sin(f * 0.08) * 10;
  return (
    <Scene>
      <BG id="ep004-dhaba-night" zoom={1 + 0.06 * ease(f, 0, 110)} />
      <div style={{ position: "absolute", left: 460 - 70 + sway, top: 795 - 70, width: 140, height: 140, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,220,120,0.55), rgba(255,220,120,0))" }} />
      <Who l={GUPTA({ prop: "none" })} x={430} feet={1560} h={760} mood="sad" seed={1} />
      <Title at={tT} y={290} size={56}>Raat bhar… <span style={{ color: "#7FB3D5" }}>thanda tandoor</span> 🌙</Title>
      <Sfx at={tT} name="meh2" vol={0.3} />
    </Scene>
  );
};
// P2 · Turning point
const S07: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tR = l(find(2, "review")), tS = l(find(2, "sonu")), tD = l(find(2, "delete"));
  const shake = f >= tD && f < tD + 12 ? Math.sin(f * 3) * 7 : 0;
  return (
    <Scene>
      <BG id="ep004-dhaba-night" />
      <Who l={GUPTA({ prop: "none" })} x={20} feet={1580} h={800} mood="neutral" seed={1} />
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${f >= tS && f < tS + 14 ? Math.sin(f * 2.5) * 6 : 0}px)` }}><Who l={SONU()} x={460} feet={1600} h={820} mood={f >= tS ? "angry" : "worried"} flip seed={2} /></div>
      {f >= tS && <At x={820} y={720} style={{ fontSize: 90, transform: `scale(${pop(f, tS) * (1 + Math.sin(f * 0.4) * 0.08)})` }}>💢</At>}
      <PopIn at={tR} x={60} y={280}><Phone4 scale={0.8}><Review4 name="Rahul" stars={1} text="Roti kachchi thi." hot /></Phone4></PopIn>
      {f >= tD && <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px) scale(${pop(f, tD)})`, transformOrigin: "75% 25%" }}><Bubble style={{ left: 520, top: 380 }}>"<span style={{ color: RED }}>Delete</span> karwaate hain!" 😠</Bubble></div>}
      <Sfx at={tR} name="ding2" vol={0.5} /><Sfx at={tS} name="meh2" vol={0.35} /><Sfx at={tD} name="stamp2" vol={0.5} />
    </Scene>
  );
};
const S08: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tA = l(find(2, "aap")), tU = l(find(2, "us")), tG = l(find(2, "galti")), tAg = l(find(2, "agli"));
  const seg = (t: number, s: React.ReactNode) => (f >= t ? <span style={{ opacity: Math.min(1, (f - t) / 6) }}>{s} </span> : null);
  return (
    <Scene>
      <BG id="ep004-dhaba-night" />
      <Who l={GUPTA({ prop: "phone", glasses: true })} x={40} feet={1600} h={860} mood={f >= tG ? "happy" : "neutral"} seed={1} />
      <At x={520} y={290}><Phone4 scale={0.95}>
        <Review4 name="Rahul" stars={1} text="Roti kachchi thi." />
        {f >= tA && <Reply4 text={<>{seg(tA, "Aap sahi ho beta.")}{seg(tU, "Us din tandoor pe naya ladka tha.")}{seg(tG, <b>Galti humari hai.</b>)}{seg(tAg, "Agli baar aaiye… khana humari taraf se. 🙏")}</>} />}
      </Phone4></At>
      {[tA, tU, tG, tAg].map((t, i) => <Sfx key={i} at={t} name="click2" vol={0.35} />)}<Sfx at={tG} name="ding2" vol={0.35} />
    </Scene>
  );
};
const S09: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tS = l(find(2, "social")), tA = l(find(2, "aisa"));
  const up = ease(f, 0, 14);
  return (
    <Scene>
      <BG id="ep004-dhaba-day" />
      <Tint c="rgba(255,244,220,0.6)" />
      <At x={420} y={300 + (1 - up) * 900} style={{ transform: "rotate(-2deg)" }}><SocialPost4 width={600} viral={f >= tA} /></At>
      <Who l={look("rahul-foodie")} x={30} feet={1620} h={780} mood={f >= tA ? "excited" : "happy"} seed={2} />
      {["❤️", "🔁", "💬", "❤️", "🔁", "❤️"].map((e, i) => <Floaty key={i} at={tS + i * 5} x={[80, 300, 250, 960, 900, 160][i]} y={[430, 520, 660, 1220, 1300, 560][i]} e={e} />)}
      <Sfx at={2} name="whoosh2" vol={0.35} />{[0, 1, 2].map((i) => <Sfx key={i} at={tS + i * 5} name="pop2" vol={0.3} />)}<Sfx at={tA} name="twinkle2" vol={0.4} />
    </Scene>
  );
};
const S10: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tA = l(find(2, "assi"));
  return (
    <Scene>
      <BG id="ep004-dhaba-day" />
      <Crowd enter={0} step={5} />
      <Who l={GUPTA()} x={830} feet={1460} h={560} mood="surprised" flip seed={1} />
      <Title at={0} y={290} size={70}>2 hafte → <span style={{ color: GREEN }}>{Math.round(count(f, tA - 10, tA + 4, 0, 80))}</span> naye log 🚶‍♂️🚶‍♀️</Title>
      {[0, 1, 2, 3].map((i) => <Sfx key={i} at={i * 5} name="tick2" vol={0.2} />)}<Sfx at={tA + 4} name="ching2" vol={0.5} />
    </Scene>
  );
};
// P3 · Concept
const S11: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tP = l(find(3, "pratfall")), tY = l(find(3, "yaani")), tPs = l(find(3, "psychologist")), tAc = l(find(3, "achhe"));
  return (
    <Scene>
      <BG id="ep004-concept" />
      {f >= tP && <Center y={320} style={{ transform: `scale(${pop(f, tP)})` }}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 124, color: P4.text, textAlign: "center", lineHeight: 0.95 }}>PRATFALL<br />EFFECT</div></Center>}
      {f >= tY && <Center y={610 + (1 - ease(f, tY, tY + 10)) * 120} style={{ opacity: ease(f, tY, tY + 8) }}><Card style={{ textAlign: "center", fontSize: 50, fontWeight: 800, background: P4.highlight }}>Galti maan lo…<br />bharosa badh jaata hai 🤝</Card></Center>}
      {f >= tPs && <Center y={930 + (1 - ease(f, tPs, tPs + 10)) * 120} style={{ opacity: ease(f, tPs, tPs + 8) }}><Card style={{ textAlign: "center", padding: "16px 36px" }}><div style={{ fontSize: 30, opacity: 0.7, fontWeight: 600 }}>Psychologist</div><div style={{ fontSize: 58, fontWeight: 800 }}>Elliot Aronson</div><div style={{ fontSize: 32, fontWeight: 800, color: P4.primary }}>1966</div>{f >= tAc && <div style={{ fontSize: 36, fontWeight: 800, marginTop: 8, opacity: ease(f, tAc, tAc + 8) }}>Achha insaan + chhoti galti = <span style={{ color: GREEN }}>aur apna</span> 💛</div>}</Card></Center>}
      <Sfx at={tP} name="drum2" vol={0.6} /><Sfx at={tY} name="pop2" /><Sfx at={tPs} name="ding2" vol={0.4} /><Sfx at={tAc} name="twinkle2" vol={0.3} />
    </Scene>
  );
};
const S12: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tAd = l(find(3, "ad")), tK = l(find(3, "kamzori")), tM = l(find(3, "munafe"));
  const drop = ease(f, tAd, tAd + 12);
  return (
    <Scene>
      <BG id="ep004-concept" />
      <PopIn at={2} x={60} y={300}><Pill bg="#FFFFFF" size={44}>🚗 Avis · America</Pill></PopIn>
      {f >= tAd && <At x={60} y={300 + (1 - drop) * -600} style={{ opacity: drop }}><AdPoster4 width={540} /></At>}
      <PopIn at={6} x={500} y={850}><ProfitBars4 width={520} profit={f >= tM} /></PopIn>
      {f >= tK && <PopIn at={tK} x={90} y={1230}><Pill bg={P4.highlight} size={44}>Kamzori khud maan li 🙌</Pill></PopIn>}
      <Sfx at={tAd} name="whoosh2" vol={0.4} /><Sfx at={tK} name="pop2" /><Sfx at={tM} name="ching2" vol={0.55} />
    </Scene>
  );
};
const S13: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tS = l(find(3, "shaq")), tG = l(find(3, "galti", 1)), tB = l(find(3, "bharosa", 1));
  const grey = ease(f, tG, tG + 10);
  return (
    <Scene>
      <BG id="ep004-concept" />
      <PopIn at={2} x={70} y={360} style={{ width: 440, filter: `grayscale(${grey})`, opacity: 1 - 0.35 * grey }}><Card style={{ textAlign: "center", background: "#F1F1F1" }}><div style={{ fontSize: 110 }}>😇✨</div><div style={{ fontSize: 46, fontWeight: 800 }}>"Perfect"</div><div style={{ fontSize: 40, fontWeight: 800, color: RED, opacity: f >= tS ? 1 : 0 }}>= shaq 🤨</div></Card></PopIn>
      <PopIn at={tG} x={570} y={360} style={{ width: 440, filter: f >= tB ? `drop-shadow(0 0 ${18 + Math.sin(f * 0.2) * 8}px rgba(255,210,63,0.9))` : undefined }}><Card style={{ textAlign: "center", background: "#E7F7EC" }}><div style={{ fontSize: 110 }}>🙏</div><div style={{ fontSize: 46, fontWeight: 800 }}>"Galti humari"</div><div style={{ fontSize: 40, fontWeight: 800, color: GREEN, opacity: f >= tB ? 1 : 0 }}>= bharosa 🤝</div></Card></PopIn>
      {f >= tB && <At x={60} y={950} style={{ width: 960, opacity: ease(f, tB, tB + 8) }}><Card style={{ textAlign: "center", fontSize: 52, fontWeight: 800 }}>Perfect dikhne wale pe shaq… <span style={{ color: P4.primary }}>galti maanne wale pe bharosa</span></Card></At>}
      <Sfx at={tS} name="meh2" vol={0.35} /><Sfx at={tG} name="pop2" /><Sfx at={tB} name="twinkle2" vol={0.45} />
    </Scene>
  );
};
// P4 · Badlaav
const S14: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tH = l(find(4, "har")), tJ = l(find(4, "jawab")), tA = l(find(4, "achha")), tB = l(find(4, "bura"));
  return (
    <Scene>
      <BG id="ep004-counter" />
      <Who l={GUPTA({ prop: "phone", glasses: true })} x={40} waist={1290} h={860} mood="happy" seed={1} />
      <PopIn at={tH} x={560} y={290}><Phone4 scale={0.92}>
        <Review4 name="Neha" stars={5} text="Dal makhani 👌" scale={0.85} />{f >= tJ && <Reply4 scale={0.85} text="Shukriya beti! Phir aana 🙏" />}
        {f >= tA && <Review4 name="Vikas" stars={2} text="Late mila khana" scale={0.85} />}{f >= tB && <Reply4 scale={0.85} text="Maafi, galti humari. Agli baar jaldi 🙏" />}
      </Phone4></PopIn>
      <CounterFront4 />
      <Sfx at={tH} name="pop2" vol={0.35} /><Sfx at={tJ} name="ding2" vol={0.35} /><Sfx at={tA} name="click2" vol={0.35} /><Sfx at={tB} name="ding2" vol={0.35} />
    </Scene>
  );
};
const S15: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tBo = l(find(4, "board")), tK = l(find(4, "khana", 1)), tD = l(find(4, "daam")), tH = l(find(4, "himmat"));
  const swing = f >= tBo ? Math.sin((f - tBo) * 0.3) * 8 * Math.max(0, 1 - (f - tBo) / 30) : 0;
  return (
    <Scene>
      <BG id="ep004-counter" />
      {f >= tBo && <At x={260} y={330} style={{ transform: `rotate(${swing}deg) scale(${pop(f, tBo)})`, transformOrigin: "50% 0%" }}><CounterBoard4 width={560} /></At>}
      <Who l={GUPTA()} x={560} waist={1290} h={820} mood={f >= tH ? "excited" : "happy"} flip seed={1} />
      {f >= tK && <PopIn at={tK} x={60} y={900} origin="0% 50%"><Card style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.25 }}>Khana wahi ✓<br /><span style={{ opacity: f >= tD ? 1 : 0 }}>Daam wahi ✓</span><br /><span style={{ opacity: f >= tH ? 1 : 0 }}>Kharcha: <span style={{ color: P4.accent }}>himmat 💪</span></span></Card></PopIn>}
      <CounterFront4 />
      <Sfx at={tBo} name="stamp2" vol={0.4} /><Sfx at={tK} name="tick2" vol={0.4} /><Sfx at={tD} name="tick2" vol={0.4} /><Sfx at={tH} name="ding2" vol={0.45} />
    </Scene>
  );
};
// P5 · Result
const S16: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tT = l(find(5, "three")), tF = l(find(5, "four", 1)), tB = l(find(5, "bikri"));
  const v = count(f, tF, tF + 12, 3.4, 4.6).toFixed(1);
  return (
    <Scene>
      <BG id="ep004-dhaba-day" />
      <Crowd />
      <PopIn at={2} x={60} y={290}><Card style={{ textAlign: "center", padding: "14px 30px" }}><div style={{ fontSize: 34, fontWeight: 800, opacity: 0.7 }}>6 mahine</div><div style={{ fontSize: 84, fontWeight: 800 }}>{f >= tT ? <>{f >= tF ? <s style={{ color: RED }}>3.4</s> : <span style={{ color: RED }}>3.4</span>}{f >= tF && <> → <span style={{ color: GREEN }}>{v}</span></>}<span style={{ color: STAR }}>★</span></> : <span style={{ opacity: 0.3 }}>…★</span>}</div></Card></PopIn>
      <PopIn at={tB} x={620} y={310}><Pill bg={P4.highlight} size={54}>Bikri × 2 📈</Pill></PopIn>
      <Sfx at={tT} name="pop2" vol={0.35} /><Sfx at={tF} name="ching2" vol={0.55} /><Sfx at={tB} name="twinkle2" vol={0.4} />
    </Scene>
  );
};
const S17: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tAb = l(find(5, "ab")), tL = l(find(5, "likhta"));
  return (
    <Scene>
      <BG id="ep004-counter" />
      <Who l={GUPTA({ prop: "none" })} x={10} waist={1290} h={840} mood="excited" seed={1} />
      <Who l={SONU()} x={430} waist={1290} h={820} mood="happy" seed={2} />
      <PopIn at={tAb} x={700} y={300}><Phone4 scale={0.7}><Review4 name="Pooja" stars={4} text="Garam roti!" scale={0.9} />{f >= tL && <Reply4 scale={0.9} text="Dhanyavaad! — Sonu 😊" />}</Phone4></PopIn>
      <CounterFront4 />
      <Sfx at={tAb} name="pop2" vol={0.35} /><Sfx at={tL} name="twinkle2" vol={0.45} />
    </Scene>
  );
};
// P6 · Closing + CTA
const S18: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tM = l(find(6, "maanne")), tA = l(find(6, "aapne")), tC = l(find(6, "comment")), tF = l(find(6, "follow"));
  return (
    <Scene>
      <BG id="ep004-dhaba-day" />
      <Tint c="rgba(255,200,120,0.14)" />
      <Who l={GUPTA()} x={80} feet={1600} h={820} mood="excited" seed={1} />
      <Who l={SONU({ prop: "none" })} x={520} feet={1610} h={800} mood="excited" flip seed={2} />
      <At x={60} y={600} style={{ width: 960, opacity: pop(f, 2), transform: `scale(${0.9 + 0.1 * pop(f, 2)})` }}><Card style={{ textAlign: "center", fontSize: 52, fontWeight: 800 }}>Galti chhupane se grahak jaata hai…{f >= tM && <> <span style={{ color: P4.primary }}>maanne se laut aata hai</span></>}</Card></At>
      <PopIn at={tA} x={60} y={290}><Pill bg={P4.highlight} size={36}>💬 Aapne kab kaha "Galti humari hai"? 👇</Pill></PopIn>
      <PopIn at={tF} x={420} y={400}><Pill bg={P4.primary} color="#FFFFFF" size={36}>➕ Follow · Sujhaav Sakha</Pill></PopIn>
      <Sfx at={tM} name="ding2" vol={0.4} /><Sfx at={tA} name="pop2" vol={0.35} /><Sfx at={tC} name="pop2" /><Sfx at={tF} name="ching2" vol={0.5} />
    </Scene>
  );
};

// =====================================================================
export const Ep004_2: React.FC = () => {
  const cuts = [
    0, find(0, "haan"),
    paraStart(1), find(1, "gupta"), find(1, "beta"), find(1, "gupta", 1),
    paraStart(2), find(2, "gupta"), find(2, "grahak"), find(2, "do"),
    paraStart(3), find(3, "america"), find(3, "perfect"),
    paraStart(4), find(4, "counter"),
    paraStart(5), find(5, "aur"),
    paraStart(6),
    END,
  ].map((c, i) => (i === 0 ? 0 : Math.max(0, c - 4)));
  for (let i = 1; i < cuts.length; i++) if (cuts[i] < cuts[i - 1] + 10) cuts[i] = cuts[i - 1] + 10;
  const scenes: React.FC<{ from: number }>[] = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18];
  return (
    <AbsoluteFill style={{ backgroundColor: P4.bg }}>
      {scenes.map((S, i) => (
        <Sequence key={i} from={cuts[i]} durationInFrames={cuts[i + 1] - cuts[i] + (i < scenes.length - 1 ? 10 : 0)}>
          <S from={cuts[i]} />
        </Sequence>
      ))}
      <Watermark2 top={140} />
      <Audio src={staticFile("audio2/ep004_2.mp3")} />
      <Captions2
        words={words}
        palette={P4}
        keywords={["onestar", "pachchees", "food", "court", "three", "four", "six", "aadhi", "zameen", "thande", "delete", "galti", "social", "media", "assi", "pratfall", "effect", "aronson", "avis", "munafe", "bharosa", "jawab", "board", "himmat", "dugni", "sonu", "sujhaav"]}
      />
    </AbsoluteFill>
  );
};
