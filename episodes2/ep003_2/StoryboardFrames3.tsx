// Episode 3 — 16 storyboard frames (key moment of each scene, full detail) + 2 review sheets.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/800.css";
import { Person2, Look2, Mood2 } from "../../characters2/Person2";
import { castLook2 } from "../../characters2/cast2";
import { Watermark2 } from "../../brand2/Outro2";
import { Calendar2 } from "../ep002_2/props";
import { P3, INK, FONT, PhoneMsg3, ReportCard3, Notebook3, ProgressCard3, CoinJars3 } from "./props";

const BG: React.FC<{ id: string }> = ({ id }) => <Img src={staticFile(`backgrounds2/rendered/${id}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />;
const look = (id: string, extra: Partial<Look2> = {}): Look2 => ({ ...castLook2(id, P3), ...extra });
const SANGEETA = (extra: Partial<Look2> = {}) => look("sangeeta", extra);
const CARDIGAN: Partial<Look2> = { over: "#8E3B46", overType: "sweater", shirt: "#E2A93B" };

const Stand: React.FC<{ l: Look2; x: number; feet?: number; waist?: number; h?: number; mood?: Mood2; flip?: boolean }> = ({ l, x, feet = 1575, waist, h = 800, mood = "happy", flip }) => {
  const gap = h * (30 / 800);
  const bottom = waist !== undefined ? 1920 - (waist - h * (559 / 800)) - h : 1920 - feet - gap;
  return (
    <div style={{ position: "absolute", left: x, bottom }}>
      {waist === undefined && <div style={{ position: "absolute", left: h * 0.12, width: h * 0.26, bottom: gap - h * 0.018, height: h * 0.045, borderRadius: "50%", background: "rgba(40,50,40,0.25)" }} />}
      <Person2 look={l} palette={P3} height={h} mood={mood} flip={flip} />
    </div>
  );
};
const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>;
const Center: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>{children}</div>;
const Title: React.FC<{ y: number; size?: number; children: React.ReactNode }> = ({ y, size = 70, children }) => (
  <Center y={y}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: P3.text, textAlign: "center", lineHeight: 1.08, padding: "10px 30px 2px", margin: "0 40px", background: "rgba(255,253,246,0.88)", borderRadius: 26 }}>{children}</div></Center>
);
const Pill: React.FC<{ bg?: string; color?: string; size?: number; children: React.ReactNode }> = ({ bg = "#FFFFFF", color = P3.text, size = 46, children }) => (
  <div style={{ display: "inline-block", background: bg, color, border: `4px solid ${INK}`, borderRadius: 999, padding: "6px 26px 0", fontFamily: FONT, fontWeight: 800, fontSize: size, whiteSpace: "nowrap" }}>{children}</div>
);
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 30, padding: "20px 30px", fontFamily: FONT, color: P3.text, boxShadow: "0 12px 28px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Bubble: React.FC<{ children: React.ReactNode; thought?: boolean; style?: React.CSSProperties }> = ({ children, thought, style }) => (
  <div style={{ position: "absolute", background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: thought ? 80 : 40, padding: "18px 30px 12px", fontFamily: FONT, fontWeight: 800, fontSize: 48, color: P3.text, textAlign: "center", lineHeight: 1.15, boxShadow: "0 10px 24px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Cap: React.FC<{ words: string; hi?: string[] }> = ({ words, hi = [] }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top: 1395, display: "flex", justifyContent: "center" }}>
    <div style={{ background: "rgba(255,253,246,0.95)", border: `3px solid ${P3.text}`, borderRadius: 34, padding: "10px 26px 6px", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: P3.text, textAlign: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}>
      {words.split(" ").map((w, i) => <span key={i} style={{ margin: "0 8px", padding: hi.includes(w) ? "0 10px" : 0, borderRadius: 12, background: hi.includes(w) ? P3.highlight : "transparent" }}>{w}</span>)}
    </div>
  </div>
);
const Tint: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;

/** Two rows of low wooden desks (front layers) with kids behind them. present = which of the 10 kids are there. */
const KIDS = ["riya", "student-boy", "student-girl2", "student-boy2", "kid-boy", "student-girl2", "riya", "student-boy2", "student-boy", "kid-girl"];
const Desk: React.FC<{ y: number; h?: number }> = ({ y, h = 80 }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top: y, height: h, background: "#B07A4F", border: `4px solid ${INK}`, borderRadius: 10, boxShadow: "inset 0 10px 0 rgba(255,255,255,0.15)" }} />
);
const Class: React.FC<{ present?: boolean[]; ticks?: boolean[] }> = ({ present = Array(10).fill(true), ticks }) => (
  <>
    {KIDS.slice(0, 5).map((id, i) => present[i] && <Stand key={`b${i}`} l={look(id)} x={90 + i * 180} waist={1350} h={400} mood="happy" />)}
    <Desk y={1320} h={70} />
    {KIDS.slice(5).map((id, i) => present[i + 5] && <Stand key={`f${i}`} l={look(id)} x={40 + i * 190} waist={1480} h={460} mood="happy" flip={i % 2 === 1} />)}
    <Desk y={1450} h={90} />
    {ticks && ticks.map((t, i) => <div key={i} style={{ position: "absolute", left: (i < 5 ? 150 + i * 180 : 110 + (i - 5) * 190), top: i < 5 ? 1030 : 1110, fontSize: 52 }}>{t ? "✅" : "❌"}</div>)}
  </>
);

// ============================== FRAMES ==============================
export const G01: React.FC = () => (
  <AbsoluteFill><BG id="ep003-tuition-day" />
    <Stand l={SANGEETA()} x={430} waist={1330} h={780} mood="happy" />
    <Class />
    <Title y={680} size={74}><span style={{ color: P3.primary }}>10</span> naye bachche 🎒</Title>
    <Cap words="das naye bachche aate hain" hi={["das"]} />
  </AbsoluteFill>
);
export const G02: React.FC = () => (
  <AbsoluteFill><BG id="ep003-tuition-day" />
    <At x={760} y={300}><Calendar2 month="3 MAHINE" state="due" width={260} /></At>
    <Stand l={SANGEETA({ prop: "none" })} x={430} waist={1330} h={780} mood="sad" />
    <Class present={[true, false, false, false, false, false, true, false, false, false]} />
    {[0, 1, 2].map((i) => <Stand key={i} l={look(["student-boy", "student-girl2", "student-boy2"][i], { prop: "schoolbag" })} x={720 + i * 110} feet={1880} h={420} mood="sad" />)}
    <Title y={680} size={70}>3 mahine → <span style={{ color: "#D7263D" }}>8 chale gaye</span> 😞</Title>
    <Cap words="aath chhod ke chale jaate" hi={["aath"]} />
  </AbsoluteFill>
);
export const G03: React.FC = () => (
  <AbsoluteFill><BG id="ep003-tuition-day" />
    <Tint c="rgba(243,239,226,0.65)" />
    {[["Aman", 52, 71, -10, 90], ["Tanu", 48, 66, -4, 330], ["Monu", 55, 74, 4, 570], ["Neha", 60, 78, 10, 800]].map(([n, a, b, r, x]) => <At key={n as string} x={(x as number) - 40} y={560}><ReportCard3 name={n as string} from={a as number} to={b as number} rot={r as number} /></At>)}
    <Stand l={SANGEETA({ prop: "none" })} x={300} feet={1600} h={820} mood="surprised" />
    <Title y={300} size={68}>Number <span style={{ color: "#2E9E6E" }}>badhe</span>… phir bhi gaye?! 🤔</Title>
    <Cap words="sabke number badh chuke" hi={["badh"]} />
  </AbsoluteFill>
);
export const G04: React.FC = () => (
  <AbsoluteFill><BG id="ep003-tuition-night" />
    <Stand l={SANGEETA({ ...CARDIGAN, prop: "redpen" })} x={280} waist={1215} h={780} mood="sad" />
    <div style={{ position: "absolute", left: 420, top: 1180, width: 560, height: 36, background: "#9C6B45", border: `3px solid ${INK}`, borderRadius: 6 }} />
    <Title y={290} size={66}><span style={{ color: P3.accent }}>15 saal</span> · raat <span style={{ color: P3.accent }}>12 baje</span> tak ✍️</Title>
    <Cap words="laal pen se copiyan jaanchti" hi={["laal"]} />
  </AbsoluteFill>
);
export const G05: React.FC = () => (
  <AbsoluteFill><BG id="ep003-home-gate" />
    <Stand l={SANGEETA({ prop: "none" })} x={380} feet={1400} h={700} mood="sad" />
    <Stand l={look("office-man", { prop: "schoolbag" })} x={600} feet={1620} h={780} mood="neutral" flip />
    <Bubble style={{ left: 300, top: 300, maxWidth: 700 }}>"Ma'am… pata hi nahi chalta, <span style={{ color: "#D7263D" }}>kya padhaya</span>"</Bubble>
    <Cap words="pata hi nahi chalta" hi={["pata"]} />
  </AbsoluteFill>
);
export const G06: React.FC = () => (
  <AbsoluteFill><BG id="ep003-big-coaching" />
    <Stand l={look("student-boy2", { prop: "schoolbag" })} x={440} feet={1600} h={520} mood="happy" />
    <Stand l={look("smart-woman")} x={60} feet={1640} h={720} mood="happy" />
    <Stand l={look("dadi")} x={760} feet={1640} h={700} mood="happy" flip />
    {[[150, 820], [870, 830]].map(([x, y], i) => <At key={i} x={x} y={y} style={{ fontSize: 56 }}>📱✅</At>)}
    <Title y={290} size={62}>₹4,000 fees… phir bhi <span style={{ color: "#2E9E6E" }}>khush</span> 🤷</Title>
    <Cap words="phir bhi parents khush" hi={["khush"]} />
  </AbsoluteFill>
);
export const G07: React.FC = () => (
  <AbsoluteFill><BG id="ep003-tuition-night" />
    <Stand l={look("aarav", { prop: "none" })} x={620} waist={1215} h={660} mood="neutral" />
    <div style={{ position: "absolute", left: 420, top: 1180, width: 560, height: 36, background: "#9C6B45", border: `3px solid ${INK}`, borderRadius: 6 }} />
    <Stand l={SANGEETA({ ...CARDIGAN, prop: "none" })} x={60} feet={1600} h={820} mood="happy" />
    <At x={560} y={290} style={{ transform: "rotate(4deg)" }}><PhoneMsg3 app="TOPPERS ACADEMY" tone="blue" scale={0.78} lines={<>Aaj ka test:<br />Physics <span style={{ color: "#2E9E6E" }}>18/25 ✓</span></>} /></At>
    <Cap words="dil ko sukoon mila" hi={["sukoon"]} />
  </AbsoluteFill>
);
export const G08: React.FC = () => (
  <AbsoluteFill><BG id="ep003-tuition-night" />
    <Tint c="rgba(255,233,168,0.18)" />
    <Stand l={SANGEETA({ ...CARDIGAN, prop: "none" })} x={160} feet={1600} h={900} mood="excited" />
    <At x={520} y={720} style={{ fontSize: 130 }}>💡</At>
    <At x={60} y={300} style={{ width: 960 }}><Card style={{ textAlign: "center", fontSize: 58, fontWeight: 800 }}>Padhai <s style={{ color: "#B33A3A" }}>nahi</s>… <span style={{ color: P3.primary }}>padhai dikhni</span> chahiye ✨</Card></At>
    <Cap words="padhai dikhni chahiye" hi={["dikhni"]} />
  </AbsoluteFill>
);
export const G09: React.FC = () => (
  <AbsoluteFill><BG id="ep003-concept" />
    <Center y={320}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 124, color: P3.text, textAlign: "center", lineHeight: 0.95 }}>LABOUR<br />ILLUSION</div></Center>
    <Center y={600}><Pill bg={P3.highlight} size={58}>= "dikhti mehnat ka jaadu"</Pill></Center>
    <Center y={740}><div style={{ fontSize: 150 }}>👁️ + 💪 = ✨</div></Center>
    <Center y={1050}><Card style={{ textAlign: "center", padding: "16px 36px" }}><div style={{ fontSize: 30, opacity: 0.7, fontWeight: 600 }}>Naam diya</div><div style={{ fontSize: 50, fontWeight: 800 }}>Michael Norton & Ryan Buell</div><div style={{ fontSize: 32, fontWeight: 800, color: P3.primary }}>Harvard · 2011</div></Card></Center>
    <Cap words="Harvard ke Michael Norton" hi={["Harvard"]} />
  </AbsoluteFill>
);
export const G10: React.FC = () => (
  <AbsoluteFill><BG id="ep003-concept" />
    <At x={160} y={420}><CoinJars3 coins={8} /></At>
    <At x={60} y={1000} style={{ width: 960 }}><Card style={{ textAlign: "center", fontSize: 56, fontWeight: 800 }}>Log kaam ke nahi… <span style={{ color: P3.primary }}>dikhte kaam</span> ke paise dete hain</Card></At>
    <Cap words="dikhte kaam ke paise" hi={["dikhte"]} />
  </AbsoluteFill>
);
export const G11: React.FC = () => (
  <AbsoluteFill><BG id="ep003-locksmith" />
    <At x={50} y={290} style={{ width: 470 }}><Card style={{ textAlign: "center", fontSize: 44, fontWeight: 800, background: "#E7F7EC" }}>⏰ 1 ghanta<br />= 💰 tip 😊</Card></At>
    <At x={560} y={290} style={{ width: 470 }}><Card style={{ textAlign: "center", fontSize: 44, fontWeight: 800, background: "#FCE3DC" }}>⏱ 2 minute<br />= shikayat 😠</Card></At>
    <Stand l={look("locksmith")} x={280} feet={1600} h={760} mood="happy" />
    <Stand l={look("office-man", { prop: "none" })} x={640} feet={1620} h={760} mood="worried" flip />
    <Bubble style={{ left: 600, top: 640 }}>"Itne paise?!"</Bubble>
    <Cap words="Do minute mein khola..." hi={["Do"]} />
  </AbsoluteFill>
);
export const G12: React.FC = () => (
  <AbsoluteFill><BG id="ep003-tuition-night" />
    <Stand l={SANGEETA({ ...CARDIGAN, prop: "none" })} x={40} feet={1600} h={820} mood="happy" />
    <At x={560} y={280}><PhoneMsg3 app="WhatsApp" to="Riya ke Papa" scale={0.8} lines={<>Aaj: 20 sawaal ✍️<br />Riya <span style={{ color: "#2E9E6E" }}>17 sahi ✓</span><br />Kal: LCM</>} /></At>
    <At x={470} y={830}><Notebook3 neat width={300} label="17/20 ✓" /></At>
    <At x={60} y={290}><Pill bg={P3.highlight} size={36}>⏱ Ek minute zyada nahi</Pill></At>
    <Cap words="Riya ke satrah sahi" hi={["satrah"]} />
  </AbsoluteFill>
);
export const G13: React.FC = () => (
  <AbsoluteFill><BG id="ep003-parent-meet" />
    <Stand l={SANGEETA({ prop: "none" })} x={380} waist={1190} h={800} mood="excited" />
    <Stand l={look("smart-woman")} x={40} waist={1250} h={700} mood="surprised" />
    <Stand l={look("dadi", { prop: "none" })} x={760} waist={1250} h={700} mood="happy" flip />
    <At x={170} y={860}><Notebook3 width={330} label="Pehli copy" /></At>
    <At x={560} y={860}><Notebook3 neat width={330} label="Aaj ki copy" /></At>
    <At x={330} y={280}><ProgressCard3 width={420} /></At>
    <Cap words='"Dekhiye, kitna sudhaar aaya."' hi={["sudhaar"]} />
  </AbsoluteFill>
);
export const G14: React.FC = () => (
  <AbsoluteFill><BG id="ep003-tuition-day" />
    <Stand l={SANGEETA()} x={430} waist={1330} h={780} mood="excited" />
    <Class ticks={[true, true, true, true, true, true, true, false, true, true]} present={[true, true, true, true, true, true, true, false, true, true]} />
    <Title y={680} size={74}>10 mein se <span style={{ color: "#2E9E6E" }}>9</span> ruke ✅</Title>
    <Cap words="das mein se nau" hi={["nau"]} />
  </AbsoluteFill>
);
export const G15: React.FC = () => (
  <AbsoluteFill><BG id="ep003-home-gate" />
    <Stand l={SANGEETA({ prop: "none" })} x={380} feet={1400} h={700} mood="excited" />
    <Stand l={look("office-man", { prop: "none" })} x={600} feet={1620} h={780} mood="worried" flip />
    <Stand l={look("student-boy2", { prop: "schoolbag" })} x={880} feet={1640} h={480} mood="happy" flip />
    <Bubble style={{ left: 300, top: 300 }}>"Ma'am, admission milega?" 😅</Bubble>
    <Cap words="Sangeeta ma'am bas muskura" hi={["muskura"]} />
  </AbsoluteFill>
);
export const G16: React.FC = () => (
  <AbsoluteFill><BG id="ep003-tuition-day" />
    <Tint c="rgba(255,200,120,0.14)" />
    <Stand l={SANGEETA({ prop: "chalk" })} x={430} waist={1330} h={780} mood="excited" />
    <Class />
    <At x={60} y={680} style={{ width: 960 }}><Card style={{ textAlign: "center", fontSize: 54, fontWeight: 800 }}>Mehnat chhupane se izzat nahi… <span style={{ color: P3.primary }}>dikhane se</span> milti hai</Card></At>
    <At x={90} y={290}><Pill bg={P3.highlight} size={38}>💬 Aapki dikhti mehnat? 👇</Pill></At>
    <At x={540} y={380}><Pill bg={P3.primary} color="#FFFFFF" size={36}>➕ Follow · Sujhaav Sakha</Pill></At>
    <Cap words="Follow kijiye Sujhaav Sakha" hi={["Sujhaav"]} />
  </AbsoluteFill>
);

export const EP003_FRAMES: { id: string; C: React.FC; title: string; time: string }[] = [
  { id: "01", C: G01, title: "Hook · 10 naye bachche", time: "0–5 s" },
  { id: "02", C: G02, title: "3 mahine mein 8 gaye", time: "5–8 s" },
  { id: "03", C: G03, title: "Twist · number badhe!", time: "8–11 s" },
  { id: "04", C: G04, title: "15 saal · raat 12 baje", time: "11–19 s" },
  { id: "05", C: G05, title: "Papa at the gate", time: "19–26 s" },
  { id: "06", C: G06, title: "Badi coaching · ₹4,000", time: "26–31 s" },
  { id: "07", C: G07, title: "Bete ka message 18/25", time: "31–40 s" },
  { id: "08", C: G08, title: "Aha · padhai dikhni chahiye", time: "40–45 s" },
  { id: "09", C: G09, title: "Labour Illusion · Norton & Buell", time: "45–52 s" },
  { id: "10", C: G10, title: "Dikhte kaam ke paise", time: "52–56 s" },
  { id: "11", C: G11, title: "Dan Ariely · locksmith", time: "56–64 s" },
  { id: "12", C: G12, title: "Raat ka WhatsApp", time: "64–74 s" },
  { id: "13", C: G13, title: "Progress card + parent meet", time: "74–84 s" },
  { id: "14", C: G14, title: "10 mein se 9 ruke", time: "84–88 s" },
  { id: "15", C: G15, title: "\"Ma'am, admission milega?\"", time: "88–94 s" },
  { id: "16", C: G16, title: "Closing + CTA", time: "94–100 s" },
];

export const FrameWithMark3: React.FC<{ C: React.FC }> = ({ C }) => <AbsoluteFill><C /><Watermark2 top={140} /></AbsoluteFill>;
const S = 0.3;
export const StoryboardSheet3: React.FC<{ part: 1 | 2 }> = ({ part }) => (
  <AbsoluteFill style={{ background: "#F2EFE8", fontFamily: FONT, padding: "30px 24px" }}>
    <div style={{ fontSize: 44, fontWeight: 800, color: P3.text, textAlign: "center" }}>Episode 3 · Labour Illusion (Sangeeta ma'am) — storyboard {part}/2</div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 22, marginTop: 20 }}>
      {EP003_FRAMES.slice((part - 1) * 8, part * 8).map(({ id, C, title, time }) => (
        <div key={id} style={{ width: 1080 * S, textAlign: "center" }}>
          <div style={{ width: 1080 * S, height: 1920 * S, borderRadius: 18, overflow: "hidden", boxShadow: "0 6px 16px rgba(0,0,0,0.15)" }}>
            <div style={{ width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: "top left", position: "relative" }}><FrameWithMark3 C={C} /></div>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: P3.text, marginTop: 8 }}>S{Number(id)} · {title}</div>
          <div style={{ fontSize: 18, color: "#7A8794" }}>{time}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
