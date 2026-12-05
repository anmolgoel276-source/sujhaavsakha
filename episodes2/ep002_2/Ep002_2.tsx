// Episode 2 · "Beech Wala Option" — Compromise Effect (car wash, Bunty)
// All animations are triggered by the exact spoken word (words2.json from Whisper chunks + align2.py).
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/800.css";
import WORDS from "./words2.json";
import { Captions2, Word2 } from "../../src2/Captions2";
import { pop, fade, ease, blinkAt, countUp, msToF } from "../../src2/anim2";
import { Person2, Look2, Mood2 } from "../../characters2/Person2";
import { castLook2 } from "../../characters2/cast2";
import { Watermark2 } from "../../brand2/Outro2";
import { P2, INK, FONT, DetailingMachine2, RateBoard2, RATES_TWO, RATES_THREE, Rate, Car2, CarGrid2, PhoneSMS2, Calendar2, Thaali2, Charpai2, Balance2, Camera2 } from "./props";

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
export const EP002_DURATION = END;

// ---------------- building blocks ----------------
const BG: React.FC<{ id: string }> = ({ id }) => <Img src={staticFile(`backgrounds2/rendered/${id}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />;
const look = (id: string, extra: Partial<Look2> = {}): Look2 => ({ ...castLook2(id, P2), ...extra });
const BUNTY = (extra: Partial<Look2> = {}) => look("carwash", extra);
const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>;
const Center: React.FC<{ y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, children, style }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", ...style }}>{children}</div>;
const Tint: React.FC<{ c: string; o?: number }> = ({ c, o = 1 }) => <AbsoluteFill style={{ background: c, opacity: o }} />;

/** Character standing on the ground (feet) or seated behind furniture (waist). Breathing + blinking; optional slide-in. */
const Who: React.FC<{ l: Look2; x: number; feet?: number; waist?: number; h?: number; mood?: Mood2; flip?: boolean; seed?: number; enter?: number; dir?: 1 | -1 }> = ({ l, x, feet = 1575, waist, h = 800, mood = "happy", flip, seed = 0, enter, dir = 1 }) => {
  const f = useCurrentFrame();
  const gap = h * (30 / 800);
  const bottom = waist !== undefined ? 1920 - (waist - h * (559 / 800)) - h : 1920 - feet - gap;
  let dx = 0, op = 1;
  if (enter !== undefined) { const k = ease(f, enter, enter + 14); dx = (1 - k) * 700 * dir; op = f >= enter ? 1 : 0; }
  const breathe = 1 + Math.sin(f * 0.1 + seed) * 0.006;
  return (
    <div style={{ position: "absolute", left: x + dx, bottom, opacity: op, transformOrigin: "50% 100%", transform: `scaleY(${breathe})` }}>
      {waist === undefined && <div style={{ position: "absolute", left: h * 0.12, width: h * 0.26, bottom: gap - h * 0.018, height: h * 0.045, borderRadius: "50%", background: "rgba(40,50,70,0.25)" }} />}
      <Person2 look={l} palette={P2} height={h} mood={mood} flip={flip} blink={blinkAt(f, seed)} />
    </div>
  );
};
const Title: React.FC<{ at: number; y: number; size?: number; children: React.ReactNode; out?: number }> = ({ at, y, size = 76, children, out }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  const o = out !== undefined ? 1 - fade(f, out, 6) : 1;
  return (
    <Center y={y} style={{ transform: `scale(${0.6 + 0.4 * k})`, opacity: k * o }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: P2.text, textAlign: "center", lineHeight: 1.05, padding: "10px 30px 2px", margin: "0 40px", background: "rgba(255,253,246,0.85)", borderRadius: 26 }}>{children}</div>
    </Center>
  );
};
const Pill: React.FC<{ bg?: string; color?: string; size?: number; children: React.ReactNode }> = ({ bg = "#FFFFFF", color = P2.text, size = 46, children }) => (
  <div style={{ display: "inline-block", background: bg, color, border: `4px solid ${INK}`, borderRadius: 999, padding: "6px 26px 0", fontFamily: FONT, fontWeight: 800, fontSize: size, whiteSpace: "nowrap" }}>{children}</div>
);
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 30, padding: "22px 30px", fontFamily: FONT, color: P2.text, boxShadow: "0 12px 28px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Bubble: React.FC<{ children: React.ReactNode; thought?: boolean; style?: React.CSSProperties }> = ({ children, thought, style }) => (
  <div style={{ position: "absolute", background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: thought ? 80 : 40, padding: "20px 32px 14px", fontFamily: FONT, fontWeight: 800, fontSize: 52, color: P2.text, textAlign: "center", lineHeight: 1.15, boxShadow: "0 10px 24px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Stamp: React.FC<{ text: string; color?: string; size?: number; rot?: number }> = ({ text, color = "#D7263D", size = 90, rot = -6 }) => (
  <div style={{ display: "inline-block", transform: `rotate(${rot}deg)`, border: `8px solid ${color}`, borderRadius: 22, padding: "4px 26px 0", color, fontFamily: FONT, fontWeight: 800, fontSize: size, background: "rgba(255,255,255,0.92)" }}>{text}</div>
);
/** Scene wrapper: 8-frame fade-in (the previous scene keeps playing underneath → cross-fade). */
const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: fade(f, 0, 8), overflow: "hidden" }}>{children}</AbsoluteFill>;
};
const Sfx: React.FC<{ at: number; name: string; vol?: number }> = ({ at, name, vol = 0.45 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={45} layout="none"><Audio src={staticFile(`sfx2/${name}.wav`)} volume={vol} /></Sequence>
);
const L = (from: number) => (t: number) => t - from;
/** Water spray particles from a nozzle point. */
const Spray: React.FC<{ x: number; y: number; on?: boolean }> = ({ x, y, on = true }) => {
  const f = useCurrentFrame();
  if (!on) return null;
  return <>{Array.from({ length: 14 }).map((_, i) => { const t = ((f * 2 + i * 9) % 40) / 40; return <div key={i} style={{ position: "absolute", left: x - t * 260 - (i % 3) * 10, top: y + t * t * 180 - t * 60 + (i % 4) * 6, width: 12, height: 12, borderRadius: "50%", background: "#9FD3F0", opacity: 1 - t }} />; })}</>;
};
/** Falling dust specks. */
const Dust: React.FC<{ from: number; x?: number; y?: number }> = ({ from, x = 420, y = 600 }) => {
  const f = useCurrentFrame();
  const k = fade(f, from, 20);
  return <>{Array.from({ length: 40 }).map((_, i) => { const fall = ((f * 1.2 + i * 37) % 700); return <div key={i} style={{ position: "absolute", left: x + ((i * 53) % 600) + Math.sin((f + i * 10) * 0.05) * 10, top: y + fall, width: 5 + (i % 4) * 3, height: 5 + (i % 4) * 3, borderRadius: "50%", background: "#B9A48A", opacity: 0.6 * k * (1 - fall / 800) }} />; })}</>;
};

// =====================================================================
// SCENES
// =====================================================================
const S01: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tLakh = l(find(0, "dhaai")), tDhool = l(find(0, "dhool"));
  return (
    <Scene>
      <BG id="ep002-machine-corner" />
      <At x={400} y={800} style={{ transform: "scale(1.35)", transformOrigin: "0 0" }}><DetailingMachine2 covered dust={fade(f, tDhool - 10, 20)} cobweb={fade(f, tDhool, 25)} swing={Math.sin(f * 0.12) * (f > tLakh ? 10 : 3)} /></At>
      <Dust from={tDhool - 6} />
      <Who l={BUNTY({ prop: "none" })} x={40} h={820} mood={f >= tDhool ? "sad" : "worried"} seed={1} />
      <Title at={tLakh} y={290} size={78}><span style={{ color: "#D7263D" }}>₹2.5 lakh</span> ki machine…{f >= tDhool - 4 && <><br />…sirf <span style={{ color: "#8A7B6A" }}>dhool</span> 😞</>}</Title>
      <Sfx at={tLakh} name="drum2" vol={0.7} />
      <Sfx at={tDhool} name="whoosh2" vol={0.4} />
    </Scene>
  );
};
const S02: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const t1 = l(find(1, "teen")), t2 = l(find(1, "pandrah"));
  const rows: Rate[] = [{ ...RATES_TWO[0], dim: f < t1 }, { ...RATES_TWO[1], dim: f < t2 }];
  return (
    <Scene>
      <BG id="ep002-wash-day" />
      <At x={360} y={1080}><Car2 type="hatch" color="#F4F7FA" width={680} foam /></At>
      <At x={60} y={600} style={{ transform: `translateX(${(1 - ease(f, 0, 14)) * -600}px)` }}><RateBoard2 rates={rows} width={480} /></At>
      <Who l={BUNTY({ prop: "spray" })} x={640} h={760} mood="neutral" seed={1} />
      <Spray x={880} y={985} />
      <BG id="ep002-wash-front" />
      <Sfx at={t1} name="pop2" /><Sfx at={t2} name="pop2" />
    </Scene>
  );
};
const S03: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tP = l(find(1, "pandrah", 1)), tMeh = l(find(1, "mehenga")), tLe = l(find(1, "leta"));
  return (
    <Scene>
      <BG id="ep002-wash-day" />
      <At x={60} y={620}><RateBoard2 rates={[{ ...RATES_TWO[0], tick: f >= tLe }, RATES_TWO[1]]} width={480} /></At>
      <Who l={look("office-man", { prop: "key" })} x={620} h={800} mood={f >= tP ? "surprised" : "neutral"} flip seed={3} enter={0} />
      <BG id="ep002-wash-front" />
      {f >= tP && <div style={{ transform: `scale(${pop(f, tP)})`, transformOrigin: "80% 100%" }}><Bubble style={{ left: 480, top: 330 }}>"Pandrah sau?!{f >= tMeh && <><br /><span style={{ color: "#D7263D" }}>Bahut mehenga!</span> 😳</>}"</Bubble></div>}
      <Sfx at={tMeh} name="pop2" vol={0.6} /><Sfx at={tLe} name="meh2" vol={0.4} />
    </Scene>
  );
};
const S04: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tS = l(find(1, "sattaees"));
  return (
    <Scene>
      <BG id="ep002-wash-day" />
      <Tint c="rgba(235,242,250,0.75)" />
      <At x={70} y={300}><CarGrid2 total={30} grey={f >= tS ? 27 : 0} shown={Math.min(30, Math.floor(f * 1.6))} /></At>
      <Center y={1110} style={{ opacity: pop(f, tS), transform: `scale(${pop(f, tS)})` }}><Pill size={60}>30 gaadi → <span style={{ color: "#D7263D" }}>27</span> sirf wash</Pill></Center>
      {Array.from({ length: 6 }).map((_, i) => <Sfx key={i} at={i * 4} name="tick2" vol={0.25} />)}
      <Sfx at={tS} name="stamp2" vol={0.5} />
    </Scene>
  );
};
const S05: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tKisht = l(find(1, "kisht")), tHar = l(find(1, "har", 1)), tNeend = l(find(1, "neend"));
  const months = ["JANUARY", "FEBRUARY", "MARCH"];
  const mi = Math.min(2, Math.max(0, Math.floor((f - tHar) / 7)));
  return (
    <Scene>
      <BG id="ep002-wash-night" />
      <At x={110} y={330}><Calendar2 month={months[f >= tHar ? mi : 0]} state="due" width={300} /></At>
      <Who l={BUNTY({ capBack: true, prop: "none", shoulderCloth: undefined })} x={150} waist={1330} h={780} mood="sad" seed={1} />
      <At x={110} y={1260}><Charpai2 width={620} /></At>
      <At x={690} y={330} style={{ transform: `rotate(4deg) scale(${pop(f, tKisht)})`, transformOrigin: "50% 100%" }}><PhoneSMS2 text="EMI DUE ₹7,850 · Machine loan" scale={0.8} /></At>
      {f >= tNeend && ["Z", "z", "₹", "₹"].map((c, i) => <div key={i} style={{ position: "absolute", left: 380 + i * 60, top: 820 - (f - tNeend - i * 4) * 3, opacity: Math.max(0, 1 - (f - tNeend - i * 4) / 50), fontFamily: FONT, fontWeight: 800, fontSize: 64, color: "#FFE680" }}>{c}</div>)}
      <Sfx at={tKisht} name="ding2" vol={0.35} /><Sfx at={tNeend} name="meh2" vol={0.35} />
    </Scene>
  );
};
const S06: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const n = [l(find(2, "ninyaanve", 0)), l(find(2, "ninyaanve", 1)), l(find(2, "ninyaanve", 2))];
  const idx = f >= n[2] ? 2 : f >= n[1] ? 1 : f >= n[0] ? 0 : -1;
  return (
    <Scene>
      <BG id="ep002-dhaaba-night" />
      {idx >= 0 && <div style={{ position: "absolute", left: [180, 430, 680][idx], top: 600, width: 220, height: 210, borderRadius: "50%", border: "8px solid #FFD84D", boxShadow: "0 0 30px #FFD84D", transform: `scale(${0.8 + 0.2 * pop(f, n[idx])})` }} />}
      <Who l={BUNTY({ capBack: true, prop: "none" })} x={140} waist={1330} h={780} mood="neutral" seed={1} />
      <At x={60} y={1240}><Charpai2 width={640} plank /></At>
      <Who l={look("chhotu")} x={720} feet={1590} h={600} mood="neutral" flip seed={6} enter={8} />
      {n.map((t, i) => <Sfx key={i} at={t} name="ding2" vol={0.3} />)}
    </Scene>
  );
};
const S07: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tBeech = l(find(2, "beech")), tMang = l(find(2, "mangwa")), tRuk = l(find(2, "ruk")), tMaine = l(find(2, "maine")), tKyun = l(find(2, "kyun"));
  return (
    <Scene>
      <BG id="ep002-dhaaba-night" />
      <div style={{ position: "absolute", left: 430, top: 600, width: 220, height: 210, borderRadius: "50%", border: "10px solid #FFD84D", boxShadow: "0 0 40px #FFD84D", opacity: fade(f, tBeech - 4, 6) }} />
      <Who l={BUNTY({ capBack: true, prop: "none" })} x={140} waist={1330} h={780} mood={f >= tRuk ? "surprised" : "happy"} seed={1} />
      <At x={60} y={1240}><Charpai2 width={640} plank /></At>
      <At x={260} y={1150} style={{ opacity: f >= tMang ? 1 : 0, transform: `translateY(${(1 - pop(f, tMang)) * -60}px)` }}><Thaali2 width={300} /></At>
      <Tint c="rgba(120,120,140,0.22)" o={fade(f, tRuk, 4)} />
      {f >= tMaine && <div style={{ transform: `scale(${pop(f, tMaine)})`, transformOrigin: "20% 100%" }}><Bubble thought style={{ left: 470, top: 880, maxWidth: 560 }}>"Maine beech wali hi <span style={{ color: P2.accent }}>kyun</span> li?" 🤔</Bubble></div>}
      <At x={300} y={780} style={{ fontSize: 110, transform: `scale(${pop(f, tKyun + 4)})`, opacity: f >= tKyun ? 1 : 0 }}>💡</At>
      <Sfx at={tMang} name="pop2" vol={0.4} /><Sfx at={tRuk} name="stamp2" vol={0.6} /><Sfx at={tKyun + 4} name="twinkle2" vol={0.5} />
    </Scene>
  );
};
const S08: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tC = l(find(3, "compromise")), tB = l(find(3, "beech")), tI = l(find(3, "itamar"));
  return (
    <Scene>
      <BG id="ep002-concept" />
      <Center y={330} style={{ transform: `scale(${pop(f, tC, 9)})`, opacity: pop(f, tC, 9) }}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 120, color: P2.text, textAlign: "center", lineHeight: 0.95 }}>COMPROMISE<br />EFFECT</div></Center>
      <Center y={600} style={{ opacity: pop(f, tB), transform: `scale(${pop(f, tB)})` }}><Pill bg={P2.highlight} size={60}>= "beech ka raasta"</Pill></Center>
      <Center y={760}>
        <div style={{ display: "flex", gap: 30, alignItems: "flex-end" }}>
          {[["SASTA", "#B8C2CC", 170], ["BEECH", P2.primary, 230], ["MEHENGA", "#B8C2CC", 290]].map(([t, c, hgt], i) => (
            <div key={t as string} style={{ width: 230, height: (hgt as number) * pop(f, tB + 4 + i * 3), background: c as string, border: `5px solid ${INK}`, borderRadius: 24, display: "flex", alignItems: "flex-end", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "#FFFFFF", paddingBottom: 14, overflow: "hidden", boxShadow: t === "BEECH" ? `0 0 ${30 + 20 * Math.sin(f * 0.2)}px #FFD84D` : "none" }}>{t as string}</div>
          ))}
        </div>
      </Center>
      <Center y={1160} style={{ opacity: f >= tI ? 1 : 0, transform: `translateY(${(1 - ease(f, tI, tI + 12)) * 120}px)` }}><Card style={{ textAlign: "center", padding: "16px 36px" }}><div style={{ fontSize: 30, opacity: 0.7, fontWeight: 600 }}>Naam diya</div><div style={{ fontSize: 54, fontWeight: 800 }}>Itamar Simonson</div><div style={{ fontSize: 32, fontWeight: 800, color: P2.primary }}>Stanford · 1989</div></Card></Center>
      <Sfx at={tC} name="drum2" vol={0.6} /><Sfx at={tI} name="ding2" vol={0.4} />
    </Scene>
  );
};
const S09: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tF = l(find(3, "faltu")), tTeen = l(find(3, "teen")), tK = l(find(3, "kyunki"));
  return (
    <Scene>
      <BG id="ep002-concept" />
      <At x={70} y={290}><Balance2 stage={f >= tTeen ? "three" : "two"} width={940} /></At>
      <At x={50} y={1080} style={{ width: 660, opacity: f >= tK ? 1 : 0, transform: `scale(${0.85 + 0.15 * pop(f, tK)})`, transformOrigin: "0 50%" }}><Card style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.15 }}>"Log <s style={{ color: "#D7263D" }}>mehenga</s> nahi… <span style={{ color: "#2E9E6E" }}>samajhdaar</span> dikhna chahte hain"</Card></At>
      <Who l={look("office-man")} x={760} h={560} mood={f >= tK ? "excited" : "neutral"} flip seed={3} />
      <Sfx at={tF} name="pop2" vol={0.5} /><Sfx at={tTeen} name="ding2" vol={0.5} /><Sfx at={tK} name="twinkle2" vol={0.35} />
    </Scene>
  );
};
const S10: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tA = l(find(3, "aadheaadhe")), tT = l(find(3, "teesra")), tZ = l(find(3, "zyaadatar"));
  const k = ease(f, tZ, tZ + 16);
  const pct = f < tA ? [0, 0, 0] : [50 + (22 - 50) * k, 50 + (57 - 50) * k, 21 * k];
  return (
    <Scene>
      <BG id="ep002-camera-shop" />
      <Title at={0} y={290} size={54}>2 camera → aadhe-aadhe{f >= tT && <><br /><span style={{ color: P2.accent }}>3rd mehenga → beech wala jeeta</span></>}</Title>
      {[["#B8C2CC", 150], [P2.primary, 450], ["#B8C2CC", 750]].map(([c, x], i) => (
        <div key={i} style={{ position: "absolute", left: x as number, top: 920 - pct[i] * 7, width: 180, height: pct[i] * 7, background: i === 1 && f >= tZ ? (c as string) : i === 1 ? "#8FC7F0" : (c as string), border: pct[i] > 0 ? `4px solid ${INK}` : "none", borderRadius: "16px 16px 0 0", fontFamily: FONT, fontWeight: 800, fontSize: 44, color: P2.text, textAlign: "center" }}>{pct[i] > 0 && <div style={{ marginTop: -62 }}>{Math.round(pct[i])}%{i === 1 && f >= tZ + 10 ? " ⭐" : ""}</div>}</div>
      ))}
      <At x={130} y={980}><Camera2 kind="basic" width={220} /></At>
      <At x={430} y={970}><Camera2 kind="mid" width={230} /></At>
      <At x={720} y={950} style={{ opacity: f >= tT ? 1 : 0, transform: `translateX(${(1 - ease(f, tT, tT + 12)) * 500}px)` }}><Camera2 kind="pro" width={260} /></At>
      {f >= tT + 6 && <At x={760} y={920}><Pill bg={P2.highlight} size={30}>NEW · bahut mehenga</Pill></At>}
      <Sfx at={tA} name="pop2" /><Sfx at={tT} name="whoosh2" vol={0.5} /><Sfx at={tZ} name="ding2" vol={0.5} />
    </Scene>
  );
};
const S11: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tN = l(find(4, "naya")), tW = l(find(4, "saat"));
  const rows: Rate[] = f < tN ? [RATES_TWO[1], RATES_TWO[0]] : RATES_THREE.map((r) => (r.star ? { ...r, dim: f < tW } : r));
  return (
    <Scene>
      <BG id="ep002-wash-day" />
      <Tint c="rgba(255,196,120,0.14)" />
      <At x={50} y={560} style={{ transform: f >= tN ? `scale(${0.96 + 0.04 * pop(f, tN)})` : undefined, transformOrigin: "50% 50%" }}><RateBoard2 rates={rows} width={540} ribbon={false} /></At>
      <Who l={BUNTY({ prop: "marker" })} x={640} h={780} mood="excited" seed={1} />
      <BG id="ep002-wash-front" />
      <Sfx at={tN} name="whoosh2" vol={0.5} /><Sfx at={tW} name="pop2" />
    </Scene>
  );
};
const S12: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const ts = [l(find(4, "seat")), l(find(4, "carpet")), l(find(4, "dashboard"))];
  return (
    <Scene>
      <BG id="ep002-wash-day" />
      <At x={200} y={1000}><Car2 type="sedan" color="#E63946" width={860} shine={f >= ts[2]} /></At>
      <Center y={560}><div style={{ display: "flex", gap: 18 }}>{["💺 Seat ✨", "🧹 Carpet ✨", "🚗 Dashboard ✨"].map((t, i) => <div key={t} style={{ transform: `scale(${pop(f, ts[i])})` }}><Pill size={42}>{t}</Pill></div>)}</div></Center>
      <Who l={BUNTY({ prop: "vacuum" })} x={0} h={760} mood="happy" seed={1} />
      <BG id="ep002-wash-front" />
      {ts.map((t, i) => <Sfx key={i} at={t} name="ding2" vol={0.3} />)}
    </Scene>
  );
};
const S13: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tS = l(find(4, "sabse")), tD = l(find(4, "dil"));
  return (
    <Scene>
      <BG id="ep002-wash-day" />
      <At x={50} y={560}><RateBoard2 rates={RATES_THREE} width={540} ribbon={f >= tS} /></At>
      <Who l={BUNTY({ prop: "sponge" })} x={640} h={780} mood={f >= tD ? "excited" : "happy"} seed={1} />
      {f >= tD && <At x={860} y={700 - (f - tD) * 2} style={{ fontSize: 90, opacity: Math.max(0, 1 - (f - tD) / 60), transform: `scale(${pop(f, tD)})` }}>❤️</At>}
      <BG id="ep002-wash-front" />
      <Sfx at={tS} name="stamp2" vol={0.6} /><Sfx at={tD} name="twinkle2" vol={0.4} />
    </Scene>
  );
};
const S14: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tA = l(find(5, "aadhe")), tK = l(find(5, "kamai")), tAth = l(find(5, "athaarah")), tRoz = l(find(5, "roz"));
  return (
    <Scene>
      <BG id="ep002-wash-day" />
      <At x={-60} y={930} style={{ transform: `translateX(${(1 - ease(f, 0, 16)) * -500}px)` }}><Car2 type="suv" color="#B9C2CC" width={560} /></At>
      <At x={520} y={980} style={{ transform: `translateX(${(1 - ease(f, 6, 22)) * 600}px)` }}><Car2 type="maruti" color="#FFD84D" width={480} /></At>
      <Who l={look("furniture", { prop: "key" })} x={60} h={700} mood="happy" seed={7} enter={4} dir={-1} />
      <Who l={look("smart-woman")} x={360} h={680} mood="happy" seed={8} enter={10} />
      <Who l={look("dadaji", { prop: "key" })} x={650} h={680} mood="happy" seed={9} enter={16} />
      <BG id="ep002-wash-front" />
      <At x={60} y={280} style={{ width: 960, opacity: f >= tA - 2 ? 1 : 0, transform: `scale(${pop(f, tA - 2)})` }}>
        <Card style={{ textAlign: "center", padding: "14px 20px" }}>
          <div style={{ fontSize: 46, fontWeight: 800 }}>30 mein se <span style={{ color: P2.accent }}>{countUp(f, tA, tA + 18, 0, 15)}</span> → <span style={{ color: P2.accent }}>₹700</span> (aadhe grahak)</div>
          {f >= tK && <div style={{ fontSize: 66, fontWeight: 800 }}><s style={{ color: "#B33A3A" }}>₹12,500</s> → <span style={{ color: "#2E9E6E" }}>₹{countUp(f, tAth - 6, tAth + 18, 12500, 18500).toLocaleString("en-IN")}</span> /din</div>}
        </Card>
      </At>
      <At x={640} y={580} style={{ opacity: f >= tRoz ? 1 : 0, transform: `scale(${pop(f, tRoz, 8)})` }}><Stamp text="+₹6,000 roz" color="#2E9E6E" size={64} rot={5} /></At>
      <Sfx at={4} name="whoosh2" vol={0.4} />
      {Array.from({ length: 6 }).map((_, i) => <Sfx key={i} at={tAth - 6 + i * 4} name="tick2" vol={0.25} />)}
      <Sfx at={tRoz} name="ching2" vol={0.6} />
    </Scene>
  );
};
const S15: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tK = l(find(5, "kisht")), tS = l(find(5, "samay")), tM = l(find(5, "muskaan"));
  return (
    <Scene>
      <BG id="ep002-machine-corner" />
      <At x={470} y={820} style={{ transform: "scale(1.3)", transformOrigin: "0 0" }}><DetailingMachine2 covered={false} dust={0} cobweb={0} loanTag={false} running /></At>
      <Who l={BUNTY({ prop: "none" })} x={30} h={820} mood={f >= tM ? "excited" : "happy"} seed={1} />
      <At x={90} y={290} style={{ transform: `rotate(-4deg) scale(${pop(f, tK)})`, transformOrigin: "50% 100%" }}><PhoneSMS2 text="EMI PAID ✔ ₹7,850" ok scale={0.7} /></At>
      <At x={600} y={330}><Calendar2 month="APRIL" state={f >= tS ? "paid" : "due"} width={300} /></At>
      <Sfx at={tK} name="ding2" vol={0.4} /><Sfx at={tS} name="ching2" vol={0.45} /><Sfx at={tM} name="twinkle2" vol={0.4} />
    </Scene>
  );
};
const S16: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(); const l = L(from);
  const tSahi = l(find(6, "sahi")), tC = l(find(6, "comment")), tF = l(find(6, "follow"));
  return (
    <Scene>
      <BG id="ep002-wash-day" />
      <Tint c="rgba(255,190,110,0.18)" />
      <At x={560} y={620}><RateBoard2 rates={RATES_THREE} width={470} ribbon /></At>
      <Who l={BUNTY({ prop: "none" })} x={80} h={800} mood="excited" seed={1} />
      <BG id="ep002-wash-front" />
      <At x={60} y={300} style={{ width: 960, opacity: pop(f, 2), transform: `scale(${0.9 + 0.1 * pop(f, 2)})` }}><Card style={{ textAlign: "center", fontSize: 58, fontWeight: 800 }}>Grahak ko sasta nahi… <span style={{ color: P2.accent, opacity: f >= tSahi ? 1 : 0.15 }}>sahi</span> option chahiye</Card></At>
      <At x={500} y={1170} style={{ transform: `scale(${pop(f, tC)})` }}><Pill bg={P2.highlight} size={40}>💬 Aapke 2 option? 👇</Pill></At>
      <At x={440} y={1262} style={{ transform: `scale(${pop(f, tF)})` }}><Pill bg={P2.primary} color="#FFFFFF" size={40}>➕ Follow · Sujhaav Sakha</Pill></At>
      <Sfx at={tSahi} name="ding2" vol={0.4} /><Sfx at={tC} name="pop2" /><Sfx at={tF} name="ching2" vol={0.5} />
    </Scene>
  );
};

