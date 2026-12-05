// Episode 3 · "Dikhti Mehnat" — Labour Illusion (home tuition, Sangeeta ma'am)
// All animations are triggered by the exact spoken word (words2.json from Whisper chunks + align2.py, hand-checked).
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
import { P3, INK, FONT, PhoneMsg3, ReportCard3, Notebook3, ProgressCard3, CoinJars3 } from "./props";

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
export const EP003_DURATION = END;

// ---------------- building blocks ----------------
const BG: React.FC<{ id: string }> = ({ id }) => <Img src={staticFile(`backgrounds2/rendered/${id}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />;
const look = (id: string, extra: Partial<Look2> = {}): Look2 => ({ ...castLook2(id, P3), ...extra });
const SANGEETA = (extra: Partial<Look2> = {}) => look("sangeeta", extra);
const CARDIGAN: Partial<Look2> = { over: "#8E3B46", overType: "sweater", shirt: "#E2A93B" };
const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>;
const Center: React.FC<{ y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, children, style }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", ...style }}>{children}</div>;
const Tint: React.FC<{ c: string; o?: number }> = ({ c, o = 1 }) => <AbsoluteFill style={{ background: c, opacity: o }} />;

/** Character standing on the ground (feet) or behind furniture (waist). Breathing + blinking; optional slide-in / fade-out. */
const Who: React.FC<{ l: Look2; x: number; feet?: number; waist?: number; h?: number; mood?: Mood2; flip?: boolean; seed?: number; enter?: number; dir?: 1 | -1; leave?: number; leaveDir?: 1 | -1; leaveDur?: number }> = ({ l, x, feet = 1575, waist, h = 800, mood = "happy", flip, seed = 0, enter, dir = 1, leave, leaveDir = 1, leaveDur = 14 }) => {
  const f = useCurrentFrame();
  const gap = h * (30 / 800);
  const bottom = waist !== undefined ? 1920 - (waist - h * (559 / 800)) - h : 1920 - feet - gap;
  let dx = 0, op = 1;
  if (enter !== undefined) { const k = ease(f, enter, enter + 14); dx = (1 - k) * 700 * dir; op = f >= enter ? 1 : 0; }
  if (leave !== undefined && f >= leave) { const k = ease(f, leave, leave + leaveDur); dx += k * 160 * leaveDir; op *= 1 - k; }
  if (op <= 0) return null;
  const breathe = 1 + Math.sin(f * 0.1 + seed) * 0.006;
  return (
    <div style={{ position: "absolute", left: x + dx, bottom, opacity: op, transformOrigin: "50% 100%", transform: `scaleY(${breathe})` }}>
      {waist === undefined && <div style={{ position: "absolute", left: h * 0.12, width: h * 0.26, bottom: gap - h * 0.018, height: h * 0.045, borderRadius: "50%", background: "rgba(40,50,40,0.25)" }} />}
      <Person2 look={l} palette={P3} height={h} mood={mood} flip={flip} blink={blinkAt(f, seed)} />
    </div>
  );
};
const Title: React.FC<{ at: number; y: number; size?: number; children: React.ReactNode }> = ({ at, y, size = 72, children }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  return (
    <Center y={y} style={{ transform: `scale(${0.6 + 0.4 * k})`, opacity: k }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: P3.text, textAlign: "center", lineHeight: 1.08, padding: "10px 30px 2px", margin: "0 40px", background: "rgba(255,253,246,0.9)", borderRadius: 26 }}>{children}</div>
    </Center>
  );
};
const Pill: React.FC<{ bg?: string; color?: string; size?: number; children: React.ReactNode }> = ({ bg = "#FFFFFF", color = P3.text, size = 46, children }) => (
  <div style={{ display: "inline-block", background: bg, color, border: `4px solid ${INK}`, borderRadius: 999, padding: "6px 26px 0", fontFamily: FONT, fontWeight: 800, fontSize: size, whiteSpace: "nowrap" }}>{children}</div>
);
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 30, padding: "20px 30px", fontFamily: FONT, color: P3.text, boxShadow: "0 12px 28px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Bubble: React.FC<{ children: React.ReactNode; thought?: boolean; style?: React.CSSProperties }> = ({ children, thought, style }) => (
  <div style={{ position: "absolute", background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: thought ? 80 : 40, padding: "18px 30px 12px", fontFamily: FONT, fontWeight: 800, fontSize: 50, color: P3.text, textAlign: "center", lineHeight: 1.15, boxShadow: "0 10px 24px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const PopIn: React.FC<{ at: number; origin?: string; children: React.ReactNode }> = ({ at, origin = "50% 50%", children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return <div style={{ position: "absolute", inset: 0, transform: `scale(${pop(f, at)})`, transformOrigin: origin }}>{children}</div>;
};
/** Scene wrapper: 8-frame fade-in (the previous scene keeps playing underneath → cross-fade). */
const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: fade(f, 0, 8), overflow: "hidden" }}>{children}</AbsoluteFill>;
};
const Sfx: React.FC<{ at: number; name: string; vol?: number }> = ({ at, name, vol = 0.45 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={45} layout="none"><Audio src={staticFile(`sfx2/${name}.wav`)} volume={vol} /></Sequence>
);
const L = (from: number) => (t: number) => t - from;
const Table: React.FC = () => <div style={{ position: "absolute", left: 420, top: 1180, width: 560, height: 36, background: "#9C6B45", border: `3px solid ${INK}`, borderRadius: 6 }} />;

/** Two rows of low desks with 10 kids. gone[i] = frame when kid i leaves (walks off right); ticks = marks shown from `tickAt`. */
const KIDS = ["riya", "student-boy", "student-girl2", "student-boy2", "kid-boy", "student-girl2", "riya", "student-boy2", "student-boy", "kid-girl"];
const Desk: React.FC<{ y: number; h?: number }> = ({ y, h = 80 }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top: y, height: h, background: "#B07A4F", border: `4px solid ${INK}`, borderRadius: 10, boxShadow: "inset 0 10px 0 rgba(255,255,255,0.15)" }} />
);
const Class: React.FC<{ enter?: (i: number) => number | undefined; gone?: (i: number) => number | undefined; leaveDur?: number; ticks?: boolean[]; tickAt?: number; mood?: Mood2 }> = ({ enter = () => undefined, gone = () => undefined, leaveDur, ticks, tickAt = 0, mood = "happy" }) => {
  const f = useCurrentFrame();
  const kidPop = (i: number, el: React.ReactNode) => {
    const e = enter(i);
    if (e !== undefined && f < e) return null;
    const s = e !== undefined ? pop(f, e) : 1;
    return <div key={i} style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - s) * 60}px)`, opacity: Math.min(1, s * 1.5) }}>{el}</div>;
  };
  return (
    <>
      {KIDS.slice(0, 5).map((id, i) => kidPop(i, <Who l={look(id)} x={90 + i * 180} waist={1350} h={400} mood={mood} seed={i * 1.7} leave={gone(i)} leaveDur={leaveDur} />))}
      <Desk y={1320} h={70} />
      {KIDS.slice(5).map((id, i) => kidPop(i + 5, <Who l={look(id)} x={40 + i * 190} waist={1480} h={460} mood={mood} flip={i % 2 === 1} seed={i * 2.3 + 1} leave={gone(i + 5)} leaveDur={leaveDur} />))}
      <Desk y={1450} h={90} />
      {ticks && f >= tickAt && ticks.map((t, i) => <div key={i} style={{ position: "absolute", left: i < 5 ? 150 + i * 180 : 110 + (i - 5) * 190, top: i < 5 ? 1030 : 1110, fontSize: 52, transform: `scale(${pop(f, tickAt + i * 2)})` }}>{t ? "✅" : "❌"}</div>)}
    </>
  );
};

