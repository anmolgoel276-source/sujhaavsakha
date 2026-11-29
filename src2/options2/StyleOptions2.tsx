// Three variations of the nostalgic, round-face, thin-outline style.
import { AbsoluteFill } from "remotion";
import { Person2, Style2 } from "../../characters2/Person2";
import { CHAIWALA2, SALON_OWNER2 } from "../../characters2/cast2";
import { PALETTES2 } from "../palettes2";
import { Paper2 } from "./Paper2";

const STYLES: { id: Style2; label: string; note: string }[] = [
  { id: "storybook", label: "A · Storybook", note: "Warm brown ink, dot eyes. Like old Hindi picture books." },
  { id: "retro", label: "B · Retro Comic", note: "Soft dark ink, halftone-dot shading. Old comic print feel." },
  { id: "vintage", label: "C · 90s TV Cartoon", note: "Plum ink, oval shiny eyes, soft shadows. Doordarshan-era feel." },
];

export const StyleOptions2: React.FC = () => {
  const p = PALETTES2.P1;
  return (
    <AbsoluteFill style={{ backgroundColor: p.bg, fontFamily: "DejaVu Sans, sans-serif", padding: 60 }}>
      <Paper2 />
      <div style={{ fontSize: 58, fontWeight: 800, color: p.text, textAlign: "center" }}>Round face · thin outline · nostalgic — 3 variations</div>
      <div style={{ display: "flex", justifyContent: "space-around", marginTop: 40 }}>
        {STYLES.map((s) => (
          <div key={s.id} style={{ width: 560, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ background: "#FFFDF8", borderRadius: 40, padding: "50px 10px 30px", width: "100%", display: "flex", justifyContent: "center" }}>
              <Person2 style={s.id} palette={p} look={CHAIWALA2(p)} height={600} />
              <Person2 style={s.id} palette={p} look={SALON_OWNER2(p)} height={600} />
            </div>
            <div style={{ fontSize: 44, fontWeight: 800, color: p.text, marginTop: 30 }}>{s.label}</div>
            <div style={{ fontSize: 29, color: "#6B5F55", textAlign: "center", marginTop: 12, lineHeight: 1.35 }}>{s.note}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
