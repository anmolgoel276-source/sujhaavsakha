// 3 background styles x 2 locations, each location in its category palette, with cast in front.
import { AbsoluteFill } from "remotion";
import { Person2 } from "../../characters2/Person2";
import { castLook2 } from "../../characters2/cast2";
import { ChaiStall2, Salon2, BgStyle2 } from "../../backgrounds2/scenes2";
import { paletteFor2 } from "../palettes2";

const STYLES: { id: BgStyle2; label: string; note: string }[] = [
  { id: "minimal", label: "A · Minimal", note: "Few simple shapes. Characters & text stand out most." },
  { id: "illustrated", label: "B · Illustrated", note: "Full shop drawn with details. Feels like a real place." },
  { id: "layered", label: "C · Storybook Depth", note: "B + soft blur, warm light & paper grain. Most cinematic." },
];
const S = 0.4;

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ width: 1080 * S, height: 1920 * S, borderRadius: 26, overflow: "hidden", boxShadow: "0 6px 20px rgba(0,0,0,0.15)" }}>
    <div style={{ width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: "top left", position: "relative" }}>{children}</div>
  </div>
);

export const BackgroundOptions2: React.FC = () => {
  const food = paletteFor2("food");
  const life = paletteFor2("lifestyle");
  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF7F0", fontFamily: "DejaVu Sans, sans-serif", padding: "36px 40px" }}>
      <div style={{ fontSize: 52, fontWeight: 800, color: "#3D3355", textAlign: "center" }}>3 background styles (chai stall · salon)</div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 30 }}>
        {STYLES.map((s) => (
          <div key={s.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 1080 * S * 2 + 20 > 0 ? 1080 * S * 2 + 20 : 0 }}>
            <div style={{ display: "flex", gap: 20 }}>
              <Frame>
                <ChaiStall2 p={food} bg={s.id} />
                <div style={{ position: "absolute", left: 300, bottom: 240 }}><Person2 look={castLook2("chaiwala", food)} palette={food} height={900} /></div>
                <div style={{ position: "absolute", left: 690, bottom: 300 }}><Person2 look={castLook2("office-man", food)} palette={food} height={800} flip /></div>
              </Frame>
              <Frame>
                <Salon2 p={life} bg={s.id} />
                <div style={{ position: "absolute", left: 60, bottom: 240 }}><Person2 look={castLook2("salon-owner", life)} palette={life} height={900} /></div>
                <div style={{ position: "absolute", left: 470, bottom: 330 }}><Person2 look={castLook2("college-girl", life)} palette={life} height={820} flip /></div>
              </Frame>
            </div>
            <div style={{ fontSize: 40, fontWeight: 800, color: "#3D3355", marginTop: 22 }}>{s.label}</div>
            <div style={{ fontSize: 24, color: "#6B5F55", marginTop: 8, textAlign: "center" }}>{s.note}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
