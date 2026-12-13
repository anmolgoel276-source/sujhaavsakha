// Episode 6 — classic barber-shop view: customer seated in the chair with his BACK to us (cutting cape on),
// his face seen as a REFLECTION in the arched mirror behind (mirrors are baked into ep006-saloon).
import React from "react";
import { Person2, Look2, Mood2 } from "../../characters2/Person2";
import { P6, INK, RED } from "./props";

/** Mirror glass in ep006-saloon: mirror 1 frame x 400–700, mirror 2 x 750–1050; glass arch top 342, bottom 990. */
export const MIRROR_X6 = { 1: 400, 2: 750 } as const;
const glassPath = (mx: number) => `M ${mx + 18} 990 V 474 a 132 132 0 0 1 264 0 V 990 Z`;

/** The customer's face in the mirror (smaller, faces us, cape over the body). */
export const Reflection6: React.FC<{ mirror: 1 | 2; l: Look2; mood?: Mood2; blink?: number; cape?: string; extra?: React.ReactNode }> = ({ mirror, l, mood = "neutral", blink = 0, cape = "#E8F7F5", extra }) => {
  const mx = MIRROR_X6[mirror];
  const h = 560;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, clipPath: `path("${glassPath(mx)}")` }}>
      <div style={{ position: "absolute", left: mx + 150 - h * 0.25, top: 560 }}>
        <Person2 look={{ ...l, prop: "none" }} palette={P6} height={h} mood={mood} blink={blink} />
      </div>
      {/* cutting cape over the reflection */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={`M ${mx + 104} 770 Q ${mx + 150} 790 ${mx + 196} 770 L ${mx + 300} 1000 L ${mx} 1000 Z`} fill={cape} stroke={INK} strokeWidth={3} />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={mx + 120 + i * 15} y1={786} x2={mx + 40 + i * 55} y2={1000} stroke="#7FD1C7" strokeWidth={4} opacity={0.7} />)}
      </svg>
      {extra}
      {/* glass tint + shine */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, background: "rgba(190,225,245,0.22)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M ${mx + 50} 560 L ${mx + 120} 470 M ${mx + 50} 640 L ${mx + 180} 480`} stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.6} /></svg>
    </div>
  );
};

/** Barber chair seen from behind, centred under the mirror, with the customer's back of head + cape (or empty). */
export const ChairBack6: React.FC<{ mirror: 1 | 2; l?: Look2; chair?: string; cape?: string }> = ({ mirror, l, chair = RED, cape = "#E8F7F5" }) => {
  const cx = MIRROR_X6[mirror] + 150;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      {/* base + pole */}
      <ellipse cx={cx} cy={1500} rx={120} ry={20} fill="#8D99AE" stroke={INK} strokeWidth={4} />
      <rect x={cx - 22} y={1330} width={44} height={170} fill="#C0C7D0" stroke={INK} strokeWidth={4} />
      {/* seat + armrests */}
      <rect x={cx - 175} y={1250} width={350} height={90} rx={24} fill={chair} stroke={INK} strokeWidth={4} />
      <rect x={cx - 190} y={1200} width={50} height={60} rx={14} fill="#C0C7D0" stroke={INK} strokeWidth={4} />
      <rect x={cx + 140} y={1200} width={50} height={60} rx={14} fill="#C0C7D0" stroke={INK} strokeWidth={4} />
      {/* backrest */}
      <rect x={cx - 150} y={1010} width={300} height={260} rx={40} fill={chair} stroke={INK} strokeWidth={4} />
      <rect x={cx - 120} y={1040} width={240} height={200} rx={30} fill="#000" opacity={0.12} />
      {/* headrest (empty chair) */}
      {!l && <><rect x={cx - 10} y={950} width={20} height={64} fill="#C0C7D0" stroke={INK} strokeWidth={3} /><rect x={cx - 70} y={910} width={140} height={50} rx={22} fill={chair} stroke={INK} strokeWidth={4} /></>}
      {l && <>
        {/* cape draped over the shoulders and the chair back */}
        <path d={`M ${cx - 46} 985 Q ${cx} 1000 ${cx + 46} 985 Q ${cx + 150} 1010 ${cx + 190} 1080 L ${cx + 170} 1250 Q ${cx} 1275 ${cx - 170} 1250 L ${cx - 190} 1080 Q ${cx - 150} 1010 ${cx - 46} 985 Z`} fill={cape} stroke={INK} strokeWidth={4} />
        {[-2, -1, 0, 1, 2].map((i) => <line key={i} x1={cx + i * 22} y1={1000} x2={cx + i * 70} y2={1255} stroke="#7FD1C7" strokeWidth={6} opacity={0.7} />)}
        {/* neck + back of head */}
        <rect x={cx - 30} y={950} width={60} height={46} fill={l.skin} stroke={INK} strokeWidth={3} />
        <ellipse cx={cx - 82} cy={900} rx={16} ry={24} fill={l.skin} stroke={INK} strokeWidth={3} />
        <ellipse cx={cx + 82} cy={900} rx={16} ry={24} fill={l.skin} stroke={INK} strokeWidth={3} />
        <ellipse cx={cx} cy={885} rx={84} ry={92} fill={l.skin} stroke={INK} strokeWidth={3.5} />
        <path d={`M ${cx - 84} 900 Q ${cx - 92} 790 ${cx} 790 Q ${cx + 92} 790 ${cx + 84} 900 Q ${cx + 70} 950 ${cx} 955 Q ${cx - 70} 950 ${cx - 84} 900 Z`} fill={l.hair} stroke={INK} strokeWidth={3.5} />
        {l.hairStyle === "spiky" && [-50, -20, 10, 40].map((d, i) => <path key={i} d={`M ${cx + d - 16} 800 L ${cx + d} 762 L ${cx + d + 16} 800 Z`} fill={l.hair} stroke={INK} strokeWidth={3} />)}
        {l.hair !== "#2A2220" ? null : <path d={`M ${cx - 40} 830 Q ${cx} 812 ${cx + 40} 830`} stroke="#FFFFFF" strokeWidth={5} opacity={0.18} fill="none" />}
      </>}
    </svg>
  );
};
