// Episode 4 — 18 storyboard frames (key moment of each scene, full detail) + 3 review sheets.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/800.css";
import { Person2, Look2, Mood2 } from "../../characters2/Person2";
import { castLook2 } from "../../characters2/cast2";
import { Watermark2 } from "../../brand2/Outro2";
import { P4, INK, FONT, Stars4, Phone4, Review4, Reply4, RatingBadge4, SocialPost4, CounterBoard4, AdPoster4, ProfitBars4 } from "./props";

const BG: React.FC<{ id: string }> = ({ id }) => <Img src={staticFile(`backgrounds2/rendered/${id}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />;
const look = (id: string, extra: Partial<Look2> = {}): Look2 => ({ ...castLook2(id, P4), ...extra });
const GUPTA = (extra: Partial<Look2> = {}) => look("gupta-dhaba", extra);
const SONU = (extra: Partial<Look2> = {}) => look("sonu", extra);

const Stand: React.FC<{ l: Look2; x: number; feet?: number; waist?: number; h?: number; mood?: Mood2; flip?: boolean }> = ({ l, x, feet = 1575, waist, h = 800, mood = "happy", flip }) => {
  const gap = h * (30 / 800);
  const bottom = waist !== undefined ? 1920 - (waist - h * (559 / 800)) - h : 1920 - feet - gap;
  return (
    <div style={{ position: "absolute", left: x, bottom }}>
      {waist === undefined && <div style={{ position: "absolute", left: h * 0.12, width: h * 0.26, bottom: gap - h * 0.018, height: h * 0.045, borderRadius: "50%", background: "rgba(40,30,20,0.25)" }} />}
      <Person2 look={l} palette={P4} height={h} mood={mood} flip={flip} />
    </div>
  );
};
const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>;
const Center: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>{children}</div>;
const Title: React.FC<{ y: number; size?: number; children: React.ReactNode }> = ({ y, size = 70, children }) => (
  <Center y={y}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: P4.text, textAlign: "center", lineHeight: 1.08, padding: "10px 30px 2px", margin: "0 40px", background: "rgba(255,253,246,0.92)", borderRadius: 26 }}>{children}</div></Center>
);
const Pill: React.FC<{ bg?: string; color?: string; size?: number; children: React.ReactNode }> = ({ bg = "#FFFFFF", color = P4.text, size = 46, children }) => (
  <div style={{ display: "inline-block", background: bg, color, border: `4px solid ${INK}`, borderRadius: 999, padding: "6px 26px 0", fontFamily: FONT, fontWeight: 800, fontSize: size, whiteSpace: "nowrap" }}>{children}</div>
);
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 30, padding: "20px 30px", fontFamily: FONT, color: P4.text, boxShadow: "0 12px 28px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Bubble: React.FC<{ children: React.ReactNode; thought?: boolean; style?: React.CSSProperties }> = ({ children, thought, style }) => (
  <div style={{ position: "absolute", background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: thought ? 80 : 40, padding: "18px 30px 12px", fontFamily: FONT, fontWeight: 800, fontSize: 48, color: P4.text, textAlign: "center", lineHeight: 1.15, boxShadow: "0 10px 24px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Cap: React.FC<{ words: string; hi?: string[] }> = ({ words, hi = [] }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top: 1395, display: "flex", justifyContent: "center" }}>
    <div style={{ background: "rgba(255,253,246,0.95)", border: `3px solid ${P4.text}`, borderRadius: 34, padding: "10px 26px 6px", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: P4.text, textAlign: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}>
      {words.split(" ").map((w, i) => <span key={i} style={{ margin: "0 8px", padding: hi.includes(w) ? "0 10px" : 0, borderRadius: 12, background: hi.includes(w) ? P4.highlight : "transparent" }}>{w}</span>)}
    </div>
  </div>
);
const Tint: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;
/** Front of the dhaba counter (drawn over characters standing behind it). */
export const CounterFront4: React.FC = () => (
  <div style={{ position: "absolute", left: -10, right: -10, top: 1262, bottom: 0 }}>
    <div style={{ height: 58, background: "#B07A4F", border: `4px solid ${INK}` }} />
    <div style={{ position: "absolute", top: 58, left: 0, right: 0, bottom: 0, background: "#9C6B45", borderLeft: `4px solid ${INK}`, borderRight: `4px solid ${INK}`, backgroundImage: "repeating-linear-gradient(90deg, transparent 0 196px, #7E5434 196px 200px)" }} />
  </div>
);
const Crowd: React.FC<{ n?: number }> = ({ n = 6 }) => (
  <>
    {([["biker", 0, 1600, 640], ["meenal", 190, 1640, 600], ["family-papa", 370, 1610, 640], ["family-kid", 560, 1650, 420], ["family-mummy", 640, 1640, 600], ["aunty-traveller", 820, 1650, 580]] as const).slice(0, n).map(([id, x, feet, h], i) => <Stand key={i} l={look(id)} x={x} feet={feet} h={h} mood="happy" flip={i % 2 === 1} />)}
  </>
);

// ============================== FRAMES ==============================
// P0 · Hook
export const H01: React.FC = () => (
  <AbsoluteFill><BG id="ep004-dhaba-day" />
    <Stand l={GUPTA()} x={80} feet={1600} h={860} mood="happy" />
    <At x={540} y={760} style={{ transform: "rotate(4deg)" }}><Phone4 scale={0.85}><Review4 name="Rahul" stars={1} text="Roti kachchi thi." hot /></Phone4></At>
    <Title y={290} size={66}><span style={{ color: "#D7263D" }}>1★</span> review ne bachaya<br /><span style={{ color: P4.accent }}>25 saal</span> purana dhaba 🤯</Title>
    <Cap words="Ek 1-star review ne" hi={["1-star"]} />
  </AbsoluteFill>
);
export const H02: React.FC = () => (
  <AbsoluteFill><BG id="ep004-dhaba-day" />
    <Tint c="rgba(255,244,220,0.55)" />
    <Center y={560}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 340, color: "#D7263D", lineHeight: 1 }}>1<span style={{ color: "#F5B700" }}>★</span></div></Center>
    <Center y={980}><Pill bg={P4.highlight} size={64}>Haan… 1-star ne! 😮</Pill></Center>
    <Cap words="Haan... one-star ne!" hi={["one-star"]} />
  </AbsoluteFill>
);
// P1 · Pehle
export const H03: React.FC = () => (
  <AbsoluteFill><BG id="ep004-foodcourt" />
    <Stand l={look("biker")} x={520} feet={1640} h={640} mood="happy" />
    <Stand l={look("meenal")} x={760} feet={1650} h={600} mood="excited" flip />
    <Title y={280} size={60}>Naya food court · <span style={{ color: "#3FA7F5" }}>AC</span> ✨</Title>
    <Cap words="AC, chamakti lights" hi={["chamakti"]} />
  </AbsoluteFill>
);
export const H04: React.FC = () => (
  <AbsoluteFill><BG id="ep004-dhaba-day" />
    <Tint c="rgba(120,110,100,0.18)" />
    <Stand l={GUPTA()} x={330} feet={1560} h={820} mood="sad" />
    <At x={680} y={290}><RatingBadge4 value="3.4" width={330} /></At>
    <At x={80} y={300}><Pill bg="#FFFFFF" size={44}>Bikri <span style={{ color: "#D7263D" }}>½</span> 📉</Pill></At>
    <Cap words="Rating gir ke three point four" hi={["three", "point", "four"]} />
  </AbsoluteFill>
);
export const H05: React.FC = () => (
  <AbsoluteFill><BG id="ep004-dhaba-day" />
    <Stand l={GUPTA({ prop: "none" })} x={60} feet={1580} h={820} mood="worried" />
    <Stand l={SONU()} x={560} feet={1600} h={800} mood="worried" flip />
    <Bubble style={{ left: 380, top: 300, maxWidth: 640 }}>"Papa, <span style={{ color: "#D7263D" }}>zameen bech</span> dete hain."</Bubble>
    <At x={760} y={600} style={{ transform: "rotate(6deg)" }}><div style={{ background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 10, padding: "8px 18px 2px", fontFamily: FONT, fontWeight: 800, fontSize: 44, color: "#D7263D" }}>FOR SALE 🪧</div></At>
    <Cap words="Papa, zameen bech dete hain" hi={["zameen"]} />
  </AbsoluteFill>
);
export const H06: React.FC = () => (
  <AbsoluteFill><BG id="ep004-dhaba-night" />
    <Stand l={GUPTA({ prop: "none" })} x={430} feet={1560} h={760} mood="sad" />
    <Title y={290} size={56}>Raat bhar… <span style={{ color: "#7FB3D5" }}>thanda tandoor</span> 🌙</Title>
    <Cap words="thande tandoor ke paas" hi={["thande"]} />
  </AbsoluteFill>
);
// P2 · Turning point
export const H07: React.FC = () => (
  <AbsoluteFill><BG id="ep004-dhaba-night" />
    <Stand l={SONU()} x={460} feet={1600} h={820} mood="worried" flip />
    <Stand l={GUPTA({ prop: "none" })} x={20} feet={1580} h={800} mood="neutral" />
    <At x={60} y={280}><Phone4 scale={0.8}><Review4 name="Rahul" stars={1} text="Roti kachchi thi." hot /></Phone4></At>
    <Bubble style={{ left: 520, top: 380 }}>"<span style={{ color: "#D7263D" }}>Delete</span> karwaate hain!" 😠</Bubble>
    <Cap words="Delete karwaate hain!" hi={["Delete"]} />
  </AbsoluteFill>
);
export const H08: React.FC = () => (
  <AbsoluteFill><BG id="ep004-dhaba-night" />
    <Stand l={GUPTA({ prop: "phone", glasses: true })} x={40} feet={1600} h={860} mood="neutral" />
    <At x={520} y={290}><Phone4 scale={0.95}><Review4 name="Rahul" stars={1} text="Roti kachchi thi." /><Reply4 text={<>Aap sahi ho beta. Us din tandoor pe naya ladka tha. <b>Galti humari hai.</b> Agli baar aaiye… khana humari taraf se. 🙏</>} /></Phone4></At>
    <Cap words="Galti humari hai." hi={["Galti"]} />
  </AbsoluteFill>
);
export const H09: React.FC = () => (
  <AbsoluteFill><BG id="ep004-dhaba-day" />
    <Tint c="rgba(255,244,220,0.6)" />
    <At x={420} y={300} style={{ transform: "rotate(-2deg)" }}><SocialPost4 width={600} /></At>
    <Stand l={look("rahul-foodie")} x={30} feet={1620} h={780} mood="excited" />
    {["❤️", "🔁", "💬", "❤️", "🔁"].map((e, i) => <At key={i} x={[80, 300, 250, 960, 900][i]} y={[330, 420, 560, 1120, 1240][i]} style={{ fontSize: 70 }}>{e}</At>)}
    <Cap words="screenshot social media pe" hi={["social", "media"]} />
  </AbsoluteFill>
);
export const H10: React.FC = () => (
  <AbsoluteFill><BG id="ep004-dhaba-day" />
    <Crowd />
    <Stand l={GUPTA()} x={830} feet={1460} h={560} mood="surprised" flip />
    <Title y={290} size={70}>2 hafte → <span style={{ color: "#2E9E6E" }}>80</span> naye log 🚶‍♂️🚶‍♀️</Title>
    <Cap words="assi naye log aaye" hi={["assi"]} />
  </AbsoluteFill>
);
// P3 · Concept
export const H11: React.FC = () => (
  <AbsoluteFill><BG id="ep004-concept" />
    <Center y={320}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 124, color: P4.text, textAlign: "center", lineHeight: 0.95 }}>PRATFALL<br />EFFECT</div></Center>
    <Center y={610}><Card style={{ textAlign: "center", fontSize: 50, fontWeight: 800, background: P4.highlight }}>Galti maan lo…<br />bharosa badh jaata hai 🤝</Card></Center>
    <Center y={930}><Card style={{ textAlign: "center", padding: "16px 36px" }}><div style={{ fontSize: 30, opacity: 0.7, fontWeight: 600 }}>Psychologist</div><div style={{ fontSize: 58, fontWeight: 800 }}>Elliot Aronson</div><div style={{ fontSize: 32, fontWeight: 800, color: P4.primary }}>1966</div></Card></Center>
    <Cap words="Psychologist Elliot Aronson ne paaya" hi={["Aronson"]} />
  </AbsoluteFill>
);
export const H12: React.FC = () => (
  <AbsoluteFill><BG id="ep004-concept" />
    <At x={60} y={300}><AdPoster4 width={540} /></At>
    <At x={500} y={850}><ProfitBars4 width={520} /></At>
    <Cap words="Hum number do hain..." hi={["number", "do"]} />
  </AbsoluteFill>
);
export const H13: React.FC = () => (
  <AbsoluteFill><BG id="ep004-concept" />
    <At x={70} y={360} style={{ width: 440 }}><Card style={{ textAlign: "center", background: "#F1F1F1" }}><div style={{ fontSize: 110 }}>😇✨</div><div style={{ fontSize: 46, fontWeight: 800 }}>"Perfect"</div><div style={{ fontSize: 40, fontWeight: 800, color: "#D7263D" }}>= shaq 🤨</div></Card></At>
    <At x={570} y={360} style={{ width: 440 }}><Card style={{ textAlign: "center", background: "#E7F7EC" }}><div style={{ fontSize: 110 }}>🙏</div><div style={{ fontSize: 46, fontWeight: 800 }}>"Galti humari"</div><div style={{ fontSize: 40, fontWeight: 800, color: "#2E9E6E" }}>= bharosa 🤝</div></Card></At>
    <At x={60} y={950} style={{ width: 960 }}><Card style={{ textAlign: "center", fontSize: 52, fontWeight: 800 }}>Perfect dikhne wale pe shaq… <span style={{ color: P4.primary }}>galti maanne wale pe bharosa</span></Card></At>
    <Cap words="galti maanne wale pe bharosa" hi={["bharosa"]} />
  </AbsoluteFill>
);
// P4 · Badlaav
export const H14: React.FC = () => (
  <AbsoluteFill><BG id="ep004-counter" />
    <Stand l={GUPTA({ prop: "phone", glasses: true })} x={40} waist={1290} h={860} mood="happy" />
    <At x={560} y={290}><Phone4 scale={0.92}>
      <Review4 name="Neha" stars={5} text="Dal makhani 👌" scale={0.85} /><Reply4 scale={0.85} text="Shukriya beti! Phir aana 🙏" />
      <Review4 name="Vikas" stars={2} text="Late mila khana" scale={0.85} /><Reply4 scale={0.85} text="Maafi, galti humari. Agli baar jaldi 🙏" />
    </Phone4></At>
    <CounterFront4 />
    <Cap words="achha ho ya bura" hi={["bura"]} />
  </AbsoluteFill>
);
export const H15: React.FC = () => (
  <AbsoluteFill><BG id="ep004-counter" />
    <At x={260} y={330}><CounterBoard4 width={560} /></At>
    <Stand l={GUPTA()} x={560} waist={1290} h={820} mood="excited" flip />
    <At x={60} y={900}><Card style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.25 }}>Khana wahi ✓<br />Daam wahi ✓<br />Kharcha: <span style={{ color: P4.accent }}>himmat 💪</span></Card></At>
    <CounterFront4 />
    <Cap words="kharcha sirf thodi si himmat" hi={["himmat"]} />
  </AbsoluteFill>
);
// P5 · Result
export const H16: React.FC = () => (
  <AbsoluteFill><BG id="ep004-dhaba-day" />
    <Crowd />
    <At x={60} y={290}><Card style={{ textAlign: "center", padding: "14px 30px" }}><div style={{ fontSize: 34, fontWeight: 800, opacity: 0.7 }}>6 mahine</div><div style={{ fontSize: 84, fontWeight: 800 }}><s style={{ color: "#D7263D" }}>3.4</s> → <span style={{ color: "#2E9E6E" }}>4.6</span><span style={{ color: "#F5B700" }}>★</span></div></Card></At>
    <At x={620} y={310}><Pill bg={P4.highlight} size={54}>Bikri × 2 📈</Pill></At>
    <Cap words="three point four se four point six" hi={["four", "six"]} />
  </AbsoluteFill>
);
export const H17: React.FC = () => (
  <AbsoluteFill><BG id="ep004-counter" />
    <Stand l={GUPTA({ prop: "none" })} x={10} waist={1290} h={840} mood="excited" />
    <Stand l={SONU()} x={430} waist={1290} h={820} mood="happy" />
    <At x={700} y={300}><Phone4 scale={0.7}><Review4 name="Pooja" stars={4} text="Garam roti!" scale={0.9} /><Reply4 scale={0.9} text="Dhanyavaad! — Sonu 😊" /></Phone4></At>
    <CounterFront4 />
    <Cap words="ab reviews ka jawab wahi likhta hai" hi={["wahi"]} />
  </AbsoluteFill>
);
// P6 · Closing + CTA
export const H18: React.FC = () => (
  <AbsoluteFill><BG id="ep004-dhaba-day" />
    <Tint c="rgba(255,200,120,0.14)" />
    <Stand l={GUPTA()} x={80} feet={1600} h={820} mood="excited" />
    <Stand l={SONU({ prop: "none" })} x={520} feet={1610} h={800} mood="excited" flip />
    <At x={60} y={600} style={{ width: 960 }}><Card style={{ textAlign: "center", fontSize: 52, fontWeight: 800 }}>Galti chhupane se grahak jaata hai… <span style={{ color: P4.primary }}>maanne se laut aata hai</span></Card></At>
    <At x={60} y={290}><Pill bg={P4.highlight} size={36}>💬 Aapne kab kaha "Galti humari hai"? 👇</Pill></At>
    <At x={420} y={400}><Pill bg={P4.primary} color="#FFFFFF" size={36}>➕ Follow · Sujhaav Sakha</Pill></At>
    <Cap words="Follow kijiye Sujhaav Sakha" hi={["Sujhaav"]} />
  </AbsoluteFill>
);

export const EP004_FRAMES: { id: string; C: React.FC; title: string; time: string }[] = [
  { id: "01", C: H01, title: "Hook · 1★ ne bachaya", time: "0–4 s" },
  { id: "02", C: H02, title: "Haan… 1-star ne!", time: "4–6 s" },
  { id: "03", C: H03, title: "Naya food court", time: "6–10 s" },
  { id: "04", C: H04, title: "Rating 3.4 · bikri aadhi", time: "10–14 s" },
  { id: "05", C: H05, title: "Sonu: zameen bech do", time: "14–18 s" },
  { id: "06", C: H06, title: "Thanda tandoor", time: "18–22 s" },
  { id: "07", C: H07, title: "1★ review · Delete!", time: "22–27 s" },
  { id: "08", C: H08, title: "Galti humari hai", time: "27–36 s" },
  { id: "09", C: H09, title: "Screenshot viral", time: "36–40 s" },
  { id: "10", C: H10, title: "2 hafte · 80 naye log", time: "40–43 s" },
  { id: "11", C: H11, title: "Pratfall Effect · Aronson", time: "43–52 s" },
  { id: "12", C: H12, title: "Avis · We're No. 2", time: "52–61 s" },
  { id: "13", C: H13, title: "Perfect = shaq", time: "61–65 s" },
  { id: "14", C: H14, title: "Har review ka jawab", time: "65–70 s" },
  { id: "15", C: H15, title: "Counter board", time: "70–78 s" },
  { id: "16", C: H16, title: "3.4 → 4.6 · bikri ×2", time: "78–83 s" },
  { id: "17", C: H17, title: "Sonu likhta hai jawab", time: "83–87 s" },
  { id: "18", C: H18, title: "Closing + CTA", time: "87–96 s" },
];

export const FrameWithMark4: React.FC<{ C: React.FC }> = ({ C }) => <AbsoluteFill><C /><Watermark2 top={140} /></AbsoluteFill>;
const S = 0.3;
export const StoryboardSheet4: React.FC<{ part: 1 | 2 | 3 }> = ({ part }) => (
  <AbsoluteFill style={{ background: "linear-gradient(160deg,#FFE29A,#FFB4A2 55%,#9BE7E0)", fontFamily: FONT, padding: "28px 24px" }}>
    <div style={{ fontSize: 34, fontWeight: 800, color: P4.text, textAlign: "center" }}>Episode 4 · Pratfall Effect (Gupta ji ka dhaba) — storyboard {part}/3</div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 26, marginTop: 18, padding: "0 60px" }}>
      {EP004_FRAMES.slice((part - 1) * 6, part * 6).map(({ id, C, title, time }) => (
        <div key={id} style={{ width: 1080 * S, textAlign: "center" }}>
          <div style={{ width: 1080 * S, height: 1920 * S, borderRadius: 18, overflow: "hidden", boxShadow: "0 6px 16px rgba(0,0,0,0.15)" }}>
            <div style={{ width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: "top left", position: "relative" }}><FrameWithMark4 C={C} /></div>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: P4.text, marginTop: 8 }}>S{Number(id)} · {title}</div>
          <div style={{ fontSize: 18, color: "#8A7E70" }}>{time}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
