// Episode 6 — 18 storyboard frames (key moment of each scene, full detail) + 3 review sheets.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/800.css";
import { Person2, Look2, Mood2 } from "../../characters2/Person2";
import { castLook2 } from "../../characters2/cast2";
import { Watermark2 } from "../../brand2/Outro2";
import { ChairBack6, Reflection6 } from "./Chair6";
import { P6, INK, FONT, GOLD, RED, GREEN, TEAL, Clock6, Bench6, BarberChair6, Chai6, Radio6, Akhbaar6, FilmiMag6, Token6, GoneHeads6, Kamaai6, BarberPole6 } from "./props";

const BG: React.FC<{ id: string }> = ({ id }) => <Img src={staticFile(`backgrounds2/rendered/${id}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />;
const look = (id: string, extra: Partial<Look2> = {}): Look2 => ({ ...castLook2(id, P6), ...extra });
const RAJU = (extra: Partial<Look2> = {}) => look("raju-nai", extra);

export const Stand: React.FC<{ l: Look2; x: number; feet?: number; waist?: number; h?: number; mood?: Mood2; flip?: boolean; blink?: number }> = ({ l, x, feet = 1650, waist, h = 800, mood = "happy", flip, blink = 0 }) => {
  const gap = h * (30 / 800);
  const bottom = waist !== undefined ? 1920 - (waist - h * (559 / 800)) - h : 1920 - feet - gap;
  return (
    <div style={{ position: "absolute", left: x, bottom }}>
      {waist === undefined && <div style={{ position: "absolute", left: h * 0.12, width: h * 0.26, bottom: gap - h * 0.018, height: h * 0.045, borderRadius: "50%", background: "rgba(40,30,20,0.25)" }} />}
      <Person2 look={l} palette={P6} height={h} mood={mood} flip={flip} blink={blink} />
    </div>
  );
};
const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>;
const Center: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>{children}</div>;
const Title: React.FC<{ y: number; size?: number; children: React.ReactNode }> = ({ y, size = 70, children }) => (
  <Center y={y}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: P6.text, textAlign: "center", lineHeight: 1.08, padding: "10px 30px 2px", margin: "0 40px", background: "rgba(255,253,250,0.94)", border: `4px solid ${INK}`, borderRadius: 26, boxShadow: "0 10px 24px rgba(0,0,0,0.15)" }}>{children}</div></Center>
);
const Pill: React.FC<{ bg?: string; color?: string; size?: number; children: React.ReactNode }> = ({ bg = "#FFFFFF", color = P6.text, size = 46, children }) => (
  <div style={{ display: "inline-block", background: bg, color, border: `4px solid ${INK}`, borderRadius: 999, padding: "6px 26px 0", fontFamily: FONT, fontWeight: 800, fontSize: size, whiteSpace: "nowrap", boxShadow: "0 6px 14px rgba(0,0,0,0.12)" }}>{children}</div>
);
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 30, padding: "20px 30px", fontFamily: FONT, color: P6.text, boxShadow: "0 12px 28px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Bubble: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 40, padding: "18px 30px 12px", fontFamily: FONT, fontWeight: 800, fontSize: 48, color: P6.text, textAlign: "center", lineHeight: 1.15, boxShadow: "0 10px 24px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Cap: React.FC<{ words: string; hi?: string[] }> = ({ words, hi = [] }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top: 1395, display: "flex", justifyContent: "center" }}>
    <div style={{ background: "rgba(255,253,250,0.95)", border: `3px solid ${P6.text}`, borderRadius: 34, padding: "10px 26px 6px", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: P6.text, textAlign: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}>
      {words.split(" ").map((w, i) => <span key={i} style={{ margin: "0 8px", padding: hi.includes(w) ? "0 10px" : 0, borderRadius: 12, background: hi.includes(w) ? P6.highlight : "transparent" }}>{w}</span>)}
    </div>
  </div>
);
const Tint: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;
const Emoji: React.FC<{ x: number; y: number; size?: number; children: string }> = ({ x, y, size = 90, children }) => <At x={x} y={y} style={{ fontSize: size }}>{children}</At>;
const Steam: React.FC<{ x: number; y: number }> = ({ x, y }) => <At x={x} y={y}><Chai6 size={70} /></At>;

// ============================== FRAMES ==============================
// P0 · Hook
export const K01: React.FC = () => (
  <AbsoluteFill><BG id="ep006-street" />
    <Stand l={RAJU()} x={350} feet={1500} h={760} mood="worried" />
    <Stand l={look("bike-bhaiya")} x={-60} feet={1690} h={780} mood="angry" flip />
    <Stand l={look("college-boy")} x={720} feet={1700} h={760} mood="sad" />
    <At x={60} y={1240} style={{ fontSize: 80 }}>💨</At><At x={960} y={1260} style={{ fontSize: 80 }}>💨</At>
    <Title y={270} size={62}>Har <span style={{ color: P6.accent }}>Sunday</span>: <span style={{ color: RED }}>10 grahak</span><br />bina cutting laut gaye! ✂️❌</Title>
    <Cap words="10 grahak bina baal katwaaye" hi={["10"]} />
  </AbsoluteFill>
);
export const K02: React.FC = () => (
  <AbsoluteFill><BG id="ep006-saloon" />
    <ChairBack6 mirror={2} />
    <Tint c="rgba(40,30,60,0.28)" />
    <div style={{ position: "absolute", left: 0, top: 1080, width: 520, height: 560, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,240,160,0.75), rgba(255,240,160,0) 70%)" }} />
    <Bench6 x={30} y={1320} w={440} />
    <Stand l={RAJU()} x={440} feet={1650} h={800} mood="worried" />
    <At x={210} y={1180} style={{ fontSize: 110 }}>❓</At>
    <At x={60} y={290}><Pill bg="#FFFFFF" size={46}>💰 Daam? ✅ theek</Pill></At>
    <At x={60} y={390}><Pill bg="#FFFFFF" size={46}>✂️ Kaam? ✅ badhiya</Pill></At>
    <Title y={510} size={70}>Wajah… <span style={{ color: RED }}>ek khaali bench!</span> 🪑</Title>
    <Cap words="na kaam... ek khaali bench!" hi={["khaali", "bench!"]} />
  </AbsoluteFill>
);
// P1 · Pehle
export const K03: React.FC = () => (
  <AbsoluteFill><BG id="ep006-street" />
    <At x={110} y={740}><BarberPole6 height={300} /></At>
    <Stand l={RAJU()} x={360} feet={1500} h={760} mood="happy" />
    <Stand l={look("chhotu-saloon")} x={680} feet={1510} h={660} mood="excited" flip />
    <At x={60} y={280}><Pill bg={GOLD} size={42}>📍 Govind Nagar, Kanpur</Pill></At>
    <At x={60} y={1080}><Card style={{ fontSize: 36, fontWeight: 800, padding: "10px 20px", lineHeight: 1.2 }}>Haath saaf ✂️<br />Poora mohalla yahin 🏘️</Card></At>
    <Cap words="haath itna saaf ki poora mohalla..." hi={["saaf"]} />
  </AbsoluteFill>
);
export const K04: React.FC = () => (
  <AbsoluteFill><BG id="ep006-saloon" />
    <Reflection6 mirror={2} l={look("tiwari-ji")} mood="neutral" />
    <ChairBack6 mirror={2} l={look("tiwari-ji")} />
    <At x={110} y={260}><Clock6 size={150} min={0} hour={11} /></At>
    <Stand l={look("akhbaar-uncle", { prop: "none" })} x={-50} waist={1340} h={620} mood="neutral" />
    <Stand l={look("bike-bhaiya")} x={110} waist={1340} h={640} mood="worried" />
    <Stand l={look("college-boy", { prop: "none" })} x={260} waist={1340} h={620} mood="sad" />
    <Bench6 x={10} y={1310} w={500} />
    <Stand l={RAJU()} x={470} feet={1660} h={800} mood="worried" />
    <Bubble style={{ left: 30, top: 520 }}>"Raju bhai,<br />kitni der?" ⏳</Bubble>
    <Bubble style={{ left: 560, top: 400, fontSize: 42 }}>"Bas… thodi der" 😅</Bubble>
    <At x={300} y={285}><Pill bg={P6.highlight} size={44}>Sunday = lambi line 😩</Pill></At>
    <Cap words="Raju bhai, kitni der?" hi={["kitni", "der?"]} />
  </AbsoluteFill>
);
export const K05: React.FC = () => (
  <AbsoluteFill><BG id="ep006-saloon" />
    <Reflection6 mirror={2} l={look("tiwari-ji")} mood="neutral" />
    <ChairBack6 mirror={2} l={look("tiwari-ji")} />
    <At x={110} y={260}><Clock6 size={150} min={10} hour={11} /></At>
    <At x={270} y={300}><Pill bg={RED} color="#FFFFFF" size={40}>+10 min</Pill></At>
    <Stand l={look("akhbaar-uncle", { prop: "none" })} x={-50} waist={1340} h={620} mood="sad" />
    <Bench6 x={10} y={1310} w={320} />
    <Stand l={look("bike-bhaiya")} x={250} feet={1700} h={800} mood="angry" flip />
    <Stand l={RAJU()} x={540} feet={1660} h={760} mood="sad" />
    <Bubble style={{ left: 120, top: 560 }}>"Baad mein<br />aata hoon!" 🚶</Bubble>
    <At x={40} y={980} style={{ fontSize: 70 }}>👋</At>
    <Title y={420} size={48}>…aur woh <span style={{ color: RED }}>kabhi nahi aata</span> 💔</Title>
    <Cap words="Aur woh kabhi nahi aata." hi={["kabhi", "nahi"]} />
  </AbsoluteFill>
);
export const K06: React.FC = () => (
  <AbsoluteFill><BG id="ep006-saloon" />
    <Reflection6 mirror={1} l={look("college-boy")} mood="angry" />
    <ChairBack6 mirror={1} l={look("college-boy")} />
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><ellipse cx={600} cy={845} rx={30} ry={22} fill="#F2CDA8" stroke={INK} strokeWidth={3} /><ellipse cx={500} cy={870} rx={18} ry={14} fill="#F2CDA8" stroke={INK} strokeWidth={2.5} /></svg>
    <Stand l={RAJU()} x={90} feet={1660} h={800} mood="worried" />
    <At x={620} y={760} style={{ fontSize: 80 }}>⚡</At><At x={400} y={720} style={{ fontSize: 60 }}>✂️</At>
    <At x={800} y={1080} style={{ fontSize: 70 }}>😬</At>
    <At x={60} y={290}><Pill bg="#FFFFFF" size={44}>Jaldi jaldi kaata… ✂️⚡</Pill></At>
    <Title y={400} size={60}>Cutting <span style={{ color: RED }}>bigad gayi!</span> 😬</Title>
    <Cap words="toh cutting bigad gayi." hi={["bigad"]} />
  </AbsoluteFill>
);
// P2 · Turning point (bank)
export const K07: React.FC = () => (
  <AbsoluteFill><BG id="ep006-bank" />
    <Stand l={RAJU({ prop: "none" })} x={150} feet={1680} h={800} mood="neutral" />
    <At x={470} y={1170}><Token6 n={52} width={200} rot={-8} /></At>
    <At x={720} y={1180}><Clock6 size={170} min={40} hour={12} rim={TEAL} /></At>
    <At x={690} y={1090}><Pill bg={P6.highlight} size={40}>⏱️ 40 minute</Pill></At>
    <At x={60} y={590}><Pill bg="#FFFFFF" size={34}>📺 TV</Pill></At>
    <At x={760} y={540}><Pill bg="#FFFFFF" size={34}>🔢 Number</Pill></At>
    <Cap words="haath mein token, screen pe number" hi={["token"]} />
  </AbsoluteFill>
);
export const K08: React.FC = () => (
  <AbsoluteFill><BG id="ep006-bank" />
    <Tint c="rgba(255,236,200,0.35)" />
    <Stand l={RAJU({ prop: "none" })} x={260} feet={1680} h={840} mood="surprised" />
    <Bubble style={{ left: 120, top: 560, fontSize: 52 }}>"Itni der ho gayi?<br /><span style={{ color: P6.accent }}>Pata hi nahi chala!</span>" 😲</Bubble>
    <At x={760} y={1060}><Clock6 size={180} min={40} hour={12} rim={TEAL} /></At>
    <At x={100} y={1100} style={{ fontSize: 90 }}>❓</At>
    <Cap words="Pata hi nahi chala!" hi={["nahi", "chala!"]} />
  </AbsoluteFill>
);
// P3 · Concept
export const K09: React.FC = () => (
  <AbsoluteFill><BG id="ep006-concept" />
    <Center y={300}><Card style={{ textAlign: "center", padding: "20px 44px" }}>
      <div style={{ fontSize: 34, opacity: 0.7, fontWeight: 600 }}>Harvard Business School 🎓</div>
      <div style={{ fontSize: 76, fontWeight: 800 }}>David Maister</div>
      <div style={{ fontSize: 32, fontWeight: 800, color: P6.accent }}>"The Psychology of Waiting Lines" · 1985</div>
    </Card></Center>
    <Center y={720}><div style={{ fontSize: 210 }}>⏳🧠</div></Center>
    <Center y={1040}><Pill bg={P6.highlight} size={48}>Intezaar ka asar 🕰️</Pill></Center>
    <Cap words="Harvard ke professor David Maister" hi={["Maister"]} />
  </AbsoluteFill>
);
export const K10: React.FC = () => (
  <AbsoluteFill><BG id="ep006-concept" />
    <At x={50} y={300}><Card style={{ width: 440, height: 760, textAlign: "center", background: "#F1EEF6", boxSizing: "border-box" }}>
      <div style={{ fontSize: 44, fontWeight: 800 }}>Haath khaali 🫥</div>
      <div style={{ margin: "30px auto 10px", width: 220 }}><Clock6 size={220} min={10} hour={3} rim="#8D99AE" /></div>
      <div style={{ fontSize: 64, fontWeight: 800, color: RED }}>10 min</div>
      <div style={{ fontSize: 40, fontWeight: 800 }}>= ghante jaise 😩</div>
    </Card></At>
    <At x={590} y={300}><Card style={{ width: 440, height: 760, textAlign: "center", background: "#E7FAF3", boxSizing: "border-box" }}>
      <div style={{ fontSize: 44, fontWeight: 800 }}>Mann laga 😊</div>
      <div style={{ margin: "30px auto 10px", width: 220 }}><Clock6 size={220} min={10} hour={3} rim={TEAL} /></div>
      <div style={{ fontSize: 64, fontWeight: 800, color: GREEN }}>10 min</div>
      <div style={{ fontSize: 40, fontWeight: 800 }}>= pal mein ⚡</div>
    </Card></At>
    <Center y={1110}><Pill bg="#FFFFFF" size={46}>Ghadi wahi… ehsaas alag! 🕰️</Pill></Center>
    <Cap words="wahi 10 minute pal mein nikal jaate hain" hi={["pal"]} />
  </AbsoluteFill>
);
export const K11: React.FC = () => (
  <AbsoluteFill><BG id="ep006-concept" />
    <Center y={290}><Card style={{ textAlign: "center", fontSize: 60, fontWeight: 800, lineHeight: 1.15 }}>Grahak intezaar se nahi…<br /><span style={{ color: P6.accent }}>khaali intezaar</span> se bhaagta hai 🏃</Card></Center>
    <At x={120} y={760}><div style={{ width: 360, textAlign: "center" }}><div style={{ fontSize: 150 }}>🪑</div><Pill bg="#EDEDED" size={38}>Khaali = 🏃💨</Pill></div></At>
    <At x={600} y={760}><div style={{ width: 360, textAlign: "center" }}><div style={{ fontSize: 150 }}>📰☕</div><Pill bg={P6.highlight} size={38}>Bhara = 😊</Pill></div></At>
    <Cap words="khaali intezaar se bhaagta hai." hi={["khaali", "intezaar"]} />
  </AbsoluteFill>
);
// P4 · Badlaav
export const K12: React.FC = () => (
  <AbsoluteFill><BG id="ep006-saloon" />
    <Reflection6 mirror={1} l={look("tiwari-ji")} mood="happy" />
    <ChairBack6 mirror={1} l={look("tiwari-ji")} />
    <Stand l={RAJU()} x={60} feet={1660} h={800} mood="happy" />
    <Stand l={look("sharma-papa")} x={700} feet={1680} h={780} mood="happy" flip />
    <Stand l={look("golu")} x={880} feet={1690} h={520} mood="excited" flip />
    <Bubble style={{ left: 30, top: 560, fontSize: 40, maxWidth: 400 }}>"Aap <span style={{ color: P6.accent }}>teesre number</span> pe ho… ⏱️ 20 minute"</Bubble>
    <Title y={280} size={56}>Intezaar ko <span style={{ color: GREEN }}>bhar diya</span> 🧩</Title>
    <At x={160} y={420}><Pill bg={P6.highlight} size={38}>Ab koi nahi poochta "kitni der?" 🙌</Pill></At>
    <Cap words="Aap teesre number pe ho... 20 minute." hi={["teesre", "20"]} />
  </AbsoluteFill>
);
export const K13: React.FC = () => (
  <AbsoluteFill><BG id="ep006-saloon" />
    <Stand l={look("akhbaar-uncle")} x={-30} waist={1340} h={640} mood="happy" />
    <Stand l={look("college-boy", { prop: "none" })} x={330} waist={1340} h={640} mood="excited" />
    <Bench6 x={20} y={1310} w={620} />
    <At x={300} y={1120}><FilmiMag6 width={150} rot={-10} /></At>
    <At x={690} y={1030}><Akhbaar6 width={300} rot={6} /></At>
    <At x={720} y={1280}><FilmiMag6 width={160} rot={8} color={TEAL} title="CINE STAR" /></At>
    <At x={60} y={290}><Pill bg="#FFFFFF" size={44}>📰 Roz ka akhbaar + filmi magazine</Pill></At>
    <At x={500} y={400}><Pill bg={GOLD} size={50}>Kharcha: sirf ₹5! 🪙</Pill></At>
    <Cap words="sirf ₹5 ka kharcha." hi={["₹5"]} />
  </AbsoluteFill>
);
export const K14: React.FC = () => (
  <AbsoluteFill><BG id="ep006-saloon" />
    <Stand l={look("akhbaar-uncle")} x={-30} waist={1340} h={640} mood="happy" />
    <Stand l={look("sharma-papa")} x={300} waist={1340} h={660} mood="excited" />
    <Bench6 x={20} y={1310} w={620} />
    <At x={690} y={830}><Radio6 size={300} /></At>
    <At x={130} y={1120}><Chai6 size={80} /></At><At x={430} y={1120}><Chai6 size={80} /></At>
    <Stand l={look("chhotu-saloon", { prop: "tray" })} x={720} feet={1660} h={680} mood="happy" flip />
    <At x={60} y={290}><Pill bg="#FFFFFF" size={44}>📻 Radio pe Kishore Kumar 🎶</Pill></At>
    <At x={360} y={400}><Pill bg={P6.accent} color="#FFFFFF" size={46}>☕ Haath mein garam chai</Pill></At>
    <Cap words="aur haath mein garam chai." hi={["garam", "chai."]} />
  </AbsoluteFill>
);
export const K15: React.FC = () => (
  <AbsoluteFill><BG id="ep006-saloon" />
    <Reflection6 mirror={1} l={look("tiwari-ji")} mood="happy" />
    <ChairBack6 mirror={1} l={look("tiwari-ji")} />
    <Reflection6 mirror={2} l={look("bike-bhaiya")} mood="happy" blink={1} extra={<div style={{ position: "absolute", left: 845, top: 520, fontSize: 90 }}>🙌</div>} />
    <ChairBack6 mirror={2} l={look("bike-bhaiya")} chair="#7B2CBF" />
    <Stand l={look("chhotu-saloon")} x={470} feet={1660} h={720} mood="excited" />
    <At x={850} y={770} style={{ fontSize: 100 }}>🙌</At>
    <At x={760} y={820} style={{ fontSize: 56 }}>〰️</At><At x={990} y={820} style={{ fontSize: 56 }}>〰️</At>
    <Title y={280} size={58}>Doosri kursi: <span style={{ color: P6.accent }}>2 min tel champi!</span> 💆</Title>
    <At x={60} y={420}><Pill bg={GREEN} color="#FFFFFF" size={38}>"Mera kaam shuru ho gaya!" ✅</Pill></At>
    <At x={560} y={1090}><Pill bg="#FFFFFF" size={32}>Aankhein band… sar halka 😌</Pill></At>
    <Cap words="Chhotu 2 minute ki tel champi karta!" hi={["champi"]} />
  </AbsoluteFill>
);
// P5 · Result
export const K16: React.FC = () => (
  <AbsoluteFill><BG id="ep006-saloon" />
    <At x={110} y={260}><Clock6 size={150} min={20} hour={11} /></At>
    <At x={270} y={300}><Pill bg="#FFFFFF" size={38}>Intezaar utna hi ⏱️</Pill></At>
    <Stand l={look("college-boy")} x={60} feet={1680} h={800} mood="excited" />
    <Stand l={RAJU()} x={600} feet={1650} h={800} mood="excited" flip />
    <Bubble style={{ left: 260, top: 460, fontSize: 52 }}>"Arey Raju,<br />aaj toh <span style={{ color: GREEN }}>jaldi ho gaya!</span>" 😄</Bubble>
    <At x={480} y={1000} style={{ fontSize: 80 }}>✨</At>
    <Cap words="Arey Raju, aaj toh jaldi ho gaya!" hi={["jaldi"]} />
  </AbsoluteFill>
);
export const K17: React.FC = () => (
  <AbsoluteFill><BG id="ep006-saloon" />
    <Stand l={look("akhbaar-uncle")} x={-30} waist={1340} h={600} mood="happy" />
    <Stand l={look("sharma-papa")} x={180} waist={1340} h={620} mood="happy" />
    <Stand l={look("golu", { prop: "none" })} x={380} waist={1400} h={460} mood="excited" />
    <Bench6 x={20} y={1310} w={620} />
    <At x={620} y={700}><Kamaai6 width={420} /></At>
    <At x={60} y={290}><Pill bg="#FFFFFF" size={44}>Koi beech mein nahi jaata 🙌</Pill></At>
    <At x={640} y={1210}><Pill bg={GOLD} size={46}>Kamaai +40% 📈</Pill></At>
    <Cap words="aur kamaai 40% badh gayi." hi={["40%"]} />
  </AbsoluteFill>
);
// P6 · Closing + CTA
export const K18: React.FC = () => (
  <AbsoluteFill><BG id="ep006-street" />
    <Tint c="rgba(255,200,150,0.14)" />
    <At x={110} y={740}><BarberPole6 height={300} /></At>
    <Stand l={RAJU()} x={300} feet={1500} h={760} mood="excited" />
    <Stand l={look("chhotu-saloon")} x={600} feet={1510} h={660} mood="excited" flip />
    <At x={60} y={270} style={{ width: 960 }}><Card style={{ textAlign: "center", fontSize: 50, fontWeight: 800, padding: "14px 24px" }}>Intezaar chhota nahi kiya… <span style={{ color: P6.accent }}>bas khaali nahi rehne diya</span> ❤️</Card></At>
    <At x={60} y={490}><Pill bg={P6.highlight} size={36}>💬 Aapke grahak intezaar mein kya karte hain? 👇</Pill></At>
    <At x={360} y={590}><Pill bg={P6.accent} color="#FFFFFF" size={38}>➕ Follow · Sujhaav Sakha</Pill></At>
    <Cap words="Follow kijiye Sujhaav Sakha" hi={["Sujhaav"]} />
  </AbsoluteFill>
);

export const EP006_FRAMES: { id: string; C: React.FC; title: string; time: string }[] = [
  { id: "01", C: K01, title: "Hook · 10 grahak laut gaye", time: "0–4 s" },
  { id: "02", C: K02, title: "Ek khaali bench!", time: "4–8 s" },
  { id: "03", C: K03, title: "Govind Nagar · Raju", time: "8–13 s" },
  { id: "04", C: K04, title: "Kitni der? Bas thodi der", time: "13–19 s" },
  { id: "05", C: K05, title: "Baad mein aata hoon", time: "19–23 s" },
  { id: "06", C: K06, title: "Jaldi kaata… bigad gayi", time: "23–27 s" },
  { id: "07", C: K07, title: "Bank: token, number, TV", time: "27–33 s" },
  { id: "08", C: K08, title: "Pata hi nahi chala!", time: "33–37 s" },
  { id: "09", C: K09, title: "David Maister", time: "37–41 s" },
  { id: "10", C: K10, title: "Khaali vs mann laga", time: "41–47 s" },
  { id: "11", C: K11, title: "Khaali intezaar se bhaagta", time: "47–52 s" },
  { id: "12", C: K12, title: "Teesre number · 20 min", time: "52–58 s" },
  { id: "13", C: K13, title: "Akhbaar + magazine · ₹5", time: "58–64 s" },
  { id: "14", C: K14, title: "Radio + garam chai", time: "64–68 s" },
  { id: "15", C: K15, title: "Chhotu ki tel champi", time: "68–78 s" },
  { id: "16", C: K16, title: "Aaj toh jaldi ho gaya!", time: "78–85 s" },
  { id: "17", C: K17, title: "Kamaai +40%", time: "85–90 s" },
  { id: "18", C: K18, title: "Closing + CTA", time: "90–98 s" },
];

export const FrameWithMark6: React.FC<{ C: React.FC }> = ({ C }) => <AbsoluteFill><C /><Watermark2 top={140} /></AbsoluteFill>;
const S = 0.3;
export const StoryboardSheet6: React.FC<{ part: 1 | 2 | 3 }> = ({ part }) => (
  <AbsoluteFill style={{ background: "linear-gradient(160deg,#9EE7DF,#FFE29A 50%,#FFC6D9)", fontFamily: FONT, padding: "28px 24px" }}>
    <div style={{ fontSize: 34, fontWeight: 800, color: P6.text, textAlign: "center" }}>Episode 6 · Khaali Intezaar (Raju ki kursi) — storyboard {part}/3</div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 26, marginTop: 18, padding: "0 60px" }}>
      {EP006_FRAMES.slice((part - 1) * 6, part * 6).map(({ id, C, title, time }) => (
        <div key={id} style={{ width: 1080 * S, textAlign: "center" }}>
          <div style={{ width: 1080 * S, height: 1920 * S, borderRadius: 18, overflow: "hidden", boxShadow: "0 6px 16px rgba(0,0,0,0.15)" }}>
            <div style={{ width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: "top left", position: "relative" }}><FrameWithMark6 C={C} /></div>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: P6.text, marginTop: 8 }}>S{Number(id)} · {title}</div>
          <div style={{ fontSize: 18, color: "#8A7E70" }}>{time}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
