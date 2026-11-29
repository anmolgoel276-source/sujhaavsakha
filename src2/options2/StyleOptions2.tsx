// Side-by-side comparison of the three Sakha drawing styles (one palette).
import { AbsoluteFill } from "remotion";
import { Sakha2, SakhaStyle2 } from "../../characters2/Sakha2";
import { PALETTES2 } from "../palettes2";

const STYLES: { id: SakhaStyle2; label: string; note: string }[] = [
  { id: "flat", label: "A · Flat Simple", note: "No outlines, clean shapes. Modern, fastest to animate." },
  { id: "bold", label: "B · Bold Cartoon", note: "Thick outlines, big eyes. Most expressive & playful." },
  { id: "doodle", label: "C · Doodle Sketch", note: "Thin ink lines, offset colour. Hand-drawn, notebook feel." },
];

export const StyleOptions2: React.FC = () => {
  const p = PALETTES2.P1;
  return (
    <AbsoluteFill style={{ backgroundColor: p.bgSoft, fontFamily: "DejaVu Sans, sans-serif", padding: 60 }}>
      <div style={{ fontSize: 64, fontWeight: 800, color: p.dark, textAlign: "center" }}>Sakha — 3 style options</div>
      <div style={{ display: "flex", justifyContent: "space-around", marginTop: 40 }}>
        {STYLES.map((s) => (
          <div key={s.id} style={{ width: 520, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ background: "#FFFFFF", borderRadius: 40, padding: "40px 20px", width: "100%", display: "flex", justifyContent: "center" }}>
              <Sakha2 style={s.id} palette={p} height={820} />
            </div>
            <div style={{ fontSize: 46, fontWeight: 800, color: p.dark, marginTop: 30 }}>{s.label}</div>
            <div style={{ fontSize: 30, color: "#444", textAlign: "center", marginTop: 12, lineHeight: 1.35 }}>{s.note}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
