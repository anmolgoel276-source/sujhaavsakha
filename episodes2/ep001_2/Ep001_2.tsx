// Episode 1 · "12 Saal, Munafa ₹300" — Expectation Effect
// Every animation is triggered by the exact word Sakha speaks (timings from Whisper → words2.json).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/800.css";
import WORDS from "./words2.json";
import { Captions2, Word2 } from "../../src2/Captions2";
import { paletteFor2 } from "../../src2/palettes2";
import { pop, fade, ease, bob, blinkAt, countUp, msToF, FPS } from "../../src2/anim2";
import { Person2, Mood2 } from "../../characters2/Person2";
import { castLook2 } from "../../characters2/cast2";
import { ChaiStall2, Storybook2, INK2 } from "../../backgrounds2/scenes2";
import { Kulhad2, Glass2, Clock2, WineGlass2, Card2, Stamp2, Bubble2, Pill2, ConceptBg2, FONT2, INK } from "../../src2/props2";

const P = paletteFor2("food"); // Mango Lassi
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
const END = F(words[words.length - 1].endMs) + 45;
export const EP001_DURATION = END;

const OLD_SIGN = "Chai ₹10";
const NEW_SIGN = "Ramesh Special Masala Kulhad Chai";

// ---------- small building blocks ----------
const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>
);
const Center: React.FC<{ y: number; children: React.ReactNode; scale?: number; opacity?: number }> = ({ y, children, scale = 1, opacity = 1 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", transform: `scale(${scale})`, opacity }}>{children}</div>
);
const Who: React.FC<{ id: string; x: number; bottom?: number; h?: number; mood?: Mood2; flip?: boolean; seed?: number; enter?: number; exit?: number; dir?: 1 | -1 }> = ({ id, x, bottom = 520, h = 860, mood = "happy", flip, seed = 0, enter, exit, dir = 1 }) => {
  const f = useCurrentFrame();
  let dx = 0, op = 1;
  if (enter !== undefined) { const k = ease(f, enter, enter + 14); dx += (1 - k) * 700 * dir; op = Math.min(op, k > 0 ? 1 : 0); }
  if (exit !== undefined) { const k = ease(f, exit, exit + 14); dx += k * 700 * dir; }
  return (
    <div style={{ position: "absolute", left: x + dx, bottom: bottom + bob(f, 4, 0.11, seed), opacity: op }}>
      <Person2 look={castLook2(id, P)} palette={P} height={h} mood={mood} flip={flip} blink={blinkAt(f, seed)} />
    </div>
  );
};
const Title: React.FC<{ at: number; children: React.ReactNode; y?: number; size?: number; color?: string }> = ({ at, children, y = 250, size = 84, color = P.text }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  return (
    <Center y={y} scale={0.6 + 0.4 * k} opacity={k}>
      <div style={{ fontFamily: FONT2, fontWeight: 800, fontSize: size, color, textAlign: "center", lineHeight: 1.05, textShadow: "0 4px 0 rgba(255,253,246,0.9)", padding: "0 60px" }}>{children}</div>
    </Center>
  );
};
/** Scene wrapper: quick fade-in. */
const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: fade(f, 0, 6), overflow: "hidden" }}>{children}</AbsoluteFill>;
};
const Sfx: React.FC<{ at: number; name: string; vol?: number }> = ({ at, name, vol = 0.5 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={45} layout="none">
    <Audio src={staticFile(`sfx2/${name}.wav`)} volume={vol} />
  </Sequence>
);

// ---------- cafe across the road ----------
const Cafe2: React.FC = () => (
  <Storybook2 id="cafe" bg="#EAF2F7" light="#FFFFFF"
    far={<>
      {[[0, 700, 300, 700], [780, 640, 300, 760]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={INK2} strokeWidth={2} opacity={0.8} />)}
      <circle cx={880} cy={260} r={90} fill={P.highlight} opacity={0.7} />
    </>}
    near={<>
      <rect x={120} y={560} width={840} height={860} fill="#2F3A40" stroke={INK2} strokeWidth={4} />
      <rect x={160} y={720} width={760} height={560} rx={10} fill="#FFE9B8" stroke={INK2} strokeWidth={3} />
      {[0, 1, 2].map((i) => <circle key={i} cx={300 + i * 240} cy={800} r={26} fill="#FFF6D6" stroke={INK2} strokeWidth={3} />)}
      <rect x={200} y={600} width={680} height={100} rx={20} fill="#1F2A30" stroke="#F6D365" strokeWidth={5} />
      <text x={540} y={668} textAnchor="middle" fontSize={56} fontWeight={800} fill="#F6D365" fontFamily={FONT2}>BREW &amp; CO. CAFE</text>
      <rect x={640} y={900} width={240} height={160} rx={14} fill="#FFFFFF" stroke={INK2} strokeWidth={3} />
      <text x={760} y={960} textAnchor="middle" fontSize={40} fontWeight={800} fill={P.text} fontFamily={FONT2}>Chai</text>
      <text x={760} y={1025} textAnchor="middle" fontSize={56} fontWeight={800} fill={P.accent} fontFamily={FONT2}>₹60</text>
      <rect y={1420} width={1080} height={500} fill="#E3E6EA" /><rect y={1420} width={1080} height={16} fill="#C9CED4" />
    </>}
  />
);

// =====================================================================
// SCENES
// =====================================================================

// S1 HOOK — Ramesh + ₹300
const S1Hook: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 90], [1.0, 1.12], { extrapolateRight: "clamp" });
  const tSaal = find(0, "baarah"), tTeen = find(0, "teen");
  return (
    <Scene>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 60%" }}>
        <ChaiStall2 p={P} sign={OLD_SIGN} />
        <Who id="chaiwala" x={300} mood="sad" seed={1} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "rgba(40,30,50,0.25)", opacity: fade(f, tTeen - 4, 6) }} />
      <Title at={tSaal} y={170} size={92}>12 saal se chai…</Title>
      <Center y={300} scale={pop(f, tTeen, 9) * 1.0} opacity={pop(f, tTeen, 9)}>
        <div style={{ fontFamily: FONT2, fontWeight: 800, color: "#D7263D", fontSize: 210, lineHeight: 1, textShadow: "0 6px 0 #FFFDF6" }}>₹300<span style={{ fontSize: 120 }}> ↓</span></div>
      </Center>
      <Center y={530} opacity={fade(f, tTeen + 6, 6)}><Pill2 bg="#FFFDF6" color={P.text}>munafa / din 😟</Pill2></Center>
      <Sfx at={tTeen} name="drum2" vol={0.8} />
    </Scene>
  );
};

