// Generic on-screen person for sujhaavsakha (business owners, customers).
// Sakha is VOICE ONLY and is never drawn.
// Three candidate drawing styles: "flat" (A), "bold" (B), "doodle" (C).
import React from "react";
import type { Palette2 } from "../src2/palettes2";

export type Style2 = "flat" | "bold" | "doodle";

export type Look2 = {
  gender: "male" | "female";
  skin: string; hair: string;
  shirt: string;            // kurta / shirt colour
  over?: string;            // vest / jacket / apron colour (optional)
  overType?: "vest" | "apron";
  pants: string;
  beard?: boolean; mustache?: boolean; glasses?: boolean;
  scarf?: string;           // gamcha / dupatta colour
  prop?: "kettle" | "scissors" | "none";
};

export const CHAIWALA2 = (p: Palette2): Look2 => ({
  gender: "male", skin: "#B97A4C", hair: "#1E1A1A", shirt: "#F3E9D2", over: p.accent, overType: "vest",
  pants: "#5B4636", mustache: true, scarf: "#C8382E", prop: "kettle",
});
export const SALON_OWNER2 = (p: Palette2): Look2 => ({
  gender: "female", skin: "#C99068", hair: "#2A1C17", shirt: p.primary, over: "#2B2B2B", overType: "apron",
  pants: "#3A3A48", prop: "scissors",
});

