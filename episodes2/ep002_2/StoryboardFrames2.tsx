// Episode 2 — 16 storyboard frames (key moment of each scene, full detail) + 2 review sheets.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/800.css";
import { Person2, Look2, Mood2 } from "../../characters2/Person2";
import { castLook2 } from "../../characters2/cast2";
import { Watermark2 } from "../../brand2/Outro2";
import { P2, INK, FONT, DetailingMachine2, RateBoard2, RATES_TWO, RATES_THREE, Car2, CarGrid2, PhoneSMS2, Calendar2, Thaali2, Charpai2, Balance2, Camera2 } from "./props";

const BG: React.FC<{ id: string }> = ({ id }) => <Img src={staticFile(`backgrounds2/rendered/${id}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />;
const look = (id: string, extra: Partial<Look2> = {}): Look2 => ({ ...castLook2(id, P2), ...extra });
const BUNTY = (extra: Partial<Look2> = {}) => look("carwash", extra);

/** Standing on the ground with a shadow (feet at y), or seated behind something (waist at y). */
const Stand: React.FC<{ l: Look2; x: number; feet?: number; waist?: number; h?: number; mood?: Mood2; flip?: boolean }> = ({ l, x, feet = 1575, waist, h = 800, mood = "happy", flip }) => {
  const gap = h * (30 / 800);
  const bottom = waist !== undefined ? 1920 - (waist - h * (559 / 800)) - h : 1920 - feet - gap;
  return (
    <div style={{ position: "absolute", left: x, bottom }}>
      {waist === undefined && <div style={{ position: "absolute", left: h * 0.12, width: h * 0.26, bottom: gap - h * 0.018, height: h * 0.045, borderRadius: "50%", background: "rgba(40,50,70,0.25)" }} />}
      <Person2 look={l} palette={P2} height={h} mood={mood} flip={flip} />
    </div>
  );
};
const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>;
const Center: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>{children}</div>;
const Title: React.FC<{ y: number; size?: number; color?: string; children: React.ReactNode }> = ({ y, size = 76, color = P2.text, children }) => (
  <Center y={y}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color, textAlign: "center", lineHeight: 1.05, padding: "10px 30px 2px", margin: "0 40px", background: "rgba(255,253,246,0.82)", borderRadius: 26 }}>{children}</div></Center>
);
const Pill: React.FC<{ bg?: string; color?: string; size?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ bg = "#FFFFFF", color = P2.text, size = 46, children, style }) => (
  <div style={{ display: "inline-block", background: bg, color, border: `4px solid ${INK}`, borderRadius: 999, padding: "6px 26px 0", fontFamily: FONT, fontWeight: 800, fontSize: size, whiteSpace: "nowrap", ...style }}>{children}</div>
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
/** Static caption sample (56 px style). */
const Cap: React.FC<{ words: string; hi?: string[] }> = ({ words, hi = [] }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top: 1395, display: "flex", justifyContent: "center" }}>
    <div style={{ background: "rgba(255,253,246,0.95)", border: `3px solid ${P2.text}`, borderRadius: 34, padding: "10px 26px 6px", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: P2.text, maxWidth: 860, textAlign: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}>
      {words.split(" ").map((w, i) => <span key={i} style={{ margin: "0 8px", padding: hi.includes(w) ? "0 10px" : 0, borderRadius: 12, background: hi.includes(w) ? P2.highlight : "transparent" }}>{w}</span>)}
    </div>
  </div>
);
const Dust: React.FC = () => <>{Array.from({ length: 40 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 420 + ((i * 53) % 600), top: 620 + ((i * 97) % 700), width: 6 + (i % 4) * 3, height: 6 + (i % 4) * 3, borderRadius: "50%", background: "#B9A48A", opacity: 0.55 }} />)}</>;
const Tint: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;

// ============================== FRAMES ==============================
export const F01: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-machine-corner" />
    <At x={400} y={800} style={{ transform: "scale(1.35)", transformOrigin: "0 0" }}><DetailingMachine2 covered dust={1} cobweb={1} swing={-8} /></At>
    <Dust />
    <Stand l={BUNTY({ prop: "none" })} x={40} h={820} mood="sad" />
    <Title y={290} size={78}><span style={{ color: "#D7263D" }}>₹2.5 lakh</span> ki machine…<br />…sirf <span style={{ color: "#8A7B6A" }}>dhool</span> 😞</Title>
    <Cap words="sirf dhool jam rahi" hi={["dhool"]} />
  </AbsoluteFill>
);
export const F02: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-wash-day" />
    <At x={360} y={1080}><Car2 type="hatch" color="#F4F7FA" width={680} foam /></At>
    <At x={60} y={600}><RateBoard2 rates={RATES_TWO} width={480} /></At>
    <Stand l={BUNTY({ prop: "spray" })} x={640} h={760} mood="neutral" />
    <BG id="ep002-wash-front" />
    <Cap words="Full detailing, pandrah sau" hi={["pandrah"]} />
  </AbsoluteFill>
);
export const F03: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-wash-day" />
    <At x={60} y={620}><RateBoard2 rates={[{ ...RATES_TWO[0], tick: true }, RATES_TWO[1]]} width={480} /></At>
    <Stand l={look("office-man", { prop: "key" })} x={620} h={800} mood="surprised" flip />
    <BG id="ep002-wash-front" />
    <Bubble style={{ left: 480, top: 330 }}>"Pandrah sau?!<br /><span style={{ color: "#D7263D" }}>Bahut mehenga!</span> 😳"</Bubble>
    <Cap words="aur teen sau wala" hi={["teen"]} />
  </AbsoluteFill>
);
export const F04: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-wash-day" />
    <Tint c="rgba(235,242,250,0.75)" />
    <At x={70} y={300}><CarGrid2 total={30} grey={27} /></At>
    <Center y={1110}><Pill bg="#FFFFFF" size={60}>30 gaadi → <span style={{ color: "#D7263D" }}>27</span> sirf wash</Pill></Center>
    <Cap words="aur sattaees sirf wash" hi={["sattaees"]} />
  </AbsoluteFill>
);
export const F05: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-wash-night" />
    <At x={110} y={330}><Calendar2 month="MARCH" state="due" width={300} /></At>
    <Stand l={BUNTY({ capBack: true, prop: "none", shoulderCloth: undefined, leftProp: "none" })} x={150} waist={1330} h={780} mood="sad" />
    <At x={110} y={1260}><Charpai2 width={620} /></At>
    <At x={690} y={330} style={{ transform: "rotate(4deg)" }}><PhoneSMS2 text="EMI DUE ₹7,850 · Machine loan" scale={0.8} /></At>
    <At x={430} y={720} style={{ fontFamily: FONT, fontWeight: 800, fontSize: 60, color: "#FFE680" }}>Z z ₹ ₹</At>
    <Cap words="Bunty ki neend udti" hi={["neend"]} />
  </AbsoluteFill>
);
export const F06: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-dhaaba-night" />
    <Stand l={BUNTY({ capBack: true, prop: "none" })} x={140} waist={1330} h={780} mood="neutral" />
    <At x={60} y={1240}><Charpai2 width={640} plank /></At>
    <Stand l={look("chhotu")} x={720} feet={1590} h={600} mood="neutral" flip />
    <Cap words="ek sau ninyaanve," hi={["ninyaanve,"]} />
  </AbsoluteFill>
);
export const F07: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-dhaaba-night" />
    <div style={{ position: "absolute", left: 430, top: 600, width: 220, height: 210, borderRadius: "50%", border: "10px solid #FFD84D", boxShadow: "0 0 40px #FFD84D" }} />
    <Stand l={BUNTY({ capBack: true, prop: "none" })} x={140} waist={1330} h={780} mood="surprised" />
    <At x={60} y={1240}><Charpai2 width={640} plank /></At>
    <At x={260} y={1150}><Thaali2 width={300} /></At>
    <Tint c="rgba(120,120,140,0.18)" />
    <At x={300} y={780} style={{ fontSize: 110 }}>💡</At>
    <Bubble thought style={{ left: 470, top: 880, maxWidth: 560 }}>"Maine beech wali hi <span style={{ color: P2.accent }}>kyun</span> li?" 🤔</Bubble>
    <Cap words="beech wali hi kyun" hi={["kyun"]} />
  </AbsoluteFill>
);
export const F08: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-concept" />
    <Title y={330} size={120}>COMPROMISE<br />EFFECT</Title>
    <Center y={600}><Pill bg={P2.highlight} size={60}>= "beech ka raasta"</Pill></Center>
    <Center y={760}>
      <div style={{ display: "flex", gap: 30, alignItems: "flex-end" }}>
        {[["SASTA", "#B8C2CC", 170], ["BEECH", P2.primary, 230], ["MEHENGA", "#B8C2CC", 290]].map(([t, c, hgt]) => (
          <div key={t as string} style={{ width: 230, height: hgt as number, background: c as string, border: `5px solid ${INK}`, borderRadius: 24, display: "flex", alignItems: "flex-end", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "#FFFFFF", paddingBottom: 14, boxShadow: t === "BEECH" ? "0 0 50px #FFD84D" : "none" }}>{t as string}</div>
        ))}
      </div>
    </Center>
    <Center y={1160}><Card style={{ textAlign: "center", padding: "16px 36px" }}><div style={{ fontSize: 30, opacity: 0.7, fontWeight: 600 }}>Naam diya</div><div style={{ fontSize: 54, fontWeight: 800 }}>Itamar Simonson</div><div style={{ fontSize: 32, fontWeight: 800, color: P2.primary }}>Stanford · 1989</div></Card></Center>
    <Cap words="professor Itamar Simonson ne" hi={["Simonson"]} />
  </AbsoluteFill>
);
export const F09: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-concept" />
    <At x={70} y={290}><Balance2 stage="three" width={940} /></At>
    <At x={50} y={1080} style={{ width: 660 }}><Card style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.15 }}>"Log <s style={{ color: "#D7263D" }}>mehenga</s> nahi… <span style={{ color: "#2E9E6E" }}>samajhdaar</span> dikhna chahte hain"</Card></At>
    <Stand l={look("office-man")} x={760} h={560} mood="happy" flip />
    <Cap words="samajhdaar dikhna chahte hain" hi={["samajhdaar"]} />
  </AbsoluteFill>
);
export const F10: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-camera-shop" />
    <Title y={290} size={54}>2 camera → aadhe-aadhe<br /><span style={{ color: P2.accent }}>3rd mehenga → beech wala jeeta</span></Title>
    {[[22, "#B8C2CC", 150], [57, P2.primary, 450], [21, "#B8C2CC", 750]].map(([pc, c, x]) => (
      <div key={x as number} style={{ position: "absolute", left: x as number, top: 920 - (pc as number) * 7, width: 180, height: (pc as number) * 7, background: c as string, border: `4px solid ${INK}`, borderRadius: "16px 16px 0 0", fontFamily: FONT, fontWeight: 800, fontSize: 44, color: P2.text, textAlign: "center" }}><div style={{ marginTop: -62 }}>{pc as number}%{pc === 57 ? " ⭐" : ""}</div></div>
    ))}
    <At x={130} y={980}><Camera2 kind="basic" width={220} /></At>
    <At x={430} y={970}><Camera2 kind="mid" width={230} /></At>
    <At x={720} y={950}><Camera2 kind="pro" width={260} /></At>
    <At x={760} y={920}><Pill bg={P2.highlight} size={30}>NEW · bahut mehenga</Pill></At>
    <Cap words="log beech wala lene" hi={["beech"]} />
  </AbsoluteFill>
);
export const F11: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-wash-day" />
    <Tint c="rgba(255,196,120,0.14)" />
    <At x={50} y={560}><RateBoard2 rates={RATES_THREE} width={540} ribbon={false} /></At>
    <Stand l={BUNTY({ prop: "marker" })} x={640} h={780} mood="excited" />
    <BG id="ep002-wash-front" />
    <Cap words="Interior, saat sau rupaye" hi={["saat"]} />
  </AbsoluteFill>
);
export const F12: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-wash-day" />
    <At x={200} y={1000}><Car2 type="sedan" color="#E63946" width={860} shine /></At>
    <At x={430} y={1095} style={{ fontSize: 56 }}>💺</At><At x={640} y={1095} style={{ fontSize: 56 }}>🧹</At>
    <Center y={560}><div style={{ display: "flex", gap: 18 }}>{["💺 Seat ✨", "🧹 Carpet ✨", "🚗 Dashboard ✨"].map((t) => <Pill key={t} size={42}>{t}</Pill>)}</div></Center>
    <Stand l={BUNTY({ prop: "vacuum" })} x={0} h={760} mood="happy" />
    <BG id="ep002-wash-front" />
    <Cap words="sab naye jaisa" hi={["naye"]} />
  </AbsoluteFill>
);
export const F13: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-wash-day" />
    <At x={50} y={560}><RateBoard2 rates={RATES_THREE} width={540} ribbon /></At>
    <Stand l={BUNTY({ prop: "sponge" })} x={640} h={780} mood="happy" />
    <At x={860} y={700} style={{ fontSize: 90 }}>❤️</At>
    <BG id="ep002-wash-front" />
    <Cap words="utna hi dil se" hi={["dil"]} />
  </AbsoluteFill>
);
export const F14: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-wash-day" />
    <At x={-60} y={930}><Car2 type="suv" color="#B9C2CC" width={560} /></At>
    <At x={520} y={980}><Car2 type="maruti" color="#FFD84D" width={480} /></At>
    <Stand l={look("furniture", { prop: "key" })} x={60} h={700} mood="happy" />
    <Stand l={look("smart-woman")} x={360} h={680} mood="happy" />
    <Stand l={look("dadaji", { prop: "key" })} x={650} h={680} mood="happy" />
    <BG id="ep002-wash-front" />
    <At x={60} y={280} style={{ width: 960 }}>
      <Card style={{ textAlign: "center", padding: "14px 20px" }}>
        <div style={{ fontSize: 46, fontWeight: 800 }}>30 mein se <span style={{ color: P2.accent }}>15</span> → <span style={{ color: P2.accent }}>₹700</span> (aadhe grahak)</div>
        <div style={{ fontSize: 66, fontWeight: 800 }}><s style={{ color: "#B33A3A" }}>₹12,500</s> → <span style={{ color: "#2E9E6E" }}>₹18,500</span> /din</div>
      </Card>
    </At>
    <At x={640} y={580}><Stamp text="+₹6,000 roz" color="#2E9E6E" size={64} rot={5} /></At>
    <Cap words="saadhe athaarah hazaar roz!" hi={["athaarah"]} />
  </AbsoluteFill>
);
export const F15: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-machine-corner" />
    <At x={470} y={820} style={{ transform: "scale(1.3)", transformOrigin: "0 0" }}><DetailingMachine2 covered={false} dust={0} cobweb={0} loanTag={false} running /></At>
    <Stand l={BUNTY({ prop: "none" })} x={30} h={820} mood="excited" />
    <At x={90} y={290} style={{ transform: "rotate(-4deg)" }}><PhoneSMS2 text="EMI PAID ✔ ₹7,850" ok scale={0.7} /></At>
    <At x={600} y={330}><Calendar2 month="APRIL" state="paid" width={300} /></At>
    <Cap words="chehre pe muskaan wapas" hi={["muskaan"]} />
  </AbsoluteFill>
);
export const F16: React.FC = () => (
  <AbsoluteFill>
    <BG id="ep002-wash-day" />
    <Tint c="rgba(255,190,110,0.18)" />
    <At x={560} y={620}><RateBoard2 rates={RATES_THREE} width={470} ribbon /></At>
    <Stand l={BUNTY({ prop: "none" })} x={80} h={800} mood="excited" />
    <BG id="ep002-wash-front" />
    <At x={60} y={300} style={{ width: 960 }}><Card style={{ textAlign: "center", fontSize: 58, fontWeight: 800 }}>Grahak ko sasta nahi… <span style={{ color: P2.accent }}>sahi</span> option chahiye</Card></At>
    <At x={500} y={1170}><Pill bg={P2.highlight} size={40}>💬 Aapke 2 option? 👇</Pill></At>
    <At x={440} y={1262}><Pill bg={P2.primary} color="#FFFFFF" size={40}>➕ Follow · Sujhaav Sakha</Pill></At>
    <Cap words="Follow kijiye Sujhaav Sakha" hi={["Sujhaav"]} />
  </AbsoluteFill>
);

export const EP002_FRAMES: { id: string; C: React.FC; title: string; time: string }[] = [
  { id: "01", C: F01, title: "Hook · ₹2.5 lakh machine, dhool", time: "0–6 s" },
  { id: "02", C: F02, title: "Do option ka board", time: "6–13 s" },
  { id: "03", C: F03, title: "\"Bahut mehenga!\"", time: "13–18 s" },
  { id: "04", C: F04, title: "30 mein se 27", time: "18–21 s" },
  { id: "05", C: F05, title: "Kisht, neend udi", time: "21–26 s" },
  { id: "06", C: F06, title: "Raat ka dhaaba", time: "26–32 s" },
  { id: "07", C: F07, title: "\"Beech wali kyun li?\"", time: "32–37 s" },
  { id: "08", C: F08, title: "Compromise Effect · Simonson", time: "37–43 s" },
  { id: "09", C: F09, title: "Faltu kharcha vs samajhdaari", time: "43–51 s" },
  { id: "10", C: F10, title: "Camera research", time: "51–60 s" },
  { id: "11", C: F11, title: "Naya board · ₹700", time: "60–68 s" },
  { id: "12", C: F12, title: "Seat · carpet · dashboard", time: "68–72 s" },
  { id: "13", C: F13, title: "⭐ Sabse popular · dil se", time: "72–75 s" },
  { id: "14", C: F14, title: "Result · ₹18,500/din", time: "75–82 s" },
  { id: "15", C: F15, title: "Kisht paid · muskaan", time: "82–87 s" },
  { id: "16", C: F16, title: "Closing + CTA", time: "87–96 s" },
];

/** Frame wrapper adds the watermark like the real reel. */
export const FrameWithMark: React.FC<{ C: React.FC }> = ({ C }) => <AbsoluteFill><C /><Watermark2 top={140} /></AbsoluteFill>;

const S = 0.3;
export const StoryboardSheet2: React.FC<{ part: 1 | 2 }> = ({ part }) => (
  <AbsoluteFill style={{ background: "#F2EFE8", fontFamily: FONT, padding: "30px 24px" }}>
    <div style={{ fontSize: 44, fontWeight: 800, color: P2.text, textAlign: "center" }}>Episode 2 · Compromise Effect — storyboard {part}/2</div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 22, marginTop: 20 }}>
      {EP002_FRAMES.slice((part - 1) * 8, part * 8).map(({ id, C, title, time }) => (
        <div key={id} style={{ width: 1080 * S, textAlign: "center" }}>
          <div style={{ width: 1080 * S, height: 1920 * S, borderRadius: 18, overflow: "hidden", boxShadow: "0 6px 16px rgba(0,0,0,0.15)" }}>
            <div style={{ width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: "top left", position: "relative" }}><FrameWithMark C={C} /></div>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: P2.text, marginTop: 8 }}>S{Number(id)} · {title}</div>
          <div style={{ fontSize: 18, color: "#7A8794" }}>{time}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