// S2 Long day — clock 5 AM → 10 PM
const S2Day: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const dur = find(1, "uski") - from;
  const hours = interpolate(f, [0, dur * 0.8], [5, 22], { extrapolateRight: "clamp" });
  const night = interpolate(hours, [5, 7, 18, 22], [0.25, 0, 0, 0.38]);
  return (
    <Scene>
      <ChaiStall2 p={P} sign={OLD_SIGN} />
      <AbsoluteFill style={{ background: "#1F2A55", opacity: night }} />
      <Who id="chaiwala" x={300} mood="neutral" seed={1} />
      <At x={60} y={200}><Clock2 hours={hours} palette={P} size={240} /></At>
      <At x={330} y={260}><Pill2 bg="#FFFDF6" color={P.text} size={56}>Subah 5 → Raat 10</Pill2></At>
    </Scene>
  );
};

// S3 Ordinary stall — good chai, plain board, customers leave
const S3Stall: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const L = (t: number) => t - from;
  const tAdrak = L(find(1, "adrakelaichi")), tBoard = L(find(1, "board")), tLog = L(find(1, "log")), tChale = L(find(1, "chale"));
  return (
    <Scene>
      <ChaiStall2 p={P} sign={OLD_SIGN} />
      <AbsoluteFill style={{ boxShadow: `inset 0 0 0 ${pop(f, tBoard) > 0.1 ? 0 : 0}px red` }} />
      {/* board highlight ring */}
      <div style={{ position: "absolute", left: 230, top: 490, width: 620, height: 210, borderRadius: 30, border: `8px solid ${P.accent}`, opacity: pop(f, tBoard) * (0.6 + 0.4 * Math.sin(f * 0.3)) }} />
      <Who id="chaiwala" x={170} mood="neutral" seed={1} />
      {["Adrak", "Elaichi", "Badhiya!"].map((t, i) => (
        <At key={t} x={150 + i * 140} y={840 - pop(f, tAdrak + i * 5) * 120 - i * 50} style={{ opacity: pop(f, tAdrak + i * 5) * (1 - fade(f, tBoard + 20, 10)) }}>
          <Pill2 bg={i === 2 ? P.highlight : "#FFFDF6"} color={P.text} size={42}>{t}</Pill2>
        </At>
      ))}
      <Who id="office-man" x={560} mood="neutral" flip seed={3} enter={tLog} exit={tChale} />
      {f > tChale - 10 && f < tChale + 20 && <At x={600} y={700} style={{ opacity: fade(f, tChale - 10, 4) }}><Bubble2 palette={P} tail="right">"Theek hai…"</Bubble2></At>}
      <Sfx at={tChale} name="meh2" vol={0.5} />
    </Scene>
  );
};

