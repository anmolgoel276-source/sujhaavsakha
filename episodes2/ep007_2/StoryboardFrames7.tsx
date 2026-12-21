// Episode 7 — 18 storyboard frames (key moment of each scene, full detail) + 3 review sheets.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/800.css";
import { Person2, Look2, Mood2 } from "../../characters2/Person2";
import { castLook2 } from "../../characters2/cast2";
import { Watermark2 } from "../../brand2/Outro2";
import { P7, INK, FONT, XRED, XGREEN, GOLD, GREEN, Jar7, JarRow7, PlumCake7, Phone7, Story7, Stamp7, Oven7, Easel7, StudyJars7 } from "./props";

const BG: React.FC<{ id: string }> = ({ id }) => <Img src={staticFile(`backgrounds2/rendered/${id}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />;
const look = (id: string, extra: Partial<Look2> = {}): Look2 => ({ ...castLook2(id, P7), ...extra });
const TANYA = (extra: Partial<Look2> = {}) => look("tanya-baker", extra);

export const Stand: React.FC<{ l: Look2; x: number; feet?: number; h?: number; mood?: Mood2; flip?: boolean; blink?: number }> = ({ l, x, feet = 1650, h = 800, mood = "happy", flip, blink = 0 }) => {
  const gap = h * (30 / 800);
  return (
    <div style={{ position: "absolute", left: x, bottom: 1920 - feet - gap }}>
      <div style={{ position: "absolute", left: h * 0.12, width: h * 0.26, bottom: gap - h * 0.018, height: h * 0.045, borderRadius: "50%", background: "rgba(40,30,20,0.25)" }} />
      <Person2 look={l} palette={P7} height={h} mood={mood} flip={flip} blink={blink} />
    </div>
  );
};
const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>;
const Center: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>{children}</div>;
const Title: React.FC<{ y: number; size?: number; children: React.ReactNode }> = ({ y, size = 70, children }) => (
  <Center y={y}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: P7.text, textAlign: "center", lineHeight: 1.08, padding: "10px 30px 2px", margin: "0 40px", background: "rgba(255,253,250,0.95)", border: `4px solid ${INK}`, borderRadius: 26, boxShadow: "0 10px 24px rgba(0,0,0,0.15)" }}>{children}</div></Center>
);
const Pill: React.FC<{ bg?: string; color?: string; size?: number; children: React.ReactNode }> = ({ bg = "#FFFFFF", color = P7.text, size = 46, children }) => (
  <div style={{ display: "inline-block", background: bg, color, border: `4px solid ${INK}`, borderRadius: 999, padding: "6px 26px 0", fontFamily: FONT, fontWeight: 800, fontSize: size, whiteSpace: "nowrap", boxShadow: "0 6px 14px rgba(0,0,0,0.12)" }}>{children}</div>
);
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 30, padding: "20px 30px", fontFamily: FONT, color: P7.text, boxShadow: "0 12px 28px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Bubble: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 40, padding: "18px 30px 12px", fontFamily: FONT, fontWeight: 800, fontSize: 48, color: P7.text, textAlign: "center", lineHeight: 1.15, boxShadow: "0 10px 24px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Cap: React.FC<{ words: string; hi?: string[] }> = ({ words, hi = [] }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top: 1395, display: "flex", justifyContent: "center" }}>
    <div style={{ background: "rgba(255,253,250,0.95)", border: `3px solid ${P7.text}`, borderRadius: 34, padding: "10px 26px 6px", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: P7.text, textAlign: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}>
      {words.split(" ").map((w, i) => <span key={i} style={{ margin: "0 8px", padding: hi.includes(w) ? "0 10px" : 0, borderRadius: 12, background: hi.includes(w) ? P7.highlight : "transparent" }}>{w}</span>)}
    </div>
  </div>
);
const Tint: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;
const E: React.FC<{ x: number; y: number; size?: number; children: string }> = ({ x, y, size = 90, children }) => <At x={x} y={y} style={{ fontSize: size }}>{children}</At>;

// ============================== FRAMES ==============================
// P0 · Hook
export const K01: React.FC = () => (
  <AbsoluteFill><BG id="ep007-kitchen" />
    <Stand l={TANYA()} x={300} feet={1660} h={820} mood="excited" />
    <Stand l={look("mitali")} x={700} feet={1690} h={760} mood="surprised" flip />
    <Bubble style={{ left: 660, top: 560, fontSize: 44 }}>"Aur hai kya?" 🥺</Bubble>
    <At x={40} y={560}><Stamp7 text="SOLD OUT" size={72} rot={-10} /></At>
    <Title y={290} size={58}>Grahakon ko <span style={{ color: XRED }}>"nahi"</span> bola…<br />aur <span style={{ color: GREEN }}>ek bhi cookie nahi bachi!</span> 🍪</Title>
    <Cap words="ek bhi cookie nahi bachi!" hi={["cookie", "bachi!"]} />
  </AbsoluteFill>
);
// P1 · Pehle
export const K02: React.FC = () => (
  <AbsoluteFill><BG id="ep007-kitchen" />
    <Stand l={TANYA()} x={360} feet={1660} h={820} mood="happy" />
    <At x={60} y={1130}><Jar7 width={170} count={9} lid={XRED} /></At>
    <At x={60} y={290}><Pill bg={GOLD} size={44}>📍 Kolkata</Pill></At>
    <At x={300} y={290}><Pill bg="#FFFFFF" size={40}>🏠 Ghar se chalti bakery</Pill></At>
    <Cap words="Tanya ki ghar se chalti bakery" hi={["bakery"]} />
  </AbsoluteFill>
);
export const K03: React.FC = () => (
  <AbsoluteFill><BG id="ep007-kitchen" />
    <Stand l={TANYA()} x={40} feet={1660} h={800} mood="worried" />
    <At x={430} y={1010}><JarRow7 n={5} width={120} /></At>
    <At x={430} y={1170}><JarRow7 n={5} width={120} /></At>
    <At x={500} y={420}><Pill bg={XRED} color="#FFFFFF" size={60}>100 jar 🍪</Pill></At>
    <At x={420} y={540}><Pill bg="#FFFFFF" size={38}>Pichhla December · din-raat 🌙</Pill></At>
    <Cap words="usne 100 jar cookies banayi." hi={["100"]} />
  </AbsoluteFill>
);
export const K04: React.FC = () => (
  <AbsoluteFill><BG id="ep007-kitchen" />
    <Tint c="rgba(30,30,60,0.18)" />
    <Stand l={TANYA({ prop: "phone" })} x={10} feet={1660} h={800} mood="sad" />
    <At x={560} y={300}><Phone7 width={430} title={<>Order now! 🍪<br />Cookies available!</>} likes="248" orders="🛒 0 order" /></At>
    <E x={480} y={1060} size={70}>👍</E><E x={980} y={980} size={70}>💔</E>
    <Cap words="Likes aate... order nahi." hi={["Likes", "nahi."]} />
  </AbsoluteFill>
);
export const K05: React.FC = () => (
  <AbsoluteFill><BG id="ep007-landing" />
    <Stand l={TANYA()} x={20} feet={1660} h={800} mood="sad" />
    <At x={330} y={1060}><Jar7 width={150} count={6} lid={XGREEN} /></At>
    <Stand l={look("ghosh-aunty")} x={560} feet={1680} h={780} mood="surprised" flip />
    <Stand l={look("rimjhim")} x={820} feet={1690} h={520} mood="excited" flip />
    <At x={60} y={290}><Pill bg="#FFFFFF" size={44}>📅 26 December</Pill></At>
    <At x={420} y={290}><Pill bg={XRED} color="#FFFFFF" size={46}>60 jar bache 😞</Pill></At>
    <At x={520} y={410}><Pill bg={GOLD} size={42}>Padosiyon mein muft 🎁</Pill></At>
    <Cap words="60 jar bache... muft baant diye." hi={["60", "muft"]} />
  </AbsoluteFill>
);
export const K06: React.FC = () => (
  <AbsoluteFill><BG id="ep007-kitchen" />
    <Tint c="rgba(30,30,60,0.22)" />
    <Stand l={look("tanya-maa")} x={40} feet={1660} h={780} mood="worried" />
    <Stand l={TANYA()} x={520} feet={1660} h={800} mood="sad" flip />
    <At x={470} y={1180}><JarRow7 n={3} width={100} /></At>
    <Bubble style={{ left: 40, top: 360, fontSize: 50 }}>"Beta, itni mehnat<br />ka kya fayda?" 😔</Bubble>
    <Cap words="Beta, itni mehnat ka kya fayda?" hi={["mehnat", "fayda?"]} />
  </AbsoluteFill>
);
// P2 · Turning point (Park Street)
export const K07: React.FC = () => (
  <AbsoluteFill><BG id="ep007-parkstreet" />
    <Stand l={look("dutta-dadu")} x={150} feet={1700} h={700} mood="neutral" />
    <Stand l={look("arjun-xmas")} x={340} feet={1700} h={740} mood="happy" />
    <Stand l={TANYA({ over: "#FFFFFF", overType: "sweater", patch: undefined, shirt: XRED })} x={560} feet={1710} h={760} mood="neutral" />
    <At x={790} y={900}><Easel7 width={290} lines={["Ek grahak —", "sirf EK", "plum cake 🎄"]} /></At>
    <At x={60} y={290}><Pill bg={GOLD} size={44}>📍 Park Street, Christmas 🎄</Pill></At>
    <Cap words="Ek grahak — sirf ek plum cake." hi={["sirf", "ek"]} />
  </AbsoluteFill>
);
export const K08: React.FC = () => (
  <AbsoluteFill><BG id="ep007-parkstreet" />
    <Stand l={look("bakery-uncle")} x={600} feet={1700} h={760} mood="happy" flip />
    <Stand l={TANYA({ over: "#FFFFFF", overType: "sweater", patch: undefined })} x={140} feet={1710} h={800} mood="excited" />
    <At x={420} y={1080}><PlumCake7 width={230} /></At>
    <At x={60} y={290}><Pill bg="#FFFFFF" size={46}>⏱️ 20 minute line mein…</Pill></At>
    <At x={420} y={400}><Pill bg={GREEN} color="#FFFFFF" size={46}>Cake haath mein! 🎉</Pill></At>
    <Cap words="20 minute baad — cake haath mein!" hi={["20", "cake"]} />
  </AbsoluteFill>
);
export const K09: React.FC = () => (
  <AbsoluteFill><BG id="ep007-parkstreet" />
    <Tint c="rgba(255,236,200,0.18)" />
    <Stand l={TANYA({ over: "#FFFFFF", overType: "sweater", patch: undefined })} x={240} feet={1710} h={840} mood="surprised" />
    <At x={640} y={1150}><PlumCake7 width={200} /></At>
    <Bubble style={{ left: 60, top: 330, fontSize: 46, maxWidth: 900 }}>"Mera cake toh <span style={{ color: GREEN }}>isse achha</span> hai…<br />phir bhi main <span style={{ color: XRED }}>20 minute line</span> mein khadi rahi?" 🤔</Bubble>
    <E x={80} y={1050} size={110}>❓</E>
    <Cap words="20 minute line mein khadi rahi?" hi={["20", "line"]} />
  </AbsoluteFill>
);
// P3 · Concept
export const K10: React.FC = () => (
  <AbsoluteFill><BG id="ep007-concept" />
    <Center y={300}><Card style={{ textAlign: "center", padding: "20px 44px" }}>
      <div style={{ fontSize: 76, fontWeight: 800, color: XRED }}>Scarcity Effect</div>
      <div style={{ fontSize: 44, fontWeight: 800 }}>"Jo kam ho, woh keemti lage" 💎</div>
    </Card></Center>
    <Center y={640}><Card style={{ textAlign: "center", padding: "18px 40px" }}>
      <div style={{ fontSize: 34, opacity: 0.7, fontWeight: 600 }}>Research 🎓 · 1975</div>
      <div style={{ fontSize: 68, fontWeight: 800 }}>Prof. Stephen Worchel</div>
      <div style={{ fontSize: 28, fontWeight: 800, color: P7.accent }}>Worchel, Lee & Adewole · J. of Personality & Social Psychology</div>
    </Card></Center>
    <Center y={980}><div style={{ fontSize: 200 }}>🍪🧠</div></Center>
    <Cap words="ise kehte hain Scarcity Effect" hi={["Scarcity", "Effect"]} />
  </AbsoluteFill>
);
export const K11: React.FC = () => (
  <AbsoluteFill><BG id="ep007-concept" />
    <Center y={290}><Pill bg={GOLD} size={50}>Ek jaisi cookies… do dabbe 🍪</Pill></Center>
    <Center y={430}><StudyJars7 width={920} /></Center>
    <Center y={1170}><Pill bg="#FFFFFF" size={46}>Swaad same… ehsaas alag! 😮</Pill></Center>
    <Cap words="do wali zyada tasty!" hi={["do", "tasty!"]} />
  </AbsoluteFill>
);
export const K12: React.FC = () => (
  <AbsoluteFill><BG id="ep007-concept" />
    <Center y={300}><Card style={{ textAlign: "center", fontSize: 64, fontWeight: 800, lineHeight: 1.15 }}>Jo <span style={{ color: P7.accent }}>har waqt</span> mile…<br />uski <span style={{ color: XRED }}>kadar kam</span> hoti hai 💡</Card></Center>
    <At x={110} y={720}><div style={{ width: 380, textAlign: "center" }}><JarRow7 n={3} width={120} /><div style={{ marginTop: 10 }}><Pill bg="#EDEDED" size={38}>Hamesha = 😐</Pill></div></div></At>
    <At x={620} y={720}><div style={{ width: 360, textAlign: "center" }}><Jar7 width={230} count={3} tag="1 of 50" /><div style={{ marginTop: 10 }}><Pill bg={P7.highlight} size={38}>Kam = 😍</Pill></div></div></At>
    <Cap words="uski kadar kam hoti hai." hi={["kadar"]} />
  </AbsoluteFill>
);
// P4 · Badlaav
export const K13: React.FC = () => (
  <AbsoluteFill><BG id="ep007-kitchen" />
    <Stand l={TANYA({ prop: "phone" })} x={0} feet={1660} h={800} mood="excited" />
    <At x={540} y={290}><Phone7 width={460} bg="#FFE3E8" title={<><span style={{ color: XRED }}>🎄 Christmas Tin</span><br />Sirf 50 jar<br /><span style={{ fontSize: 30 }}>Booking 20 Dec se</span><br /><span style={{ color: XGREEN, fontSize: 32 }}>Pehle aao, pehle pao ✨</span></>} likes="1.2k" orders="💬 312" /></At>
    <Cap words="Sirf 50 jar. Pehle aao, pehle pao." hi={["50", "Pehle"]} />
  </AbsoluteFill>
);
export const K14: React.FC = () => (
  <AbsoluteFill><BG id="ep007-kitchen" />
    <Stand l={TANYA()} x={20} feet={1660} h={780} mood="happy" />
    <At x={430} y={720}><Jar7 width={330} count={9} tag="17 of 50" /></At>
    <At x={60} y={290}><Story7 text="Bas 30 bache! 🔥" width={420} /></At>
    <At x={560} y={420}><Story7 text="Bas 10! ⏳" width={360} /></At>
    <Cap words='Har jar pe number — "17 of 50."' hi={["17", "50."]} />
  </AbsoluteFill>
);
export const K15: React.FC = () => (
  <AbsoluteFill><BG id="ep007-kitchen" />
    <Stand l={TANYA()} x={560} feet={1660} h={800} mood="happy" flip />
    <At x={80} y={920}><Oven7 width={380} on={false} /></At>
    <At x={60} y={300}><Pill bg="#FFFFFF" size={44}>50 ke baad… 🍪✅</Pill></At>
    <Title y={420} size={64}>Sach mein — <span style={{ color: XRED }}>oven band!</span> 🔌</Title>
    <At x={250} y={560}><Pill bg={GOLD} size={38}>Har cookie pe poora dhyaan 💛</Pill></At>
    <Cap words="50 ke baad oven band." hi={["oven", "band."]} />
  </AbsoluteFill>
);
// P5 · Result
export const K16: React.FC = () => (
  <AbsoluteFill><BG id="ep007-kitchen" />
    <Stand l={TANYA({ prop: "phone" })} x={20} feet={1660} h={800} mood="happy" />
    <At x={600} y={290}><Stamp7 text="SOLD OUT ✓" size={64} rot={-8} color={GREEN} /></At>
    <At x={380} y={430}><Pill bg={XRED} color="#FFFFFF" size={42}>2 din mein saare jar book! 📦</Pill></At>
    <Bubble style={{ left: 420, top: 600, fontSize: 42, maxWidth: 600 }}>"Sorry, is saal <span style={{ color: XRED }}>nahi</span>…<br />agle saal <span style={{ color: GREEN }}>pakka</span>." 🙏</Bubble>
    <At x={560} y={900}><Pill bg="#FFFFFF" size={38}>📋 30 log waiting mein</Pill></At>
    <Cap words="Sorry, is saal nahi... agle saal pakka." hi={["nahi...", "pakka."]} />
  </AbsoluteFill>
);
export const K17: React.FC = () => (
  <AbsoluteFill><BG id="ep007-landing" />
    <Stand l={look("mitali")} x={20} feet={1680} h={780} mood="excited" />
    <At x={330} y={1030}><Jar7 width={170} count={9} tag="17 of 50" /></At>
    <Stand l={look("ghosh-aunty", { prop: "none" })} x={560} feet={1690} h={760} mood="happy" flip />
    <At x={60} y={290}><Story7 text='"Mila 17 of 50!" 🎉' width={520} /></At>
    <At x={620} y={440}><Card style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.25, padding: "14px 24px" }}>Maal: <span style={{ color: P7.accent }}>aadha</span><br />Kharab: <span style={{ color: GREEN }}>zero</span><br />Munafa: <span style={{ color: GREEN }}>⬆️ zyada</span></Card></At>
    <Cap words="Maal aadha, kharab zero!" hi={["aadha,", "zero!"]} />
  </AbsoluteFill>
);
// P6 · Closing + CTA
export const K18: React.FC = () => (
  <AbsoluteFill><BG id="ep007-kitchen" />
    <Tint c="rgba(255,200,150,0.12)" />
    <Stand l={look("tanya-maa")} x={-20} feet={1660} h={740} mood="happy" />
    <Stand l={TANYA()} x={300} feet={1670} h={800} mood="excited" />
    <Stand l={look("ghosh-aunty", { prop: "none" })} x={640} feet={1690} h={760} mood="happy" flip />
    <At x={60} y={270} style={{ width: 960 }}><Card style={{ textAlign: "center", fontSize: 52, fontWeight: 800, padding: "14px 24px" }}>Jo hamesha milta hai… <span style={{ color: XRED }}>uska intezaar koi nahi karta</span> 🎄</Card></At>
    <At x={60} y={490}><Pill bg={P7.highlight} size={38}>💬 Aapki dukaan ka "sirf 50" kya hai? 👇</Pill></At>
    <At x={340} y={590}><Pill bg={XRED} color="#FFFFFF" size={38}>➕ Follow · Sujhaav Sakha</Pill></At>
    <Cap words="Follow kijiye Sujhaav Sakha" hi={["Sujhaav"]} />
  </AbsoluteFill>
);

export const EP007_FRAMES: { id: string; C: React.FC; title: string; time: string }[] = [
  { id: "01", C: K01, title: "Hook · \"nahi\" bola, sold out", time: "0–5 s" },
  { id: "02", C: K02, title: "Kolkata · Tanya's Tin", time: "5–9 s" },
  { id: "03", C: K03, title: "Pichhle December 100 jar", time: "9–13 s" },
  { id: "04", C: K04, title: "Likes aate… order nahi", time: "13–18 s" },
  { id: "05", C: K05, title: "60 jar bache · muft baante", time: "18–23 s" },
  { id: "06", C: K06, title: "Maa: kya fayda?", time: "23–27 s" },
  { id: "07", C: K07, title: "Park Street · sirf ek plum cake", time: "27–34 s" },
  { id: "08", C: K08, title: "20 minute · cake haath mein", time: "34–38 s" },
  { id: "09", C: K09, title: "Mera cake toh achha hai…", time: "38–44 s" },
  { id: "10", C: K10, title: "Scarcity Effect · Worchel 1975", time: "44–50 s" },
  { id: "11", C: K11, title: "10 cookies vs sirf 2", time: "50–56 s" },
  { id: "12", C: K12, title: "Kadar kam hoti hai", time: "56–59 s" },
  { id: "13", C: K13, title: "Christmas Tin · sirf 50", time: "59–66 s" },
  { id: "14", C: K14, title: "17 of 50 · ulti ginti", time: "66–71 s" },
  { id: "15", C: K15, title: "50 ke baad oven band", time: "71–74 s" },
  { id: "16", C: K16, title: "2 din mein book · sorry nahi", time: "74–81 s" },
  { id: "17", C: K17, title: "Mila 17 of 50! · munafa", time: "81–87 s" },
  { id: "18", C: K18, title: "Closing + CTA", time: "87–95 s" },
];

export const FrameWithMark7: React.FC<{ C: React.FC }> = ({ C }) => <AbsoluteFill><C /><Watermark2 top={140} /></AbsoluteFill>;
const S = 0.3;
export const StoryboardSheet7: React.FC<{ part: 1 | 2 | 3 }> = ({ part }) => (
  <AbsoluteFill style={{ background: "linear-gradient(160deg,#FFB4B4,#FFE29A 50%,#A8E6CF)", fontFamily: FONT, padding: "28px 24px" }}>
    <div style={{ fontSize: 34, fontWeight: 800, color: P7.text, textAlign: "center" }}>Episode 7 · Scarcity Effect (Tanya's Tin, Christmas) — storyboard {part}/3</div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 26, marginTop: 18, padding: "0 60px" }}>
      {EP007_FRAMES.slice((part - 1) * 6, part * 6).map(({ id, C, title, time }) => (
        <div key={id} style={{ width: 1080 * S, textAlign: "center" }}>
          <div style={{ width: 1080 * S, height: 1920 * S, borderRadius: 18, overflow: "hidden", boxShadow: "0 6px 16px rgba(0,0,0,0.15)" }}>
            <div style={{ width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: "top left", position: "relative" }}><FrameWithMark7 C={C} /></div>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: P7.text, marginTop: 8 }}>S{Number(id)} · {title}</div>
          <div style={{ fontSize: 18, color: "#8A7E70" }}>{time}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
