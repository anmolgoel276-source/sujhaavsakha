// All 7 business backgrounds (illustrated + storybook depth), each in its category palette, with cast.
import { AbsoluteFill } from "remotion";
import { Person2 } from "../../characters2/Person2";
import { castLook2 } from "../../characters2/cast2";
import { SCENES2 } from "../../backgrounds2/scenes2";
import { paletteFor2 } from "../palettes2";

const S = 0.32;
const PEOPLE: Record<keyof typeof SCENES2, [string, string]> = {
  "chai-stall": ["chaiwala", "office-man"],
  salon: ["salon-owner", "college-girl"],
  "car-wash": ["carwash", "smart-woman"],
  furniture: ["furniture", "dadi"],
  restaurant: ["chef", "kid-girl"],
  "cycle-shop": ["cycle-shop", "kid-boy"],
  "book-store": ["bookstore", "dadaji"],
};

export const BackgroundSet2: React.FC = () => {
  const keys = Object.keys(SCENES2) as (keyof typeof SCENES2)[];
  const rows = [keys.slice(0, 4), keys.slice(4)];
  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF7F0", fontFamily: "DejaVu Sans, sans-serif", padding: "30px 30px" }}>
      <div style={{ fontSize: 46, fontWeight: 800, color: "#3D3355", textAlign: "center" }}>Backgrounds — illustrated + storybook depth</div>
      {rows.map((row, ri) => (
        <div key={ri} style={{ display: "flex", justifyContent: "center", gap: 30, marginTop: 24 }}>
          {row.map((k) => {
            const { Scene, category, name } = SCENES2[k];
            const p = paletteFor2(category);
            const [a, b] = PEOPLE[k];
            return (
              <div key={k} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 1080 * S, height: 1920 * S, borderRadius: 22, overflow: "hidden", boxShadow: "0 6px 18px rgba(0,0,0,0.15)" }}>
                  <div style={{ width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: "top left", position: "relative" }}>
                    <Scene p={p} />
                    <div style={{ position: "absolute", left: 120, bottom: 200 }}><Person2 look={castLook2(a, p)} palette={p} height={920} /></div>
                    <div style={{ position: "absolute", left: 560, bottom: 230 }}><Person2 look={castLook2(b, p)} palette={p} height={860} flip /></div>
                  </div>
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#3D3355", marginTop: 12 }}>{name}</div>
                <div style={{ fontSize: 18, color: "#7A6E64" }}>{category} palette</div>
              </div>
            );
          })}
        </div>
      ))}
    </AbsoluteFill>
  );
};