// =====================================================================
// SCENES
// =====================================================================
// P0 · Hook
const S01: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tDas = l(find(0, "das"));
  return (
    <Scene>
      <BG id="ep003-tuition-day" />
      <Who l={SANGEETA({ prop: "chalk" })} x={430} waist={1330} h={780} mood="happy" seed={1} />
      <Class enter={(i) => tDas - 4 + i * 2} />
      <Title at={tDas} y={680} size={72}>Har saal <span style={{ color: P3.primary }}>10</span> naye bachche 🎒</Title>
      <Sfx at={tDas} name="pop2" vol={0.5} />
      {Array.from({ length: 5 }).map((_, i) => <Sfx key={i} at={tDas + i * 4} name="tick2" vol={0.2} />)}
    </Scene>
  );
};
const S02: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tTeen = l(find(0, "teen")), tAath = l(find(0, "aath"));
  const leaving = [1, 2, 3, 4, 5, 7, 8, 9];
  return (
    <Scene>
      <BG id="ep003-tuition-day" />
      {f >= tTeen && <At x={640} y={300} style={{ transform: `scale(${pop(f, tTeen)})` }}><Pill bg={P3.highlight} size={44}>📅 3 mahine baad…</Pill></At>}
      <Who l={SANGEETA({ prop: "none" })} x={430} waist={1330} h={780} mood={f >= tAath ? "sad" : "neutral"} seed={1} />
      <Class gone={(i) => (leaving.includes(i) ? tAath + leaving.indexOf(i) * 5 : undefined)} leaveDur={26} />
      <Title at={tAath} y={680} size={72}>3 mahine → <span style={{ color: "#D7263D" }}>8 chale gaye</span> 😞</Title>
      <Sfx at={tTeen} name="pop2" /><Sfx at={tAath} name="whoosh2" vol={0.5} /><Sfx at={tAath + 8} name="meh2" vol={0.35} />
    </Scene>
  );
};
const S03: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tM = l(find(0, "marks")), tPhir = l(find(0, "phir"));
  const cards: [string, number, number, number, number][] = [["Aman", 52, 71, -10, 90], ["Tanu", 48, 66, -4, 330], ["Monu", 55, 74, 4, 570], ["Neha", 60, 78, 10, 800]];
  return (
    <Scene>
      <BG id="ep003-tuition-day" />
      <Tint c="rgba(243,239,226,0.65)" />
      {cards.map(([n, a, b, r, x], i) => { const t = tM + i * 3; return f >= t && <At key={n} x={x - 40} y={560} style={{ transform: `translateY(${(1 - ease(f, t, t + 10)) * 400}px)`, opacity: ease(f, t, t + 6) }}><ReportCard3 name={n} from={a} to={b} rot={r} /></At>; })}
      <Who l={SANGEETA({ prop: "none" })} x={300} feet={1600} h={820} mood={f >= tPhir ? "sad" : "surprised"} seed={1} />
      <Title at={tM} y={300} size={66}>Marks <span style={{ color: "#2E9E6E" }}>achhe</span> ↑{f >= tPhir && <>… phir bhi <span style={{ color: "#D7263D" }}>chale gaye?!</span> 🤔</>}</Title>
      {cards.map((_, i) => <Sfx key={i} at={tM + i * 3} name="pop2" vol={0.3} />)}
      <Sfx at={tPhir} name="stamp2" vol={0.5} />
    </Scene>
  );
};
// P1 · Pehle
const S04: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tP = l(find(1, "pandrah")), tB = l(find(1, "baarah")), tLaal = l(find(1, "laal")), tDo = l(find(1, "do"));
  return (
    <Scene>
      <BG id="ep003-tuition-night" />
      <Who l={SANGEETA({ ...CARDIGAN, prop: f >= tLaal ? "redpen" : "none" })} x={280} waist={1215} h={780} mood="neutral" seed={1} />
      <Table />
      <Title at={tP} y={290} size={66}><span style={{ color: P3.accent }}>15 saal</span> se tuition{f >= tB && <><br />raat <span style={{ color: P3.accent }}>12 baje</span> tak ✍️</>}</Title>
      {f >= tDo && <At x={560} y={560} style={{ transform: `scale(${pop(f, tDo)})` }}><Pill bg={P3.highlight} size={40}>Har sawaal × 2 🔁</Pill></At>}
      <Sfx at={tP} name="pop2" /><Sfx at={tB} name="tick2" vol={0.4} /><Sfx at={tDo} name="pop2" vol={0.35} />
    </Scene>
  );
};
const S05: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tMa = l(find(1, "maam", 0 + 1)), tPata = l(find(1, "pata")), tKya = l(find(1, "kya"));
  return (
    <Scene>
      <BG id="ep003-home-gate" />
      <Who l={SANGEETA({ prop: "none" })} x={380} feet={1400} h={700} mood={f >= tKya ? "sad" : "neutral"} seed={1} />
      <Who l={look("office-man", { prop: "schoolbag" })} x={600} feet={1620} h={780} mood="neutral" flip seed={3} enter={0} />
      <PopIn at={tMa} origin="70% 100%"><Bubble style={{ left: 260, top: 300, maxWidth: 760 }}>"Ma'am, aap padhati toh achha ho…{f >= tPata && <><br />par pata hi nahi chalta, <span style={{ color: "#D7263D" }}>kya padhaya</span>"</>}</Bubble></PopIn>
      <Sfx at={tMa} name="pop2" vol={0.4} /><Sfx at={tKya} name="meh2" vol={0.35} />
    </Scene>
  );
};
const S06: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tC = l(find(1, "chaar")), tK = l(find(1, "khush"));
  return (
    <Scene>
      <BG id="ep003-big-coaching" />
      <Who l={look("student-boy2", { prop: "schoolbag" })} x={440} feet={1600} h={520} mood="happy" seed={4} enter={0} />
      <Who l={look("smart-woman")} x={60} feet={1640} h={720} mood={f >= tK ? "happy" : "neutral"} seed={5} />
      <Who l={look("dadi")} x={760} feet={1640} h={700} mood={f >= tK ? "happy" : "neutral"} flip seed={6} />
      {f >= tK && [[150, 820], [870, 830]].map(([x, y], i) => <At key={i} x={x} y={y} style={{ fontSize: 56, transform: `scale(${pop(f, tK + i * 3)})` }}>📱✅</At>)}
      <Title at={tC} y={290} size={62}>₹4,000 fees…{f >= tK && <> phir bhi <span style={{ color: "#2E9E6E" }}>khush</span> 🤷</>}</Title>
      <Sfx at={4} name="whoosh2" vol={0.35} /><Sfx at={tC} name="ching2" vol={0.45} /><Sfx at={tK} name="ding2" vol={0.35} />
    </Scene>
  );
};
// P2 · Turning point
const S07: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tMsg = l(find(2, "message")), tAaj = l(find(2, "aaj")), tA = l(find(2, "athaarah")), tW = l(find(2, "wahan")), tS = l(find(2, "sukoon"));
  return (
    <Scene>
      <BG id="ep003-tuition-night" />
      <Who l={look("aarav", { prop: "none" })} x={620} waist={1215} h={660} mood="neutral" seed={2} />
      <Table />
      <Who l={SANGEETA({ ...CARDIGAN, prop: "none" })} x={60} feet={1600} h={820} mood={f >= tS ? "happy" : "neutral"} seed={1} />
      {f >= tMsg && <At x={560} y={290} style={{ transform: `rotate(4deg) scale(${pop(f, tMsg)})`, transformOrigin: "50% 100%" }}><PhoneMsg3 app="TOPPERS ACADEMY" tone="blue" scale={0.78} lines={f >= tAaj ? <>Aaj ka test:<br />{f >= tA ? <span style={{ color: "#2E9E6E" }}>18/25 ✓</span> : "…"}</> : <>…</>} /></At>}
      {f >= tW && <At x={80} y={300} style={{ width: 440, transform: `scale(${pop(f, tW)})` }}><Pill bg="#FFFFFF" size={34}>Padhai kabhi dekhi nahi 🤷</Pill></At>}
      {f >= tS && <At x={260} y={760 - (f - tS) * 1.5} style={{ fontSize: 90, opacity: Math.max(0, 1 - (f - tS) / 70), transform: `scale(${pop(f, tS)})` }}>💚</At>}
      <Sfx at={tMsg} name="ding2" vol={0.45} /><Sfx at={tA} name="pop2" /><Sfx at={tS} name="twinkle2" vol={0.35} />
    </Scene>
  );
};
const S08: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tAaya = l(find(2, "aaya", 1)), tM = l(find(2, "mehnat", 1)), tSab = l(find(2, "saboot"));
  return (
    <Scene>
      <BG id="ep003-tuition-night" />
      <Tint c="rgba(255,233,168,0.18)" o={fade(f, 0, 10)} />
      <Who l={SANGEETA({ ...CARDIGAN, prop: "none" })} x={160} feet={1600} h={900} mood="excited" seed={1} />
      <At x={520} y={720} style={{ fontSize: 130, transform: `scale(${pop(f, 2)})` }}>💡</At>
      {f >= tAaya && <At x={60} y={300} style={{ width: 960, transform: `scale(${0.85 + 0.15 * pop(f, tAaya)})` }}><Card style={{ textAlign: "center", fontSize: 58, fontWeight: 800 }}>Parents ko mehnat nahi…{f >= tM && <><br /><span style={{ color: P3.primary }}>mehnat ka <span style={{ background: f >= tSab ? P3.highlight : "transparent", borderRadius: 12, padding: "0 8px" }}>saboot</span></span> chahiye ✨</>}</Card></At>}
      <Sfx at={2} name="twinkle2" vol={0.5} /><Sfx at={tSab} name="ding2" vol={0.5} />
    </Scene>
  );
};
// P3 · Concept
const S09: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tL = l(find(3, "labour")), tY = l(find(3, "yaani")), tW = l(find(3, "wahi"));
  return (
    <Scene>
      <BG id="ep003-concept" />
      <Center y={320} style={{ transform: `scale(${pop(f, tL, 9)})`, opacity: pop(f, tL, 9) }}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 124, color: P3.text, textAlign: "center", lineHeight: 0.95 }}>LABOUR<br />ILLUSION</div></Center>
      {f >= tY && <Center y={600} style={{ transform: `scale(${pop(f, tY)})` }}><Card style={{ textAlign: "center", fontSize: 50, fontWeight: 800, background: P3.highlight, maxWidth: 880 }}>Jo mehnat <span style={{ color: P3.primary }}>dikhe</span>…{f >= tW && <><br />wahi mehnat maani jaati hai</>}</Card></Center>}
      <Center y={900} style={{ opacity: fade(f, tY, 10) }}><div style={{ fontSize: 150, transform: `scale(${1 + 0.04 * Math.sin(f * 0.15)})` }}>👁️ + 💪 = ✨</div></Center>
      <Sfx at={tL} name="drum2" vol={0.6} /><Sfx at={tY} name="pop2" /><Sfx at={tW} name="ding2" vol={0.4} />
    </Scene>
  );
};
const S10: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tR = l(find(3, "research"));
  return (
    <Scene>
      <BG id="ep003-concept" />
      <Center y={330} style={{ opacity: pop(f, 0, 9) }}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 84, color: P3.text, textAlign: "center", lineHeight: 0.95 }}>LABOUR ILLUSION</div></Center>
      <Center y={560} style={{ transform: `translateY(${(1 - ease(f, 0, 12)) * 140}px)`, opacity: ease(f, 0, 8) }}><Card style={{ textAlign: "center", padding: "20px 40px" }}><div style={{ fontSize: 34, opacity: 0.7, fontWeight: 600 }}>{f >= tR ? "Research 🔬" : "Harvard"}</div><div style={{ fontSize: 58, fontWeight: 800 }}>Michael Norton</div><div style={{ fontSize: 40, fontWeight: 800, opacity: 0.6 }}>&</div><div style={{ fontSize: 58, fontWeight: 800 }}>Ryan Buell</div><div style={{ fontSize: 34, fontWeight: 800, color: P3.primary }}>Harvard Business School · 2011</div></Card></Center>
      <Sfx at={2} name="ding2" vol={0.4} /><Sfx at={tR} name="pop2" vol={0.35} />
    </Scene>
  );
};
const S11: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tD = l(find(3, "dikhte")), tP = l(find(3, "paise"));
  return (
    <Scene>
      <BG id="ep003-concept" />
      <At x={160} y={420} style={{ opacity: ease(f, 0, 8) }}><CoinJars3 coins={f >= tP ? 8 : f >= tD ? 3 : 0} /></At>
      <At x={60} y={1000} style={{ width: 960, transform: `scale(${pop(f, 2)})` }}><Card style={{ textAlign: "center", fontSize: 56, fontWeight: 800 }}>Log kaam ke nahi…{f >= tD && <> <span style={{ color: P3.primary }}>dikhte kaam</span> ke paise dete hain</>}</Card></At>
      <Sfx at={tD} name="pop2" />
      {f >= tP && Array.from({ length: 4 }).map((_, i) => <Sfx key={i} at={tP + i * 3} name="ching2" vol={0.25} />)}
    </Scene>
  );
};
// P4 · Badlaav
const S12: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tEk = l(find(4, "ek")), tPh = l(find(4, "photo")), tLine = l(find(4, "line")), tSat = l(find(4, "satrah")), tKal = l(find(4, "kal"));
  return (
    <Scene>
      <BG id="ep003-tuition-night" />
      <Who l={SANGEETA({ ...CARDIGAN, prop: "none" })} x={40} feet={1600} h={820} mood="happy" seed={1} />
      {f >= tEk && <At x={60} y={290} style={{ transform: `scale(${pop(f, tEk)})`, transformOrigin: "0 50%" }}><Pill bg={P3.highlight} size={36}>⏱ Ek minute zyada nahi</Pill></At>}
      {f >= tPh && <At x={470} y={830} style={{ transform: `rotate(-3deg) scale(${pop(f, tPh)})` }}><Notebook3 neat width={300} label="17/20 ✓" /></At>}
      {f >= tLine && <At x={560} y={380} style={{ transform: `scale(${pop(f, tLine)})`, transformOrigin: "50% 100%" }}><PhoneMsg3 app="WhatsApp" to="Riya ke Papa" scale={0.8} lines={<>📷 Aaj: 20 sawaal ✍️<br />{f >= tSat && <>Riya <span style={{ color: "#2E9E6E" }}>17 sahi ✓</span><br /></>}{f >= tKal && <>Kal: LCM</>}</>} /></At>}
      <Sfx at={tEk} name="pop2" vol={0.35} /><Sfx at={tPh} name="click2" vol={0.6} /><Sfx at={tLine} name="ding2" vol={0.4} /><Sfx at={tSat} name="pop2" /><Sfx at={tKal} name="tick2" vol={0.3} />
    </Scene>
  );
};
const S13: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tSun = l(find(4, "sunday")), tPr = l(find(4, "progress"));
  return (
    <Scene>
      <BG id="ep003-tuition-day" />
      <Who l={SANGEETA({ prop: "none" })} x={60} feet={1600} h={820} mood="excited" seed={1} />
      <At x={60} y={290} style={{ transform: `scale(${pop(f, tSun)})`, transformOrigin: "0 50%" }}><Pill bg={P3.highlight} size={40}>📅 Har Sunday</Pill></At>
      {f >= tPr && <At x={520} y={600} style={{ transform: `rotate(3deg) scale(${pop(f, tPr)})` }}><ProgressCard3 width={480} /></At>}
      <Sfx at={tSun} name="pop2" vol={0.35} /><Sfx at={tPr} name="ding2" vol={0.45} />
    </Scene>
  );
};
const S14: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tB = l(find(4, "bulaatin")), tG = l(find(4, "growth"));
  return (
    <Scene>
      <BG id="ep003-parent-meet" />
      <Who l={look("smart-woman")} x={40} waist={1250} h={700} mood={f >= tG ? "happy" : "neutral"} seed={5} enter={tB - 6} dir={-1} />
      <Who l={look("dadi", { prop: "none" })} x={760} waist={1250} h={700} mood={f >= tG ? "happy" : "neutral"} flip seed={6} enter={tB - 2} />
      <Who l={SANGEETA({ prop: "none" })} x={380} waist={1190} h={800} mood="excited" seed={1} />
      <At x={60} y={290} style={{ transform: `scale(${pop(f, 2)})`, transformOrigin: "0 50%" }}><Pill bg={P3.highlight} size={38}>👨‍👩‍👧 Mahine mein 1 baar</Pill></At>
      {f >= tG && <At x={190} y={850} style={{ transform: `scale(${pop(f, tG)})` }}><Notebook3 width={300} label="Pehle" /></At>}
      {f >= tG && <At x={590} y={850} style={{ transform: `scale(${pop(f, tG + 5)})` }}><Notebook3 neat width={300} label="Ab ✓" /></At>}
      {f >= tG && <Center y={420} style={{ transform: `scale(${pop(f, tG + 8)})` }}><Pill bg="#FFFFFF" size={52}>Growth 📈</Pill></Center>}
      <Sfx at={tB - 6} name="whoosh2" vol={0.35} /><Sfx at={tG} name="pop2" /><Sfx at={tG + 8} name="ding2" vol={0.4} />
    </Scene>
  );
};
// P5 · Result
const S15: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tNau = l(find(5, "nau"));
  const ticks = [true, true, true, true, true, true, true, false, true, true];
  return (
    <Scene>
      <BG id="ep003-tuition-day" />
      <Who l={SANGEETA({ prop: "chalk" })} x={430} waist={1330} h={780} mood="excited" seed={1} />
      <Class ticks={ticks} tickAt={tNau} gone={(i) => (i === 7 ? -100 : undefined)} />
      <Title at={tNau - 6} y={680} size={76}>10 mein se <span style={{ color: "#2E9E6E" }}>9</span> ruke ✅</Title>
      <Sfx at={tNau} name="ching2" vol={0.55} />
    </Scene>
  );
};
const S16: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tWapas = l(find(5, "wapas")), tMa = l(find(5, "maam")), tM = l(find(5, "muskura"));
  return (
    <Scene>
      <BG id="ep003-home-gate" />
      <Who l={SANGEETA({ prop: "none" })} x={380} feet={1400} h={700} mood={f >= tM ? "excited" : "surprised"} seed={1} />
      <Who l={look("office-man", { prop: "none" })} x={600} feet={1620} h={780} mood="worried" flip seed={3} enter={tWapas - 6} />
      <Who l={look("student-boy2", { prop: "schoolbag" })} x={880} feet={1640} h={480} mood="happy" flip seed={4} enter={tWapas - 2} />
      <PopIn at={tMa} origin="70% 100%"><Bubble style={{ left: 280, top: 300 }}>"Ma'am, admission milega?" 😅</Bubble></PopIn>
      {f >= tM && <At x={300} y={640 - (f - tM) * 1.2} style={{ fontSize: 80, opacity: Math.max(0, 1 - (f - tM) / 60), transform: `scale(${pop(f, tM)})` }}>😊</At>}
      <Sfx at={tWapas - 6} name="whoosh2" vol={0.35} /><Sfx at={tMa} name="pop2" vol={0.4} /><Sfx at={tM} name="twinkle2" vol={0.45} />
    </Scene>
  );
};
// P6 · Closing + CTA
const S17: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tD = l(find(6, "dikhane")), tA = l(find(6, "aapki")), tC = l(find(6, "comment")), tF = l(find(6, "follow"));
  return (
    <Scene>
      <BG id="ep003-tuition-day" />
      <Tint c="rgba(255,200,120,0.14)" />
      <Who l={SANGEETA({ prop: "chalk" })} x={430} waist={1330} h={780} mood="excited" seed={1} />
      <Class />
      <At x={60} y={600} style={{ width: 960, opacity: pop(f, 2), transform: `scale(${0.9 + 0.1 * pop(f, 2)})` }}><Card style={{ textAlign: "center", fontSize: 54, fontWeight: 800 }}>Mehnat chhupane se izzat nahi…{f >= tD && <><br /><span style={{ color: P3.primary }}>dikhane se</span> milti hai</>}</Card></At>
      {f >= tA && <At x={90} y={300} style={{ transform: `scale(${pop(f, tA)})` }}><Pill bg={P3.highlight} size={38}>💬 Aapki chhupi mehnat? 👇</Pill></At>}
      {f >= tF && <At x={440} y={400} style={{ transform: `scale(${pop(f, tF)})` }}><Pill bg={P3.primary} color="#FFFFFF" size={38}>➕ Follow · Sujhaav Sakha</Pill></At>}
      <Sfx at={tD} name="ding2" vol={0.4} /><Sfx at={tC} name="pop2" /><Sfx at={tF} name="ching2" vol={0.5} />
    </Scene>
  );
};