export const Person2: React.FC<{ style: Style2; palette: Palette2; look: Look2; height?: number }> = ({ style, palette, look, height = 800 }) => {
  const R = style === "bold" ? 100 : style === "doodle" ? 76 : 86;
  const cx = 200, cy = 190;
  const T = cy + R + 22;
  const outline = style === "flat" ? 0 : style === "bold" ? 8 : 4;
  const ink = palette.dark;
  const off = style === "doodle" ? 9 : 0;
  const skinDark = "rgba(0,0,0,0.18)";

  const Shape: React.FC<{ d: string; fill: string }> = ({ d, fill }) =>
    style === "doodle" ? (
      <>
        <path d={d} fill={fill} transform={`translate(${off},${off})`} />
        <path d={d} fill="none" stroke={ink} strokeWidth={outline} strokeLinejoin="round" />
      </>
    ) : (
      <path d={d} fill={fill} stroke={outline ? ink : "none"} strokeWidth={outline} strokeLinejoin="round" />
    );
  const Limb: React.FC<{ pts: string; color: string; w: number }> = ({ pts, color, w }) => (
    <>
      {outline > 0 && <polyline points={pts} fill="none" stroke={ink} strokeWidth={w + outline * 2} strokeLinecap="round" strokeLinejoin="round" />}
      <polyline points={pts} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
  const circle = (x: number, y: number, r: number) => `M ${x - r} ${y} a ${r} ${r} 0 1 0 ${r * 2} 0 a ${r} ${r} 0 1 0 ${-r * 2} 0 Z`;
  const rrect = (x: number, y: number, w: number, h: number, r: number) =>
    `M ${x + r} ${y} h ${w - 2 * r} q ${r} 0 ${r} ${r} v ${h - 2 * r} q 0 ${r} ${-r} ${r} h ${-(w - 2 * r)} q ${-r} 0 ${-r} ${-r} v ${-(h - 2 * r)} q 0 ${-r} ${r} ${-r} Z`;

  const eyeY = cy - R * 0.02, eyeDX = R * 0.36;
  const eyeR = style === "bold" ? R * 0.17 : R * 0.075;
  const female = look.gender === "female";

  return (
    <svg viewBox="0 0 400 800" height={height} style={{ overflow: "visible" }}>
      {/* Female long hair behind head */}
      {female && <Shape d={`M ${cx - R * 1.05} ${cy} Q ${cx - R * 1.25} ${cy + R * 1.4} ${cx - R * 0.6} ${cy + R * 1.5} L ${cx + R * 0.6} ${cy + R * 1.5} Q ${cx + R * 1.25} ${cy + R * 1.4} ${cx + R * 1.05} ${cy} Z`} fill={look.hair} />}

      {/* Legs + shoes */}
      <Limb pts={`165,${T + 220} 160,745`} color={look.pants} w={54} />
      <Limb pts={`235,${T + 220} 240,745`} color={look.pants} w={54} />
      <Shape d={rrect(118, 735, 70, 34, 16)} fill="#2E241E" />
      <Shape d={rrect(212, 735, 70, 34, 16)} fill="#2E241E" />

      {/* Left arm (down) */}
      <Limb pts={`125,${T + 40} 108,${T + 150} 130,${T + 225}`} color={look.skin} w={36} />
      <Limb pts={`125,${T + 40} 112,${T + 110}`} color={look.shirt} w={46} />

      {/* Torso */}
      <Shape d={rrect(112, T, 176, 260, 52)} fill={look.shirt} />
      {look.over && look.overType === "vest" && (
        <>
          <Shape d={`M 112 ${T + 60} Q 112 ${T} 165 ${T} L 185 ${T} L 185 ${T + 260} L 140 ${T + 260} Q 112 ${T + 260} 112 ${T + 220} Z`} fill={look.over} />
          <Shape d={`M 288 ${T + 60} Q 288 ${T} 235 ${T} L 215 ${T} L 215 ${T + 260} L 260 ${T + 260} Q 288 ${T + 260} 288 ${T + 220} Z`} fill={look.over} />
        </>
      )}
      {look.over && look.overType === "apron" && (
        <>
          <Shape d={`M 145 ${T + 60} L 255 ${T + 60} L 268 ${T + 275} L 132 ${T + 275} Z`} fill={look.over} />
          <Shape d={rrect(170, T + 150, 60, 44, 8)} fill={palette.highlight} />
        </>
      )}
      <Shape d={`M 178 ${T} L 200 ${T + 34} L 222 ${T} Z`} fill={look.skin} />
      {look.scarf && <Shape d={`M 120 ${T + 20} Q 200 ${T + 70} 280 ${T + 20} L 285 ${T + 45} Q 200 ${T + 100} 115 ${T + 45} Z`} fill={look.scarf} />}

      {/* Right arm (raised, holding prop) */}
      <Limb pts={`275,${T + 40} 340,${T + 110} 330,${T + 10}`} color={look.skin} w={36} />
      <Limb pts={`275,${T + 40} 322,${T + 90}`} color={look.shirt} w={46} />
      {look.prop === "kettle" && (
        <>
          <Shape d={`M 300 ${T - 70} L 370 ${T - 70} L 380 ${T + 10} Q 335 ${T + 30} 290 ${T + 10} Z`} fill="#B8BCC2" />
          <Shape d={`M 290 ${T - 40} L 255 ${T - 70} L 262 ${T - 78} L 298 ${T - 55} Z`} fill="#B8BCC2" />
          <Shape d={rrect(318, T - 92, 34, 24, 8)} fill="#8E9399" />
          {[0, 1, 2].map((i) => <path key={i} d={`M ${305 + i * 22} ${T - 110} q 10 -18 0 -36`} stroke={palette.text} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />)}
        </>
      )}
      {look.prop === "scissors" && (
        <>
          <Limb pts={`322,${T - 10} 352,${T - 80}`} color="#C9CED4" w={10} />
          <Limb pts={`340,${T - 10} 322,${T - 80}`} color="#C9CED4" w={10} />
          <Shape d={circle(318, T + 2, 13)} fill={palette.accent} />
          <Shape d={circle(346, T + 2, 13)} fill={palette.accent} />
        </>
      )}
      <Shape d={circle(332, T + 6, 21)} fill={look.skin} />

      {/* Neck, ears, head */}
      <Shape d={rrect(cx - R * 0.26, cy + R * 0.7, R * 0.52, 50, 10)} fill={look.skin} />
      <path d={rrect(cx - R * 0.26, cy + R * 0.7, R * 0.52, 22, 10)} fill={skinDark} />
      <Shape d={circle(cx - R, cy + 8, R * 0.19)} fill={look.skin} />
      <Shape d={circle(cx + R, cy + 8, R * 0.19)} fill={look.skin} />
      {female && <circle cx={cx - R} cy={cy + R * 0.32} r={R * 0.07} fill={palette.highlight} stroke={outline ? ink : "none"} strokeWidth={2} />}
      {female && <circle cx={cx + R} cy={cy + R * 0.32} r={R * 0.07} fill={palette.highlight} stroke={outline ? ink : "none"} strokeWidth={2} />}
      <Shape d={circle(cx, cy, R)} fill={look.skin} />

      {look.beard && <Shape d={`M ${cx - R * 0.9} ${cy + R * 0.15} Q ${cx - R * 0.85} ${cy + R * 1.08} ${cx} ${cy + R * 1.08} Q ${cx + R * 0.85} ${cy + R * 1.08} ${cx + R * 0.9} ${cy + R * 0.15} Q ${cx + R * 0.55} ${cy + R * 0.5} ${cx} ${cy + R * 0.5} Q ${cx - R * 0.55} ${cy + R * 0.5} ${cx - R * 0.9} ${cy + R * 0.15} Z`} fill={look.hair} />}
      {/* Smile */}
      <path d={`M ${cx - R * 0.3} ${cy + R * 0.5} Q ${cx} ${cy + R * 0.88} ${cx + R * 0.3} ${cy + R * 0.5} Z`} fill="#FFFFFF" stroke={ink} strokeWidth={Math.max(outline, 3)} strokeLinejoin="round" />
      {look.mustache && <Shape d={`M ${cx - R * 0.42} ${cy + R * 0.48} Q ${cx - R * 0.2} ${cy + R * 0.22} ${cx} ${cy + R * 0.36} Q ${cx + R * 0.2} ${cy + R * 0.22} ${cx + R * 0.42} ${cy + R * 0.48} Q ${cx} ${cy + R * 0.42} ${cx - R * 0.42} ${cy + R * 0.48} Z`} fill={look.hair} />}

      {/* Hair */}
      {female ? (
        <>
          <Shape d={`M ${cx - R * 1.05} ${cy + R * 0.1} Q ${cx - R * 1.1} ${cy - R * 1.25} ${cx} ${cy - R * 1.12} Q ${cx + R * 1.1} ${cy - R * 1.25} ${cx + R * 1.05} ${cy + R * 0.1} Q ${cx + R * 0.8} ${cy - R * 0.6} ${cx + R * 0.05} ${cy - R * 0.72} Q ${cx - R * 0.8} ${cy - R * 0.6} ${cx - R * 1.05} ${cy + R * 0.1} Z`} fill={look.hair} />
          <Shape d={circle(cx, cy - R * 1.2, R * 0.32)} fill={look.hair} />
          <circle cx={cx} cy={cy - R * 0.38} r={R * 0.06} fill="#C8382E" />
        </>
      ) : (
        <Shape d={`M ${cx - R * 1.02} ${cy - R * 0.05} Q ${cx - R * 1.1} ${cy - R * 1.25} ${cx - R * 0.1} ${cy - R * 1.2} Q ${cx + R * 1.15} ${cy - R * 1.3} ${cx + R * 1.02} ${cy - R * 0.05} Q ${cx + R * 0.85} ${cy - R * 0.62} ${cx + R * 0.3} ${cy - R * 0.62} Q ${cx - R * 0.2} ${cy - R * 0.55} ${cx - R * 0.45} ${cy - R * 0.78} Q ${cx - R * 0.75} ${cy - R * 0.5} ${cx - R * 1.02} ${cy - R * 0.05} Z`} fill={look.hair} />
      )}

      {/* Eyebrows */}
      <path d={`M ${cx - eyeDX - R * 0.18} ${eyeY - R * 0.3} q ${R * 0.18} ${-R * 0.1} ${R * 0.36} 0 M ${cx + eyeDX - R * 0.18} ${eyeY - R * 0.3} q ${R * 0.18} ${-R * 0.1} ${R * 0.36} 0`} stroke={look.hair} strokeWidth={R * (female ? 0.06 : 0.09)} strokeLinecap="round" fill="none" />

      {/* Eyes */}
      {[-1, 1].map((s) => (
        <g key={s}>
          {style === "bold" && <circle cx={cx + s * eyeDX} cy={eyeY} r={eyeR} fill="#FFFFFF" stroke={ink} strokeWidth={4} />}
          <circle cx={cx + s * eyeDX + (style === "bold" ? 3 : 0)} cy={eyeY + (style === "bold" ? 2 : 0)} r={style === "bold" ? eyeR * 0.55 : eyeR} fill={ink} />
          {style === "bold" && <circle cx={cx + s * eyeDX + 7} cy={eyeY - 4} r={eyeR * 0.18} fill="#FFFFFF" />}
          {female && style !== "bold" && <path d={`M ${cx + s * eyeDX + s * eyeR} ${eyeY - eyeR} l ${s * R * 0.08} ${-R * 0.06}`} stroke={ink} strokeWidth={3} strokeLinecap="round" />}
        </g>
      ))}

      {look.glasses && [-1, 1].map((s) => <circle key={s} cx={cx + s * eyeDX} cy={eyeY} r={R * 0.26} fill="none" stroke={ink} strokeWidth={Math.max(outline, 5)} />)}
    </svg>
  );
};
