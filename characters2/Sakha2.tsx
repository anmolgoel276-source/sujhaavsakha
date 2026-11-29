// Sakha — the male guide who explains every sujhaavsakha episode.
// Three candidate drawing styles: "flat" (A), "bold" (B), "doodle" (C).
import React from "react";
import type { Palette2 } from "../src2/palettes2";

export type SakhaStyle2 = "flat" | "bold" | "doodle";

const SKIN = "#C68A5B";
const SKIN_DARK = "#A86F45";
const HAIR = "#1E1A1A";
const PANTS = "#3A3A48";

export const Sakha2: React.FC<{ style: SakhaStyle2; palette: Palette2; height?: number }> = ({ style, palette, height = 800 }) => {
  const R = style === "bold" ? 100 : style === "doodle" ? 76 : 86; // head radius
  const cx = 200, cy = 190;
  const T = cy + R + 22; // torso top
  const outline = style === "flat" ? 0 : style === "bold" ? 8 : 4;
  const ink = palette.dark;
  const off = style === "doodle" ? 9 : 0; // offset fill for the doodle look

  // Filled shape helper: doodle draws fill shifted + outline on top; others draw fill with stroke.
  const Shape: React.FC<{ d: string; fill: string }> = ({ d, fill }) =>
    style === "doodle" ? (
      <>
        <path d={d} fill={fill} transform={`translate(${off},${off})`} />
        <path d={d} fill="none" stroke={ink} strokeWidth={outline} strokeLinejoin="round" />
      </>
    ) : (
      <path d={d} fill={fill} stroke={outline ? ink : "none"} strokeWidth={outline} strokeLinejoin="round" />
    );

  // Limb helper: thick round line, outlined by drawing a wider ink line beneath.
  const Limb: React.FC<{ pts: string; color: string; w: number }> = ({ pts, color, w }) => (
    <>
      {outline > 0 && <polyline points={pts} fill="none" stroke={ink} strokeWidth={w + outline * 2} strokeLinecap="round" strokeLinejoin="round" />}
      <polyline points={pts} fill="none" stroke={style === "doodle" ? palette.bgSoft : color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      {style === "doodle" && <polyline points={pts} fill="none" stroke={color} strokeWidth={w - 14} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${off / 2},${off / 2})`} />}
    </>
  );

  const circle = (x: number, y: number, r: number) =>
    `M ${x - r} ${y} a ${r} ${r} 0 1 0 ${r * 2} 0 a ${r} ${r} 0 1 0 ${-r * 2} 0 Z`;
  const rrect = (x: number, y: number, w: number, h: number, r: number) =>
    `M ${x + r} ${y} h ${w - 2 * r} q ${r} 0 ${r} ${r} v ${h - 2 * r} q 0 ${r} ${-r} ${r} h ${-(w - 2 * r)} q ${-r} 0 ${-r} ${-r} v ${-(h - 2 * r)} q 0 ${-r} ${r} ${-r} Z`;

  const eyeY = cy - R * 0.02, eyeDX = R * 0.36;
  const eyeR = style === "bold" ? R * 0.17 : R * 0.075;

  return (
    <svg viewBox="0 0 400 800" height={height} style={{ overflow: "visible" }}>
      {/* Legs + shoes */}
      <Limb pts={`165,${T + 220} 160,745`} color={PANTS} w={54} />
      <Limb pts={`235,${T + 220} 240,745`} color={PANTS} w={54} />
      <Shape d={rrect(118, 735, 70, 34, 16)} fill={ink === "#1A1A1A" ? "#3B2A20" : "#2A2A2A"} />
      <Shape d={rrect(212, 735, 70, 34, 16)} fill={ink === "#1A1A1A" ? "#3B2A20" : "#2A2A2A"} />

      {/* Left arm (down, holding notebook) */}
      <Limb pts={`125,${T + 40} 108,${T + 150} 130,${T + 225}`} color={SKIN} w={36} />
      <Limb pts={`125,${T + 40} 112,${T + 110}`} color={palette.primary} w={46} />

      {/* Torso: kurta-shirt + Nehru jacket */}
      <Shape d={rrect(112, T, 176, 260, 52)} fill={palette.primary} />
      <Shape d={`M 112 ${T + 60} Q 112 ${T} 165 ${T} L 185 ${T} L 185 ${T + 260} L 140 ${T + 260} Q 112 ${T + 260} 112 ${T + 220} Z`} fill={palette.accent} />
      <Shape d={`M 288 ${T + 60} Q 288 ${T} 235 ${T} L 215 ${T} L 215 ${T + 260} L 260 ${T + 260} Q 288 ${T + 260} 288 ${T + 220} Z`} fill={palette.accent} />
      <Shape d={`M 178 ${T} L 200 ${T + 34} L 222 ${T} Z`} fill={palette.bgSoft} />
      {[T + 70, T + 120, T + 170].map((y) => <circle key={y} cx={200} cy={y} r={6} fill={palette.highlight} stroke={outline ? ink : "none"} strokeWidth={outline / 2} />)}
      {/* pocket pen */}
      <Shape d={rrect(240, T + 52, 8, 34, 3)} fill={palette.highlight} />

      {/* Notebook in left hand */}
      <Shape d={rrect(92, T + 190, 78, 96, 8)} fill={palette.highlight} />
      <path d={`M 104 ${T + 214} h 52 M 104 ${T + 234} h 52 M 104 ${T + 254} h 34`} stroke={ink} strokeWidth={4} strokeLinecap="round" opacity={0.6} />

      {/* Right arm (raised, pointing) */}
      <Limb pts={`275,${T + 40} 340,${T + 100} 362,${T - 10}`} color={SKIN} w={36} />
      <Limb pts={`275,${T + 40} 322,${T + 82}`} color={palette.primary} w={46} />
      <Shape d={circle(364, T - 18, 22)} fill={SKIN} />
      <Limb pts={`366,${T - 34} 372,${T - 66}`} color={SKIN} w={14} />

      {/* Neck, ears, head */}
      <Shape d={rrect(cx - R * 0.26, cy + R * 0.7, R * 0.52, 50, 10)} fill={SKIN_DARK} />
      <Shape d={circle(cx - R, cy + 8, R * 0.19)} fill={SKIN} />
      <Shape d={circle(cx + R, cy + 8, R * 0.19)} fill={SKIN} />
      <Shape d={circle(cx, cy, R)} fill={SKIN} />

      {/* Beard (short, neat) */}
      <Shape d={`M ${cx - R * 0.9} ${cy + R * 0.15} Q ${cx - R * 0.85} ${cy + R * 1.08} ${cx} ${cy + R * 1.08} Q ${cx + R * 0.85} ${cy + R * 1.08} ${cx + R * 0.9} ${cy + R * 0.15} Q ${cx + R * 0.55} ${cy + R * 0.5} ${cx} ${cy + R * 0.5} Q ${cx - R * 0.55} ${cy + R * 0.5} ${cx - R * 0.9} ${cy + R * 0.15} Z`} fill={HAIR} />
      {/* Smile */}
      <path d={`M ${cx - R * 0.3} ${cy + R * 0.52} Q ${cx} ${cy + R * 0.9} ${cx + R * 0.3} ${cy + R * 0.52} Z`} fill="#FFFFFF" stroke={ink} strokeWidth={Math.max(outline, 3)} strokeLinejoin="round" />

      {/* Hair */}
      <Shape d={`M ${cx - R * 1.02} ${cy - R * 0.05} Q ${cx - R * 1.1} ${cy - R * 1.25} ${cx - R * 0.1} ${cy - R * 1.2} Q ${cx + R * 1.15} ${cy - R * 1.3} ${cx + R * 1.02} ${cy - R * 0.05} Q ${cx + R * 0.85} ${cy - R * 0.62} ${cx + R * 0.3} ${cy - R * 0.62} Q ${cx - R * 0.2} ${cy - R * 0.55} ${cx - R * 0.45} ${cy - R * 0.78} Q ${cx - R * 0.75} ${cy - R * 0.5} ${cx - R * 1.02} ${cy - R * 0.05} Z`} fill={HAIR} />

      {/* Eyebrows */}
      <path d={`M ${cx - eyeDX - R * 0.18} ${eyeY - R * 0.3} q ${R * 0.18} ${-R * 0.1} ${R * 0.36} 0 M ${cx + eyeDX - R * 0.18} ${eyeY - R * 0.3} q ${R * 0.18} ${-R * 0.1} ${R * 0.36} 0`} stroke={HAIR} strokeWidth={R * 0.09} strokeLinecap="round" fill="none" />

      {/* Eyes */}
      {[-1, 1].map((s) => (
        <g key={s}>
          {style === "bold" && <circle cx={cx + s * eyeDX} cy={eyeY} r={eyeR} fill="#FFFFFF" stroke={ink} strokeWidth={4} />}
          <circle cx={cx + s * eyeDX + (style === "bold" ? 3 : 0)} cy={eyeY + (style === "bold" ? 2 : 0)} r={style === "bold" ? eyeR * 0.55 : eyeR} fill={ink} />
          {style === "bold" && <circle cx={cx + s * eyeDX + 7} cy={eyeY - 4} r={eyeR * 0.18} fill="#FFFFFF" />}
        </g>
      ))}

      {/* Signature round glasses */}
      {[-1, 1].map((s) => (
        <circle key={s} cx={cx + s * eyeDX} cy={eyeY} r={R * 0.26} fill="none" stroke={ink} strokeWidth={Math.max(outline, 5)} />
      ))}
      <path d={`M ${cx - eyeDX + R * 0.26} ${eyeY} Q ${cx} ${eyeY - R * 0.1} ${cx + eyeDX - R * 0.26} ${eyeY}`} stroke={ink} strokeWidth={Math.max(outline, 5)} fill="none" />
    </svg>
  );
};