// =====================================================================
export const Ep002_2: React.FC = () => {
  const cuts = [
    0,
    paraStart(1), find(1, "har"), find(1, "roz"), find(1, "machine"),
    paraStart(2), find(2, "usne"),
    paraStart(3), find(3, "do"), find(3, "unki"),
    paraStart(4), find(4, "seat"), find(4, "upar"),
    paraStart(5), find(5, "machine"),
    paraStart(6),
    END,
  ].map((c, i) => (i === 0 ? 0 : Math.max(0, c - 4)));
  for (let i = 1; i < cuts.length; i++) if (cuts[i] < cuts[i - 1] + 10) cuts[i] = cuts[i - 1] + 10;
  const scenes: React.FC<{ from: number }>[] = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16];
  return (
    <AbsoluteFill style={{ backgroundColor: P2.bg }}>
      {scenes.map((S, i) => (
        <Sequence key={i} from={cuts[i]} durationInFrames={cuts[i + 1] - cuts[i] + (i < scenes.length - 1 ? 10 : 0)}>
          <S from={cuts[i]} />
        </Sequence>
      ))}
      <Watermark2 top={140} />
      <Audio src={staticFile("audio2/ep002_2.mp3")} />
      <Captions2
        words={words}
        palette={P2}
        keywords={["dhaai", "dhool", "pandrah", "mehenga", "sattaees", "kisht", "neend", "beech", "kyun", "compromise", "effect", "simonson", "faltu", "samajhdaari", "samajhdaar", "teesra", "saat", "popular", "dil", "athaarah", "muskaan", "sahi"]}
      />
    </AbsoluteFill>
  );
};