// =====================================================================
export const Ep003_2: React.FC = () => {
  const cuts = [
    0,
    find(0, "aur"), find(0, "marks"),
    paraStart(1), find(1, "phir"), find(1, "aur"),
    paraStart(2), find(2, "tab"),
    paraStart(3), find(3, "harvard"), find(3, "log"),
    paraStart(4), find(4, "har", 1), find(4, "aur", 1),
    paraStart(5), find(5, "aur"),
    paraStart(6),
    END,
  ].map((c, i) => (i === 0 ? 0 : Math.max(0, c - 4)));
  for (let i = 1; i < cuts.length; i++) if (cuts[i] < cuts[i - 1] + 10) cuts[i] = cuts[i - 1] + 10;
  const scenes: React.FC<{ from: number }>[] = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17];
  return (
    <AbsoluteFill style={{ backgroundColor: P3.bg }}>
      {scenes.map((S, i) => (
        <Sequence key={i} from={cuts[i]} durationInFrames={cuts[i + 1] - cuts[i] + (i < scenes.length - 1 ? 10 : 0)}>
          <S from={cuts[i]} />
        </Sequence>
      ))}
      <Watermark2 top={140} />
      <Audio src={staticFile("audio2/ep003_2.mp3")} />
      <Captions2
        words={words}
        palette={P3}
        keywords={["das", "aath", "marks", "chhod", "pandrah", "baarah", "laal", "pata", "chaar", "khush", "athaarah", "sukoon", "saboot", "labour", "illusion", "harvard", "dikhte", "minute", "satrah", "progress", "growth", "nau", "admission", "muskura", "dikhane", "sujhaav"]}
      />
    </AbsoluteFill>
  );
};
