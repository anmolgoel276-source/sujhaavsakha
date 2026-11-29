// Character sheet: the whole cast in the chosen style C.
import { AbsoluteFill } from "remotion";
import { Person2 } from "../../characters2/Person2";
import { CAST2 } from "../../characters2/cast2";
import { PALETTES2 } from "../palettes2";
import { Paper2 } from "./Paper2";

export const CastSheet2: React.FC = () => {
  const p = PALETTES2.P1;
  const rows = [CAST2.slice(0, 7), CAST2.slice(7)];
  const titles = ["Everyday people", "Business owners"];
  return (
    <AbsoluteFill style={{ backgroundColor: p.bg, fontFamily: "DejaVu Sans, sans-serif", padding: "40px 40px" }}>
      <Paper2 />
      <div style={{ fontSize: 56, fontWeight: 800, color: p.text, textAlign: "center" }}>sujhaavsakha — cast (style C)</div>
      {rows.map((row, ri) => (
        <div key={ri} style={{ marginTop: 22 }}>
          <div style={{ fontSize: 34, fontWeight: 800, color: p.text, marginLeft: 20, opacity: 0.8 }}>{titles[ri]}</div>
          <div style={{ display: "flex", justifyContent: "space-around", alignItems: "flex-end", background: "#FFFDF6", borderRadius: 30, padding: "24px 0 16px", marginTop: 10 }}>
            {row.map((c) => (
              <div key={c.id} style={{ width: 320, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Person2 look={c.look(p)} palette={p} height={500} />
                <div style={{ fontSize: 30, fontWeight: 800, color: p.text, marginTop: 8 }}>{c.name}</div>
                <div style={{ fontSize: 20, color: "#6B5F55", textAlign: "center", height: 50 }}>{c.role}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