// S4 Maths — ₹1000 − kharcha = ₹300
const S4Maths: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const L = (t: number) => t - from;
  const tSau = L(find(1, "sau")), tHaz = L(find(1, "hazaar")), tDoodh = L(find(1, "doodh")), tPatti = L(find(1, "patti")), tCheeni = L(find(1, "cheeni")), tGas = L(find(1, "gas")), tBachte = L(find(1, "bachte"));
  const items: [string, number][] = [["🥛 Doodh", tDoodh], ["🍃 Patti", tPatti], ["🍬 Cheeni", tCheeni], ["🔥 Gas", tGas]];
  return (
    <Scene>
      <div style={{ position: "absolute", inset: 0, filter: "blur(6px)", transform: "scale(1.05)" }}><ChaiStall2 p={P} sign={OLD_SIGN} /></div>
      <AbsoluteFill style={{ background: "rgba(255,248,230,0.35)" }} />
      <Who id="chaiwala" x={560} bottom={520} h={620} mood="sad" seed={1} />
      <At x={90} y={200} style={{ width: 900 }}>
        <Card2 palette={P} style={{ transform: `translateY(${(1 - pop(f, 0)) * 80}px)` }}>
          <div style={{ fontSize: 50, fontWeight: 800, opacity: 0.7 }}>Ramesh ka hisaab · 1 din</div>
          <div style={{ fontSize: 76, fontWeight: 800, opacity: fade(f, tSau, 6) }}>100 cup × ₹10 = <span style={{ color: P.primary }}>₹{countUp(f, tSau, tHaz + 10, 0, 1000)}</span></div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, margin: "14px 0" }}>
            {items.map(([t, at]) => (
              <div key={t} style={{ transform: `scale(${pop(f, at)})`, fontSize: 46, fontWeight: 800, background: "#FCE3DC", color: "#B33A3A", borderRadius: 999, padding: "4px 20px 0", border: `3px solid ${INK}` }}>− {t}</div>
            ))}
          </div>
          <div style={{ height: 5, background: INK, opacity: 0.6, margin: "6px 0 14px" }} />
          <div style={{ fontSize: 90, fontWeight: 800, color: "#D7263D", opacity: fade(f, tBachte, 6) }}>Bache: ₹300 😟</div>
        </Card2>
      </At>
      {[tSau, tHaz].map((t, i) => <Sfx key={i} at={t} name="tick2" vol={0.4} />)}
      {items.map(([, t], i) => <Sfx key={`i${i}`} at={t} name="pop2" vol={0.35} />)}
      <Sfx at={tBachte + 4} name="stamp2" vol={0.6} />
    </Scene>
  );
};

