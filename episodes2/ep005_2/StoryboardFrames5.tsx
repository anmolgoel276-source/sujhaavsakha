// Episode 5 — 18 storyboard frames (key moment of each scene, full detail) + 3 review sheets.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/800.css";
import { Person2, Look2, Mood2 } from "../../characters2/Person2";
import { castLook2 } from "../../characters2/cast2";
import { Watermark2 } from "../../brand2/Outro2";
import { P5, INK, FONT, GOLD, RED, GREEN, PriceTag5, SareeStand5, SpreadSaree5, Bill5, HouseCard5, AnchorPrice5, Compare5 } from "./props";

const BG: React.FC<{ id: string }> = ({ id }) => <Img src={staticFile(`backgrounds2/rendered/${id}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />;
const look = (id: string, extra: Partial<Look2> = {}): Look2 => ({ ...castLook2(id, P5), ...extra });
const SEEMA = (extra: Partial<Look2> = {}) => look("seema-saree", extra);

export const Stand: React.FC<{ l: Look2; x: number; feet?: number; waist?: number; h?: number; mood?: Mood2; flip?: boolean }> = ({ l, x, feet = 1575, waist, h = 800, mood = "happy", flip }) => {
  const gap = h * (30 / 800);
  const bottom = waist !== undefined ? 1920 - (waist - h * (559 / 800)) - h : 1920 - feet - gap;
  return (
    <div style={{ position: "absolute", left: x, bottom }}>
      {waist === undefined && <div style={{ position: "absolute", left: h * 0.12, width: h * 0.26, bottom: gap - h * 0.018, height: h * 0.045, borderRadius: "50%", background: "rgba(40,30,20,0.25)" }} />}
      <Person2 look={l} palette={P5} height={h} mood={mood} flip={flip} />
    </div>
  );
};
const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>;
const Center: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>{children}</div>;
const Title: React.FC<{ y: number; size?: number; children: React.ReactNode }> = ({ y, size = 70, children }) => (
  <Center y={y}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: P5.text, textAlign: "center", lineHeight: 1.08, padding: "10px 30px 2px", margin: "0 40px", background: "rgba(255,253,250,0.93)", borderRadius: 26 }}>{children}</div></Center>
);
const Pill: React.FC<{ bg?: string; color?: string; size?: number; children: React.ReactNode }> = ({ bg = "#FFFFFF", color = P5.text, size = 46, children }) => (
  <div style={{ display: "inline-block", background: bg, color, border: `4px solid ${INK}`, borderRadius: 999, padding: "6px 26px 0", fontFamily: FONT, fontWeight: 800, fontSize: size, whiteSpace: "nowrap" }}>{children}</div>
);
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 30, padding: "20px 30px", fontFamily: FONT, color: P5.text, boxShadow: "0 12px 28px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Bubble: React.FC<{ children: React.ReactNode; thought?: boolean; style?: React.CSSProperties }> = ({ children, thought, style }) => (
  <div style={{ position: "absolute", background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: thought ? 80 : 40, padding: "18px 30px 12px", fontFamily: FONT, fontWeight: 800, fontSize: 48, color: P5.text, textAlign: "center", lineHeight: 1.15, boxShadow: "0 10px 24px rgba(0,0,0,0.15)", ...style }}>{children}</div>
);
const Cap: React.FC<{ words: string; hi?: string[] }> = ({ words, hi = [] }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top: 1395, display: "flex", justifyContent: "center" }}>
    <div style={{ background: "rgba(255,253,250,0.95)", border: `3px solid ${P5.text}`, borderRadius: 34, padding: "10px 26px 6px", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: P5.text, textAlign: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}>
      {words.split(" ").map((w, i) => <span key={i} style={{ margin: "0 8px", padding: hi.includes(w) ? "0 10px" : 0, borderRadius: 12, background: hi.includes(w) ? P5.highlight : "transparent" }}>{w}</span>)}
    </div>
  </div>
);
const Tint: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;
const Sparkles: React.FC<{ pts: [number, number][]; size?: number }> = ({ pts, size = 60 }) => <>{pts.map(([x, y], i) => <At key={i} x={x} y={y} style={{ fontSize: size }}>✨</At>)}</>;

/** Seema's glass-top counter (drawn over characters standing behind it). */
export const ShopCounter5: React.FC = () => (
  <div style={{ position: "absolute", left: -10, width: 670, top: 1262, bottom: 0 }}>
    <div style={{ height: 30, background: "rgba(220,245,255,0.85)", border: `4px solid ${INK}` }} />
    <div style={{ position: "absolute", top: 30, left: 0, right: 0, height: 150, background: "#B07A4F", borderLeft: `4px solid ${INK}`, borderRight: `4px solid ${INK}`, display: "flex", gap: 10, padding: "14px 20px", boxSizing: "border-box" }}>
      {["#E63946", "#7B2CBF", "#F2B705", "#1FB5A6", "#FF6F91"].map((c, i) => <div key={i} style={{ flex: 1, background: "#DDF4FF", border: `3px solid ${INK}`, borderRadius: 6, display: "flex", alignItems: "flex-end", padding: 6 }}><div style={{ width: "100%", height: 46, background: c, border: `2px solid ${INK}`, borderRadius: 4, borderBottom: `8px solid ${GOLD}` }} /></div>)}
    </div>
    <div style={{ position: "absolute", top: 180, left: 0, right: 0, bottom: 0, background: "#9C6B45", borderLeft: `4px solid ${INK}`, borderRight: `4px solid ${INK}` }} />
  </div>
);
/** Emporium counter: maroon with gold trim. */
export const EmporiumCounter5: React.FC = () => (
  <div style={{ position: "absolute", left: 230, width: 560, top: 1262, height: 360 }}>
    <div style={{ height: 34, background: GOLD, border: `4px solid ${INK}` }} />
    <div style={{ position: "absolute", top: 34, left: 0, right: 0, bottom: 0, background: "#5E0F2B", borderLeft: `4px solid ${INK}`, borderRight: `4px solid ${INK}`, borderBottom: `4px solid ${INK}`, backgroundImage: `repeating-linear-gradient(90deg, transparent 0 136px, ${GOLD} 136px 140px)` }} />
  </div>
);

// ============================== FRAMES ==============================
// P0 · Hook
export const K01: React.FC = () => (
  <AbsoluteFill><BG id="ep005-shopfront" />
    <At x={140} y={860}><SareeStand5 width={300} glow /></At>
    <At x={330} y={1010}><PriceTag5 price="₹25,000" bg={GOLD} rot={-8} /></At>
    <Stand l={SEEMA()} x={560} feet={1650} h={820} mood="excited" />
    <Title y={280} size={64}><span style={{ color: P5.accent }}>₹25,000</span> ki saree ne<br />bikri <span style={{ color: GREEN }}>dugni</span> kar di! 📈</Title>
    <Cap words="Seema ki dukaan ki bikri dugni" hi={["dugni"]} />
  </AbsoluteFill>
);
export const K02: React.FC = () => (
  <AbsoluteFill><BG id="ep005-shopfront" />
    <Tint c="rgba(253,240,245,0.55)" />
    <Center y={500}><SareeStand5 width={400} glow /></Center>
    <At x={640} y={720} style={{ fontSize: 120 }}>🤫</At>
    <Center y={300}><Pill bg={P5.highlight} size={52}>Aur woh saree… shayad hi bikti hai!</Pill></Center>
    <Cap words="shayad hi kabhi bikti hai!" hi={["bikti"]} />
  </AbsoluteFill>
);
// P1 · Pehle
export const K03: React.FC = () => (
  <AbsoluteFill><BG id="ep005-shop" />
    <Stand l={SEEMA()} x={150} waist={1290} h={820} mood="happy" />
    <At x={60} y={280}><Pill bg="#FFFFFF" size={44}>📍 Aminabad, Lucknow</Pill></At>
    <At x={640} y={640}><Card style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.3, padding: "16px 26px" }}>Kapda badhiya ✅<br />Daam imaandaar ✅</Card></At>
    <ShopCounter5 />
    <Cap words="kapda badhiya, daam imaandaar" hi={["badhiya"]} />
  </AbsoluteFill>
);
export const K04: React.FC = () => (
  <AbsoluteFill><BG id="ep005-shop" />
    <Stand l={SEEMA()} x={40} waist={1290} h={820} mood="worried" />
    <Stand l={look("mrs-kapoor")} x={620} feet={1660} h={800} mood="surprised" flip />
    <At x={160} y={1080}><SpreadSaree5 width={380} body="#1FB5A6" /></At>
    <At x={250} y={1020}><PriceTag5 price="₹6,000" rot={6} size={40} /></At>
    <Bubble style={{ left: 420, top: 300, maxWidth: 600 }}>"<span style={{ color: RED }}>Chhe hazaar?!</span><br />Itni mehngi?" 😱</Bubble>
    <ShopCounter5 />
    <Cap words='"Chhe hazaar?! Itni mehngi?"' hi={['"Chhe', "hazaar?!"]} />
  </AbsoluteFill>
);
export const K05: React.FC = () => (
  <AbsoluteFill><BG id="ep005-shop-dull" />
    <Tint c="rgba(110,110,130,0.18)" />
    <Stand l={SEEMA({ prop: "none" })} x={120} waist={1290} h={820} mood="sad" />
    <Stand l={look("mrs-kapoor")} x={760} feet={1660} h={760} mood="neutral" />
    <At x={60} y={290}><Pill bg="#FFFFFF" size={48}>Bikri <span style={{ color: RED }}>½</span> 📉</Pill></At>
    <At x={640} y={600}><Pill bg="#FFFFFF" size={40}>Khaali haath… 👋</Pill></At>
    <ShopCounter5 />
    <Cap words="Bikri aadhi reh gayi." hi={["aadhi"]} />
  </AbsoluteFill>
);
export const K06: React.FC = () => (
  <AbsoluteFill><BG id="ep005-shop" />
    <Stand l={SEEMA({ prop: "none" })} x={60} waist={1290} h={820} mood="neutral" />
    <Stand l={look("seema-pati")} x={620} feet={1660} h={820} mood="neutral" flip />
    <Bubble style={{ left: 520, top: 300 }}>"Sasta maal<br />rakh lo." 🤷‍♂️</Bubble>
    <Bubble thought style={{ left: 40, top: 560, fontSize: 40 }}>Sirf achha, <span style={{ color: P5.accent }}>tikau kapda</span> 💪</Bubble>
    <ShopCounter5 />
    <Cap words="achha, tikau kapda bechna chahti thi" hi={["tikau"]} />
  </AbsoluteFill>
);
// P2 · Turning point
export const K07: React.FC = () => (
  <AbsoluteFill><BG id="ep005-emporium" />
    <Stand l={look("cc-salesman")} x={330} waist={1290} h={800} mood="happy" />
    <EmporiumCounter5 />
    <Stand l={SEEMA({ prop: "none" })} x={10} feet={1700} h={700} mood="surprised" />
    <Stand l={look("tanvi-bride")} x={760} feet={1700} h={700} mood="happy" flip />
    <Center y={430}><Pill bg={GOLD} size={50}>📍 Chandni Chowk, Dilli 🛍️</Pill></Center>
    <Cap words="Seema ne kamaal dekha" hi={["kamaal"]} />
  </AbsoluteFill>
);
export const K08: React.FC = () => (
  <AbsoluteFill><BG id="ep005-emporium" />
    <Stand l={look("cc-salesman")} x={330} waist={1290} h={800} mood="excited" />
    <At x={250} y={1060}><SpreadSaree5 width={540} body={RED} shine /></At>
    <EmporiumCounter5 />
    <At x={600} y={960}><PriceTag5 price="₹30,000" bg={GOLD} rot={8} size={48} /></At>
    <Stand l={look("tanvi-bride")} x={720} feet={1700} h={700} mood="surprised" flip />
    <Stand l={look("bansal-mummy")} x={860} feet={1720} h={680} mood="excited" flip />
    <Center y={420}><Pill bg="#FFFFFF" size={52}>Zari · Resham · <span style={{ color: P5.accent }}>Chamak</span> ✨</Pill></Center>
    <Sparkles pts={[[200, 980], [780, 1080], [480, 940]]} />
    <Cap words="zari, resham, chamak!" hi={["chamak!"]} />
  </AbsoluteFill>
);
export const K09: React.FC = () => (
  <AbsoluteFill><BG id="ep005-emporium" />
    <Stand l={look("cc-salesman")} x={330} waist={1290} h={800} mood="happy" />
    <At x={290} y={1080}><SpreadSaree5 width={460} body="#7B2CBF" border="#FFD86B" /></At>
    <EmporiumCounter5 />
    <At x={560} y={990}><PriceTag5 price="₹9,000" rot={6} size={46} /></At>
    <Stand l={SEEMA({ prop: "none" })} x={10} feet={1700} h={700} mood="surprised" />
    <Stand l={look("tanvi-bride")} x={760} feet={1700} h={700} mood="excited" flip />
    <Bubble style={{ left: 540, top: 420 }}>"Arey, yeh toh<br /><span style={{ color: GREEN }}>sasti</span> hai!" 😍</Bubble>
    <Bubble thought style={{ left: 30, top: 640, fontSize: 40 }}>₹9,000… aur <span style={{ color: RED }}>sasti?!</span> 🤯</Bubble>
    <Cap words="Nau hazaar... aur sasti?" hi={["sasti?"]} />
  </AbsoluteFill>
);
// P3 · Concept
export const K10: React.FC = () => (
  <AbsoluteFill><BG id="ep005-concept" />
    <Center y={300}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 118, color: P5.text, textAlign: "center", lineHeight: 0.95 }}>ANCHORING<br />EFFECT</div></Center>
    <At x={60} y={580} style={{ width: 960 }}><Card style={{ textAlign: "center", fontSize: 48, fontWeight: 800, background: P5.highlight }}>Jo daam pehle dikhe…<br />dimaag sab usi se naapta hai 🧠</Card></At>
    <Center y={860}><AnchorPrice5 price="₹30,000" size={330} /></Center>
    <Cap words="jo daam pehle dikhe" hi={["pehle"]} />
  </AbsoluteFill>
);
export const K11: React.FC = () => (
  <AbsoluteFill><BG id="ep005-concept" />
    <Center y={320}><Card style={{ textAlign: "center", padding: "18px 40px" }}><div style={{ fontSize: 34, opacity: 0.7, fontWeight: 600 }}>Nobel Prize 🏅</div><div style={{ fontSize: 66, fontWeight: 800 }}>Daniel Kahneman</div><div style={{ fontSize: 34, fontWeight: 800, color: P5.primary }}>Psychologist · research, 1974</div></Card></Center>
    <Center y={700}><div style={{ fontSize: 200 }}>🧠⚓</div></Center>
    <Center y={980}><Pill bg={P5.highlight} size={44}>Pehla number = dimaag ka khoonta</Pill></Center>
    <Cap words="Daniel Kahneman ki research" hi={["Kahneman"]} />
  </AbsoluteFill>
);
export const K12: React.FC = () => (
  <AbsoluteFill><BG id="ep005-suburb" />
    <Tint c="rgba(255,255,255,0.35)" />
    <Center y={280}><Pill bg="#FFFFFF" size={46}>🇺🇸 Ek hi ghar 🏠 · property dealers</Pill></Center>
    <At x={40} y={420}><HouseCard5 width={480} listed="Kam daam" guess="normal 🙂" /></At>
    <At x={560} y={420}><HouseCard5 width={480} listed="Zyada daam" guess="lakhon zyada! 😮" high /></At>
    <Stand l={look("us-dealer")} x={330} feet={1700} h={760} mood="surprised" />
    <Center y={1060}><Pill bg={P5.highlight} size={44}>Experts bhi phas gaye!</Pill></Center>
    <Cap words="keemat lakhon zyada lagaayi!" hi={["lakhon"]} />
  </AbsoluteFill>
);
export const K13: React.FC = () => (
  <AbsoluteFill><BG id="ep005-concept" />
    <Center y={300}><Pill bg="#FFFFFF" size={44}>Wahi ₹9,000 ki saree 👇</Pill></Center>
    <At x={60} y={420}><Compare5 width={960} /></At>
    <At x={60} y={960} style={{ width: 960 }}><Card style={{ textAlign: "center", fontSize: 50, fontWeight: 800 }}>Grahak daam nahi dekhta… <span style={{ color: P5.accent }}>pehle wale daam se tulna karta hai</span></Card></At>
    <Cap words="pehle wale daam se tulna" hi={["tulna"]} />
  </AbsoluteFill>
);
// P4 · Badlaav
export const K14: React.FC = () => (
  <AbsoluteFill><BG id="ep005-shopfront" />
    <At x={140} y={860}><SareeStand5 width={300} glow /></At>
    <At x={300} y={1040}><PriceTag5 price="₹25,000" bg={GOLD} rot={-8} /></At>
    <Stand l={SEEMA({ prop: "none" })} x={480} feet={1660} h={820} mood="excited" />
    <Title y={280} size={58}>Darwaze pe: <span style={{ color: RED }}>Shaahi Banarasi</span> ✨</Title>
    <Cap words="pacchees hazaar ki shaahi Banarasi saree" hi={["Banarasi"]} />
  </AbsoluteFill>
);
export const K15: React.FC = () => (
  <AbsoluteFill><BG id="ep005-shop" />
    <At x={700} y={560}><SareeStand5 width={250} glow stand={false} /></At>
    <At x={720} y={540}><PriceTag5 price="₹25,000" bg={GOLD} size={36} rot={-4} /></At>
    <Stand l={SEEMA({ prop: "none" })} x={60} waist={1290} h={820} mood="happy" />
    <Stand l={look("nirmala-ji")} x={700} feet={1700} h={720} mood="surprised" flip />
    <At x={60} y={290}><Card style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.3, padding: "14px 24px" }}>1️⃣ Pehle: ₹25,000 Banarasi<br />2️⃣ Phir: ₹6,000–9,000 sarees</Card></At>
    <ShopCounter5 />
    <At x={110} y={1660}><Pill bg={P5.highlight} size={38}>Daam same ✓ · Sirf tareeka badla 🔄</Pill></At>
    <Cap words="bas dikhane ka tareeka badla" hi={["tareeka"]} />
  </AbsoluteFill>
);
// P5 · Result
export const K16: React.FC = () => (
  <AbsoluteFill><BG id="ep005-shop" />
    <Stand l={SEEMA()} x={60} waist={1290} h={820} mood="excited" />
    <Stand l={look("pallavi-office")} x={680} feet={1700} h={740} mood="excited" flip />
    <Bubble style={{ left: 540, top: 290 }}>"Yeh wali <span style={{ color: GREEN }}>pack</span><br />kar dijiye!" 🛍️</Bubble>
    <At x={50} y={290}><Bill5 width={400} from="₹4,000" to="₹7,500" /></At>
    <At x={610} y={540}><Pill bg={GOLD} size={46}>Bikri × 2 📈</Pill></At>
    <ShopCounter5 />
    <Cap words='"Yeh wali pack kar dijiye!"' hi={["pack"]} />
  </AbsoluteFill>
);
export const K17: React.FC = () => (
  <AbsoluteFill><BG id="ep005-shopfront" />
    <At x={140} y={860}><SareeStand5 width={300} glow /></At>
    <At x={330} y={900} style={{ fontSize: 90 }}>😉</At>
    <Stand l={look("nirmala-ji")} x={440} feet={1680} h={640} mood="happy" />
    <Stand l={look("pallavi-office")} x={620} feet={1700} h={660} mood="excited" flip />
    <Stand l={look("mrs-kapoor")} x={800} feet={1690} h={650} mood="happy" flip />
    <Title y={280} size={52}>Aaj bhi darwaze pe…<br /><span style={{ color: P5.accent }}>chupchaap apna kaam</span> 🤫</Title>
    <Cap words="chupchaap apna kaam kar rahi hai" hi={["chupchaap"]} />
  </AbsoluteFill>
);
// P6 · Closing + CTA
export const K18: React.FC = () => (
  <AbsoluteFill><BG id="ep005-shopfront" />
    <Tint c="rgba(255,200,150,0.14)" />
    <At x={110} y={900}><SareeStand5 width={240} glow /></At>
    <Stand l={SEEMA()} x={330} feet={1660} h={800} mood="excited" />
    <Stand l={look("seema-pati", { prop: "none" })} x={640} feet={1670} h={800} mood="excited" flip />
    <At x={60} y={560} style={{ width: 960 }}><Card style={{ textAlign: "center", fontSize: 52, fontWeight: 800 }}>Daam ghatane se pehle… <span style={{ color: P5.accent }}>tulna sahi dikhaiye</span></Card></At>
    <At x={60} y={290}><Pill bg={P5.highlight} size={34}>💬 Aapki "₹25,000 wali saree" kaun si? 👇</Pill></At>
    <At x={420} y={400}><Pill bg={P5.accent} color="#FFFFFF" size={36}>➕ Follow · Sujhaav Sakha</Pill></At>
    <Cap words="Follow kijiye Sujhaav Sakha" hi={["Sujhaav"]} />
  </AbsoluteFill>
);

export const EP005_FRAMES: { id: string; C: React.FC; title: string; time: string }[] = [
  { id: "01", C: K01, title: "Hook · ₹25,000 saree", time: "0–4 s" },
  { id: "02", C: K02, title: "Shayad hi bikti hai!", time: "4–7 s" },
  { id: "03", C: K03, title: "Aminabad · Seema Sarees", time: "7–12 s" },
  { id: "04", C: K04, title: "Chhe hazaar?! Mehngi!", time: "12–17 s" },
  { id: "05", C: K05, title: "Khaali haath · bikri ½", time: "17–20 s" },
  { id: "06", C: K06, title: "Sasta maal? Nahi!", time: "20–27 s" },
  { id: "07", C: K07, title: "Chandni Chowk", time: "27–30 s" },
  { id: "08", C: K08, title: "₹30,000 dulhan saree", time: "30–34 s" },
  { id: "09", C: K09, title: "₹9,000… sasti?!", time: "34–40 s" },
  { id: "10", C: K10, title: "Anchoring Effect", time: "40–46 s" },
  { id: "11", C: K11, title: "Daniel Kahneman", time: "46–49 s" },
  { id: "12", C: K12, title: "Property dealers", time: "49–56 s" },
  { id: "13", C: K13, title: "Daam vs tulna", time: "56–60 s" },
  { id: "14", C: K14, title: "Darwaze pe Banarasi", time: "60–64 s" },
  { id: "15", C: K15, title: "Pehle Banarasi, phir…", time: "64–72 s" },
  { id: "16", C: K16, title: "Pack kar dijiye! ₹7,500", time: "72–79 s" },
  { id: "17", C: K17, title: "Chupchaap apna kaam", time: "79–83 s" },
  { id: "18", C: K18, title: "Closing + CTA", time: "83–97 s" },
];

export const FrameWithMark5: React.FC<{ C: React.FC }> = ({ C }) => <AbsoluteFill><C /><Watermark2 top={140} /></AbsoluteFill>;
const S = 0.3;
export const StoryboardSheet5: React.FC<{ part: 1 | 2 | 3 }> = ({ part }) => (
  <AbsoluteFill style={{ background: "linear-gradient(160deg,#FFC6D9,#FFE29A 50%,#B9C8FF)", fontFamily: FONT, padding: "28px 24px" }}>
    <div style={{ fontSize: 34, fontWeight: 800, color: P5.text, textAlign: "center" }}>Episode 5 · Anchoring Effect (Seema ki saree dukaan) — storyboard {part}/3</div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 26, marginTop: 18, padding: "0 60px" }}>
      {EP005_FRAMES.slice((part - 1) * 6, part * 6).map(({ id, C, title, time }) => (
        <div key={id} style={{ width: 1080 * S, textAlign: "center" }}>
          <div style={{ width: 1080 * S, height: 1920 * S, borderRadius: 18, overflow: "hidden", boxShadow: "0 6px 16px rgba(0,0,0,0.15)" }}>
            <div style={{ width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: "top left", position: "relative" }}><FrameWithMark5 C={C} /></div>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: P5.text, marginTop: 8 }}>S{Number(id)} · {title}</div>
          <div style={{ fontSize: 18, color: "#8A7E70" }}>{time}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
