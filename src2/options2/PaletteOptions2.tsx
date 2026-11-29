// Three mock reel frames, one per candidate palette.
import { AbsoluteFill } from "remotion";
import { Person2, CHAIWALA2 } from "../../characters2/Person2";
import { PALETTES2, Palette2 } from "../palettes2";

const ReelMock: React.FC<{ p: Palette2 }> = ({ p }) => (
  <div style={{ width: 1080, height: 1920, background: p.bg, position: "relative", overflow: "hidden", borderRadius: 60 }}>
    {/* soft floor shape */}
    <div style={{ position: "absolute", bottom: -200, left: -100, width: 1280, height: 760, borderRadius: "50%", background: p.primary, opacity: 0.55 }} />
    <div style={{ position: "absolute", top: 260, left: 70, right: 70, textAlign: "center", color: p.text, fontSize: 92, fontWeight: 800, lineHeight: 1.15 }}>
      Ye chai wala roz <span style={{ color: p.bg, background: p.highlight, padding: "0 18px", borderRadius: 18 }}>₹800</span> gawa raha hai!
    </div>
    <div style={{ position: "absolute", top: 620, right: 90, background: p.accent, color: "#FFFFFF", fontSize: 54, fontWeight: 800, padding: "22px 34px", borderRadius: 999 }}>Kyun? 🤔</div>
    {/* Sakha speaks only as a voice: shown as a small label on captions */}
    <div style={{ position: "absolute", top: 150, left: 70, color: p.highlight, fontSize: 40, fontWeight: 700 }}>🎙️ Sakha</div>
    <div style={{ position: "absolute", bottom: 330, left: 120 }}><Person2 style="flat" palette={p} look={CHAIWALA2(p)} height={1000} /></div>
  </div>
);

export const PaletteOptions2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#F2F2F2", fontFamily: "DejaVu Sans, sans-serif", padding: 50 }}>
    <div style={{ fontSize: 64, fontWeight: 800, color: "#1A1A1A", textAlign: "center" }}>3 colour options (sample reel frame)</div>
    <div style={{ display: "flex", justifyContent: "space-around", marginTop: 30 }}>
      {(Object.keys(PALETTES2) as (keyof typeof PALETTES2)[]).map((k, i) => {
        const p = PALETTES2[k];
        return (
          <div key={k} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 1080 * 0.58, height: 1920 * 0.58 }}>
              <div style={{ transform: "scale(0.58)", transformOrigin: "top left" }}><ReelMock p={p} /></div>
            </div>
            <div style={{ fontSize: 46, fontWeight: 800, marginTop: 26 }}>{i + 1} · {p.name}</div>
            <div style={{ display: "flex", gap: 14, marginTop: 16 }}>
              {[p.bg, p.primary, p.accent, p.highlight, p.bgSoft].map((c) => (
                <div key={c} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: 84, height: 84, borderRadius: 20, background: c, border: "2px solid #CCC" }} />
                  <div style={{ fontSize: 20, color: "#555", marginTop: 6 }}>{c}</div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  </AbsoluteFill>
);