// S5 Cafe — ₹60 chai, queue; Ramesh worried
const S5Cafe: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const L = (t: number) => t - from;
  const tSaath = L(find(2, "saath")), tLine = L(find(2, "line")), tRamesh = L(find(2, "ramesh")), tPhir = L(find(2, "phir", 1));
  const showRamesh = f >= tRamesh - 4;
  return (
    <Scene>
      {f < tRamesh + 8 && (
        <AbsoluteFill>
          <Cafe2 />
          {["college-girl", "office-man", "dadi", "smart-woman"].map((id, i) => (
            <Who key={id} id={id} x={60 + i * 210} bottom={500} h={640} flip seed={i + 2} enter={tLine - 10 + i * 4} dir={-1} />
          ))}
          <At x={600} y={230} style={{ transform: `scale(${pop(f, tSaath)})` }}><Stamp2 text="Chai ₹60!" color={P.accent} size={84} rotate={6} /></At>
          <Sfx at={tSaath} name="pop2" vol={0.5} />
          <Sfx at={tLine} name="whoosh2" vol={0.4} />
        </AbsoluteFill>
      )}
      {showRamesh && (
        <AbsoluteFill style={{ opacity: fade(f, tRamesh - 4, 8) }}>
          <ChaiStall2 p={P} sign={OLD_SIGN} />
          <Who id="chaiwala" x={300} mood="worried" seed={1} />
          <At x={150} y={230} style={{ transform: `scale(${pop(f, tRamesh)})`, transformOrigin: "50% 100%" }}>
            <Bubble2 palette={P} thought tail="right" style={{ maxWidth: 780 }}>
              Meri chai sasti bhi, swaad bhi…<br /><span style={{ color: P.accent, opacity: fade(f, tPhir, 6) }}>phir log wahan kyun? 🤔</span>
            </Bubble2>
          </At>
          <Sfx at={tRamesh} name="meh2" vol={0.4} />
        </AbsoluteFill>
      )}
    </Scene>
  );
};

// S6 Priya — the insight + "Yahi thi galti"
const S6Priya: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const L = (t: number) => t - from;
  const tPriya = L(find(3, "priya")), tBhaiya = L(find(3, "bhaiya")), tPar = L(find(3, "par")), tLog = L(find(3, "log")), tYahi = L(find(3, "yahi"));
  const line = f < tPar ? 0 : f < tLog ? 1 : 2;
  const lines = [
    <>Aapki chai cafe se <span style={{ color: P.primary }}>achhi</span> hai!</>,
    <>Par aap ise <span style={{ color: "#D7263D" }}>aam chai</span> ki tarah bechte ho</>,
    <>Log <span style={{ color: P.primary }}>khaas anubhav</span> ke paise dete hain ✨</>,
  ];
  return (
    <Scene>
      <ChaiStall2 p={P} sign={OLD_SIGN} />
      <Who id="chaiwala" x={60} mood={f >= tYahi ? "surprised" : "neutral"} seed={1} />
      <Who id="smart-woman" x={560} flip seed={4} enter={tPriya - 6} dir={1} />
      {f >= tBhaiya && f < tYahi + 4 && (
        <At x={250} y={240} style={{ width: 760, transform: `scale(${0.85 + 0.15 * pop(f, [tBhaiya, tPar, tLog][line])})`, transformOrigin: "80% 100%" }}>
          <Bubble2 palette={P} tail="right">{lines[line]}</Bubble2>
        </At>
      )}
      <Center y={430} scale={pop(f, tYahi, 8) * 1.1} opacity={pop(f, tYahi, 8)}><Stamp2 text="Yahi thi galti!" size={104} /></Center>
      <Sfx at={tBhaiya} name="ding2" vol={0.35} />
      <Sfx at={tYahi} name="stamp2" vol={0.8} />
    </Scene>
  );
};

