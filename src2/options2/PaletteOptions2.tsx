// Three mock reel frames, one per soft palette. Sakha is voice-only (captions only, no label).
import { AbsoluteFill } from "remotion";
import { Person2 } from "../../characters2/Person2";
import { CHAIWALA2, SALON_OWNER2 } from "../../characters2/cast2";
import { PALETTES2, Palette2 } from "../palettes2";
import { Paper2 } from "./Paper2";

const ReelMock: React.FC<{ p: Palette2 }> = ({ p }) => (
  <div style={{ width: 1080, height: 1920, background: p.bg, position: "relative", overflow: "hidden", borderRadius: 60 }}>
    <div style={{ position: "absolute", bottom: -220, left: -120, width: 1320, height: 780, borderRadius: "50%", background: p.bgSoft }} />
    <div style={{ position: "absolute", top: 120, right: 120, width: 170, height: 170, borderRadius: "50%", background: p.highlight, opacity: 0.6 }} />
    <div style={{ position: "absolute", top: 280, left: 70, right: 70, textAlign: "center", color: p.text, fontSize: 92, fontWeight: 800, lineHeight: 1.18 }}>
      Ye chai wala roz <span style={{ background: p.highlight, padding: "0 18px", borderRadius: 18 }}>₹800</span> gawa raha hai!
    </div>
    <div style={{ position: "absolute", top: 600, left: 380, background: p.accent, color: p.text, fontSize: 54, fontWeight: 800, padding: "22px 34px", borderRadius: 999 }}>Kyun? 🤔</div>
    <div style={{ position: "absolute", bottom: 330, left: 40 }}><Person2 style="vintage" palette={p} look={CHAIWALA2(p)} height={950} /></div>
    <div style={{ position: "absolute", bottom: 330, right: 40 }}><Person2 style="vintage" palette={p} look={SALON_OWNER2(p)} height={950} /></div>
    <Paper2 />
  </div>
);

export const PaletteOptions2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#FAFAF7", fontFamily: "DejaVu Sans, sans-serif", padding: 50 }}>
    <div style={{ fontSize: 64, fontWeight: 800, color: "#3A322A", textAlign: "center" }}>4 bright-but-soft colour options · style C</div>
    <div style={{ display: "flex", justifyContent: "space-around", marginTop: 30 }}>
      {(Object.keys(PALETTES2) as (keyof typeof PALETTES2)[]).map((k, i) => {
        const p = PALETTES2[k];
        return (
          <div key={k} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 1080 * 0.5, height: 1920 * 0.5, boxShadow: "0 6px 24px rgba(0,0,0,0.12)", borderRadius: 35 }}>
              <div style={{ transform: "scale(0.5)", transformOrigin: "top left" }}><ReelMock p={p} /></div>
            </div>
            <div style={{ fontSize: 40, fontWeight: 800, marginTop: 24, color: "#3A322A" }}>{i + 1} · {p.name}</div>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              {[p.bg, p.bgSoft, p.primary, p.accent, p.highlight, p.text].map((c) => (
                <div key={c} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: 64, height: 64, borderRadius: 20, background: c, border: "2px solid #DDD" }} />
                  <div style={{ fontSize: 15, color: "#666", marginTop: 6 }}>{c}</div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  </AbsoluteFill>
);
