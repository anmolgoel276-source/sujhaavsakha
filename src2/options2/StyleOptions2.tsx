// Side-by-side comparison of the three drawing styles, using two example business owners.
// (Sakha is voice-only, so he is not drawn.)
import { AbsoluteFill } from "remotion";
import { Person2, Style2, CHAIWALA2, SALON_OWNER2 } from "../../characters2/Person2";
import { PALETTES2 } from "../palettes2";

const STYLES: { id: Style2; label: string; note: string }[] = [
  { id: "flat", label: "A · Flat Simple", note: "No outlines, clean shapes. Modern, fastest to animate." },
  { id: "bold", label: "B · Bold Cartoon", note: "Thick outlines, big eyes. Most expressive & playful." },
  { id: "doodle", label: "C · Doodle Sketch", note: "Thin ink lines, offset colour. Hand-drawn, notebook feel." },
];

export const StyleOptions2: React.FC = () => {
  const p = PALETTES2.P1;
  return (
    <AbsoluteFill style={{ backgroundColor: p.bgSoft, fontFamily: "DejaVu Sans, sans-serif", padding: 60 }}>
      <div style={{ fontSize: 60, fontWeight: 800, color: p.dark, textAlign: "center" }}>3 style options — Chai wala & Salon owner</div>
      <div style={{ display: "flex", justifyContent: "space-around", marginTop: 40 }}>
        {STYLES.map((s) => (
          <div key={s.id} style={{ width: 560, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ background: "#FFFFFF", borderRadius: 40, padding: "50px 10px 30px", width: "100%", display: "flex", justifyContent: "center", gap: 0 }}>
              <Person2 style={s.id} palette={p} look={CHAIWALA2(p)} height={600} />
              <Person2 style={s.id} palette={p} look={SALON_OWNER2(p)} height={600} />
            </div>
            <div style={{ fontSize: 46, fontWeight: 800, color: p.dark, marginTop: 30 }}>{s.label}</div>
            <div style={{ fontSize: 30, color: "#444", textAlign: "center", marginTop: 12, lineHeight: 1.35 }}>{s.note}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