// S7 Badlaav — name, kulhad, story board, ₹20
const S7Change: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const L = (t: number) => t - from;
  const tNahi = L(find(4, "nahi")), t1 = L(find(4, "pehli")), t2 = L(find(4, "doosri")), t3 = L(find(4, "teesri")), tBees = L(find(4, "bees"));
  const signNew = f >= t1 + 6;
  const flip = interpolate(f, [t1, t1 + 6, t1 + 12], [1, 0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const morph = ease(f, t2, t2 + 12);
  const badge = (n: string, label: string, at: number, y: number) => (
    <At x={40} y={y} style={{ transform: `translateX(${(1 - pop(f, at)) * -300}px)`, opacity: pop(f, at) }}>
      <Pill2 bg={P.highlight} color={P.text} size={50}>{n} · {label}</Pill2>
    </At>
  );
  return (
    <Scene>
      <div style={{ position: "absolute", inset: 0 }}>
        <div style={{ position: "absolute", inset: 0, transformOrigin: "540px 590px", transform: `scaleY(${f >= t1 && f < t1 + 12 ? flip : 1})` }}>
          <ChaiStall2 p={P} sign={signNew ? NEW_SIGN : OLD_SIGN} />
        </div>
      </div>
      <Who id="chaiwala" x={110} mood={f >= t1 ? "excited" : "happy"} seed={1} />
      {/* recipe unchanged */}
      {f < t1 && <At x={560} y={760} style={{ transform: `scale(${pop(f, tNahi)}) rotate(4deg)` }}><Card2 palette={P} style={{ fontSize: 52, fontWeight: 800, padding: "18px 30px" }}>📜 Recipe: <span style={{ color: P.primary }}>WAHI ✔</span></Card2></At>}
      {/* glass → kulhad */}
      <At x={690} y={820} style={{ opacity: f >= t2 ? 1 - morph : 0, transform: `scale(${1 - morph * 0.4})` }}><Glass2 size={220} /></At>
      <At x={680} y={800} style={{ opacity: morph, transform: `scale(${0.5 + morph * 0.5})` }}><Kulhad2 size={230} /></At>
      {f >= t2 + 8 && <At x={860} y={790} style={{ transform: `scale(${pop(f, t2 + 8)})` }}><Pill2 bg="#FFFDF6" color={P.text} size={40}>₹3</Pill2></At>}
      {/* spice story board */}
      <At x={470} y={200} style={{ transform: `translateX(${(1 - ease(f, t3, t3 + 12)) * 700}px) rotate(-2deg)`, opacity: f >= t3 ? 1 : 0 }}>
        <div style={{ background: "#3E4A44", border: `6px solid #B07A4F`, borderRadius: 20, padding: "18px 26px", fontFamily: FONT2, color: "#FFF6DA", width: 560, boxShadow: "0 10px 24px rgba(0,0,0,0.2)" }}>
          <div style={{ fontSize: 46, fontWeight: 800, color: P.highlight }}>Ghar ka khaas masala</div>
          <div style={{ fontSize: 40, fontWeight: 600, lineHeight: 1.35 }}>🫚 Adrak · 🌿 Elaichi<br />🪵 Dalchini · ⚫ Kali mirch</div>
        </div>
      </At>
      {/* price tag */}
      <At x={300} y={720} style={{ transform: `scale(${f >= tBees ? pop(f, tBees) : 1}) rotate(-6deg)`, opacity: fade(f, tBees - 30, 6) }}>
        <Stamp2 text={f >= tBees ? "₹20" : "₹10"} color={f >= tBees ? P.primary : "#7A6E64"} size={90} rotate={-6} />
      </At>
      {badge("1", "Naam", t1, 1235)}
      {badge("2", "Kulhad", t2, 1150)}
      {badge("3", "Kahaani", t3, 1065)}
      <Sfx at={tNahi} name="stamp2" vol={0.4} />
      <Sfx at={t1} name="whoosh2" vol={0.6} />
      <Sfx at={t2} name="whoosh2" vol={0.6} />
      <Sfx at={t3} name="whoosh2" vol={0.6} />
      <Sfx at={tBees} name="ching2" vol={0.5} />
    </Scene>
  );
};

// S8 Result — queue, ₹300 → ₹1500, 5×
const S8Result: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const L = (t: number) => t - from;
  const tDedh = L(find(5, "dedh")), tTeen = L(find(5, "teen")), tPan = L(find(5, "pandrah")), tPaanch = L(find(5, "paanch"));
  return (
    <Scene>
      <ChaiStall2 p={P} sign={NEW_SIGN} />
      <Who id="chaiwala" x={10} h={780} mood="excited" seed={1} />
      {["dadaji", "smart-woman", "college-girl", "kid-girl"].map((id, i) => (
        <Who key={id} id={id} x={300 + i * 165} bottom={510} h={i === 3 ? 620 : 690} flip seed={i + 5} enter={2 + i * 5} dir={1} mood="happy" />
      ))}
      <At x={60} y={190} style={{ width: 960 }}>
        <Card2 palette={P} style={{ textAlign: "center", padding: "18px 26px", transform: `scale(${pop(f, tDedh - 3)})` }}>
          <div style={{ fontSize: 58, fontWeight: 800, opacity: fade(f, tDedh, 6) }}>☕ {countUp(f, tDedh, tDedh + 20, 100, 150)} cup / din</div>
          <div style={{ fontSize: 80, fontWeight: 800, opacity: fade(f, tTeen, 6) }}>
            Munafa: <span style={{ color: "#B33A3A", textDecoration: f >= tPan ? "line-through" : "none" }}>₹300</span>
            {f >= tPan && <span style={{ color: P.primary }}> → ₹{countUp(f, tPan, tPan + 24, 300, 1500)}</span>}
          </div>
        </Card2>
      </At>
      <Center y={560} scale={pop(f, tPaanch, 8) * 1.15} opacity={pop(f, tPaanch, 8)}><Stamp2 text="5× 🎉" color={P.primary} size={150} rotate={-6} /></Center>
      <Sfx at={4} name="click2" vol={0.5} />
      {Array.from({ length: 8 }).map((_, i) => <Sfx key={i} at={tPan + i * 3} name="tick2" vol={0.3} />)}
      <Sfx at={tPaanch} name="ching2" vol={0.7} />
    </Scene>
  );
};

// S9 Concept title
const S9Title: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const L = (t: number) => t - from;
  const tBadli = L(find(6, "badli")), tExp = L(find(6, "expectation")), tUmm = L(find(6, "ummeed"));
  return (
    <Scene>
      <ConceptBg2 palette={P} />
      <Center y={330} opacity={1 - fade(f, tExp - 6, 6)}>
        <div style={{ display: "flex", gap: 40, alignItems: "flex-end" }}><Glass2 size={200} /><div style={{ fontFamily: FONT2, fontWeight: 800, fontSize: 120, color: P.text }}>=</div><Kulhad2 size={200} /></div>
      </Center>
      <div style={{ opacity: 1 - fade(f, tExp - 4, 6) }}>
        <Title at={0} y={680} size={86}>Chai <span style={{ color: P.primary }}>wahi</span> thi…</Title>
        <Title at={tBadli} y={800} size={74}>badli sirf grahak ki <span style={{ color: P.accent }}>soch</span></Title>
      </div>
      <Center y={330} scale={pop(f, tExp, 9)} opacity={pop(f, tExp, 9)}>
        <div style={{ textAlign: "center", fontFamily: FONT2 }}>
          <div style={{ fontSize: 120, fontWeight: 800, color: P.text, lineHeight: 0.95 }}>EXPECTATION<br />EFFECT</div>
          <div style={{ marginTop: 26, opacity: fade(f, tUmm, 8) }}><Pill2 bg={P.highlight} color={P.text} size={64}>= "ummeed ka asar"</Pill2></div>
        </div>
      </Center>
      <Sfx at={tExp} name="drum2" vol={0.6} />
      <Sfx at={tUmm} name="twinkle2" vol={0.4} />
    </Scene>
  );
};

// S10 How the mind works
const S10Mind: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const L = (t: number) => t - from;
  const items: [string, number][] = [
    ["🏷️ Khaas naam", L(find(6, "khaas", 0))],
    ["🏺 Kulhad", L(find(6, "kulhad"))],
    ["📖 Kahaani", L(find(6, "kahaani"))],
    ["₹ Thoda zyada daam", L(find(6, "daam"))],
  ];
  const tKhaas = L(find(6, "khaas", 1));
  return (
    <Scene>
      <ConceptBg2 palette={P} />
      <Who id="office-man" x={40} bottom={520} h={820} mood={f >= tKhaas ? "excited" : "neutral"} seed={3} />
      <At x={60} y={190} style={{ width: 960 }}>
        <Bubble2 palette={P} thought tail="left" style={{ width: 960 }}>
          <div style={{ fontSize: 46, opacity: 0.75 }}>Peene se pehle hi…</div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14, marginTop: 10 }}>
            {items.map(([t, at]) => <div key={t} style={{ transform: `scale(${pop(f, at)})` }}><Pill2 bg={P.bg} color={P.text} size={48}>{t}</Pill2></div>)}
          </div>
        </Bubble2>
      </At>
      <At x={520} y={760} style={{ transform: `scale(${pop(f, tKhaas, 9)})` }}>
        <div style={{ textAlign: "center", fontFamily: FONT2 }}>
          <div style={{ fontSize: 170, filter: `drop-shadow(0 0 ${20 + 10 * Math.sin(f * 0.3)}px ${P.highlight})` }}>🧠</div>
          <Stamp2 text='"Khaas hai!"' color={P.primary} size={70} rotate={4} />
        </div>
      </At>
      {items.map(([, t], i) => <Sfx key={i} at={t} name="ding2" vol={0.3} />)}
      <Sfx at={tKhaas} name="twinkle2" vol={0.5} />
    </Scene>
  );
};

// S11 Research — same wine, sasti vs mehengi
const S11Research: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const L = (t: number) => t - from;
  const tWine = L(find(6, "wine")), tMeh = L(find(6, "mehengi")), tSwad = L(find(6, "swaadisht"));
  return (
    <Scene>
      <ConceptBg2 palette={P} />
      <Title at={0} y={200} size={70}>🔬 Research</Title>
      <Title at={tWine} y={300} size={62}>Ek hi wine, do label</Title>
      {[["Sasti", "#7A6E64", 120], ["Mehengi", P.primary, 600]].map(([label, c, x], i) => (
        <At key={label as string} x={x as number} y={480} style={{ transform: `scale(${pop(f, tWine + i * 6)})`, textAlign: "center" }}>
          <WineGlass2 size={300} />
          <div style={{ marginTop: 10 }}><Pill2 bg="#FFFDF6" color={c as string} size={58}>{label as string}</Pill2></div>
          {i === 1 && <div style={{ fontSize: 110, position: "absolute", top: -60, right: -20, transform: `scale(${pop(f, tSwad)})` }}>⭐</div>}
          {i === 1 && <div style={{ fontSize: 90, position: "absolute", top: -40, left: -40, transform: `scale(${pop(f, tSwad + 4)})` }}>😋</div>}
        </At>
      ))}
      <Center y={1180} opacity={fade(f, tMeh, 6)}><Pill2 bg={P.highlight} color={P.text} size={56}>Mehengi = zyada swaadisht!</Pill2></Center>
      <Sfx at={tWine} name="pop2" vol={0.4} />
      <Sfx at={tSwad} name="ding2" vol={0.5} />
    </Scene>
  );
};

// S12 Three steps
const S12Steps: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const L = (t: number) => t - from;
  const steps: [string, string, string, number][] = [
    ["1", "🏷️", "Sabse achhi cheez ko khaas naam", L(find(7, "ek"))],
    ["2", "🏺", "Pesh karne ka tareeka: bartan, packing, sajavat", L(find(7, "do"))],
    ["3", "📖", "Uski kahaani: kya daala, kyun khaas", L(find(7, "teen", 1))],
  ];
  return (
    <Scene>
      <ConceptBg2 palette={P} />
      <Title at={0} y={170} size={72}>Aap bhi kijiye 👇</Title>
      {steps.map(([n, icon, text, at], i) => (
        <At key={n} x={70} y={320 + i * 330} style={{ width: 940, opacity: f >= at ? 1 : 0, transform: `translateX(${(1 - pop(f, at)) * 900}px)` }}>
          <Card2 palette={P} style={{ display: "flex", alignItems: "center", gap: 26, padding: "22px 30px" }}>
            <div style={{ width: 120, height: 120, borderRadius: 60, background: [P.highlight, P.accent, P.primary][i], border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70, fontWeight: 800, color: P.text, flexShrink: 0 }}>{n}</div>
            <div style={{ fontSize: 80, flexShrink: 0 }}>{icon}</div>
            <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.1 }}>{text}</div>
          </Card2>
        </At>
      ))}
      {steps.map(([, , , at], i) => <Sfx key={i} at={at} name="whoosh2" vol={0.5} />)}
    </Scene>
  );
};

// S13 Honesty
const S13Honest: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const L = (t: number) => t - from;
  const tJhooth = L(find(7, "jhooth")), tSach = L(find(7, "sach", 1));
  return (
    <Scene>
      <ConceptBg2 palette={P} />
      <Center y={240} scale={pop(f, 0)}><Stamp2 text="✔ Jo batao, sach ho" color={P.primary} size={84} rotate={-3} /></Center>
      <At x={80} y={560} style={{ width: 420, opacity: fade(f, tJhooth, 6) }}>
        <Card2 palette={P} style={{ textAlign: "center", background: "#FCE3DC" }}>
          <div style={{ fontSize: 60, fontWeight: 800, color: "#B33A3A" }}>Jhooth ❌</div>
          <div style={{ fontSize: 110 }}>🙍</div>
          <div style={{ fontSize: 48, fontWeight: 800 }}>1 baar</div>
        </Card2>
      </At>
      <At x={560} y={560} style={{ width: 440, opacity: fade(f, tSach, 6), transform: `scale(${0.8 + 0.2 * pop(f, tSach)})` }}>
        <Card2 palette={P} style={{ textAlign: "center", background: "#E3F4E8" }}>
          <div style={{ fontSize: 60, fontWeight: 800, color: P.primary }}>Sach ✔</div>
          <div style={{ fontSize: 90 }}>🙋🙋‍♀️🙋</div>
          <div style={{ fontSize: 48, fontWeight: 800 }}>baar-baar</div>
        </Card2>
      </At>
      <Sfx at={2} name="stamp2" vol={0.5} />
      <Sfx at={tSach} name="ding2" vol={0.4} />
    </Scene>
  );
};

// S14 CTA
const S14CTA: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const L = (t: number) => t - from;
  const tComment = L(find(8, "comment")), tFollow = L(find(8, "follow"));
  return (
    <Scene>
      <ChaiStall2 p={P} sign={NEW_SIGN} />
      <Who id="chaiwala" x={300} mood="excited" seed={1} />
      <At x={120} y={250} style={{ transform: `scale(${pop(f, 0)})` }}>
        <Bubble2 palette={P} tail="left" style={{ maxWidth: 840 }}>Aapki dukaan ki kaun si cheez ko <span style={{ color: P.accent }}>nayi pehchaan</span> chahiye?</Bubble2>
      </At>
      <At x={60} y={1150} style={{ transform: `scale(${pop(f, tComment)}) translateY(${bob(f, 8, 0.25)}px)` }}><Pill2 bg={P.highlight} color={P.text} size={56}>💬 Comment karo</Pill2></At>
      <At x={430} y={1240} style={{ transform: `scale(${pop(f, tFollow)})`, opacity: pop(f, tFollow) }}><Pill2 bg={P.primary} color="#FFFFFF" size={56}>➕ Follow · Sujhaav Sakha</Pill2></At>
      <Sfx at={tComment} name="pop2" vol={0.5} />
      <Sfx at={tFollow} name="ching2" vol={0.5} />
    </Scene>
  );
};

// =====================================================================
export const Ep001_2: React.FC = () => {
  const cuts = [
    0,
    paraStart(1),
    find(1, "uski"),
    find(1, "din"),
    paraStart(2),
    paraStart(3),
    paraStart(4),
    paraStart(5),
    paraStart(6) + 16,
    find(6, "grahak", 1),
    find(6, "research"),
    paraStart(7),
    find(7, "bas"),
    paraStart(8),
    END,
  ].map((c, i) => (i === 0 ? 0 : Math.max(0, c - 4)));
  // safety: keep cuts strictly increasing (each scene at least 10 frames)
  for (let i = 1; i < cuts.length; i++) if (cuts[i] < cuts[i - 1] + 10) cuts[i] = cuts[i - 1] + 10;
  const scenes: React.FC<{ from: number }>[] = [S1Hook as React.FC<{ from: number }>, S2Day, S3Stall, S4Maths, S5Cafe, S6Priya, S7Change, S8Result, S9Title, S10Mind, S11Research, S12Steps, S13Honest, S14CTA];
  return (
    <AbsoluteFill style={{ backgroundColor: P.bg }}>
      {scenes.map((S, i) => (
        <Sequence key={i} from={cuts[i]} durationInFrames={cuts[i + 1] - cuts[i]}>
          <S from={cuts[i]} />
        </Sequence>
      ))}
      <Audio src={staticFile("audio2/ep001_2.mp3")} />
      <Captions2
        words={words}
        palette={P}
        keywords={["300", "baarah", "theek", "cafe", "galti", "naam", "kulhad", "board", "bees", "pandrah", "paanch", "expectation", "effect", "ummeed", "khaas", "sach", "pehchaan"]}
      />
    </AbsoluteFill>
  );
};
