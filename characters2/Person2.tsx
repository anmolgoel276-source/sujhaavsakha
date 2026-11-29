// Generic on-screen person for sujhaavsakha (business owners, customers).
// Sakha is VOICE ONLY and is never drawn.
// Look: perfectly round face, thin outlines, nostalgic feel.
// Three candidate variations: "storybook" (A), "retro" (B), "vintage" (C).
import React from "react";
import type { Palette2 } from "../src2/palettes2";

export type Style2 = "storybook" | "retro" | "vintage";

export type Look2 = {
  gender: "male" | "female";
  skin: string; hair: string;
  shirt: string;
  over?: string; overType?: "vest" | "apron";
  pants: string;
  beard?: boolean; mustache?: boolean; glasses?: boolean;
  scarf?: string;
  prop?: "kettle" | "scissors" | "none";
};

export const CHAIWALA2 = (p: Palette2): Look2 => ({
  gender: "male", skin: "#D9A47C", hair: "#3B2F2A", shirt: "#FBF5E9", over: p.accent, overType: "vest",
  pants: "#8A7462", mustache: true, scarf: "#D98C7A", prop: "kettle",
});
export const SALON_OWNER2 = (p: Palette2): Look2 => ({
  gender: "female", skin: "#E0B08C", hair: "#4A3530", shirt: p.primary, over: "#8C8597", overType: "apron",
  pants: "#7A7486", prop: "scissors",
});

// Per-style line colour and thickness (all thin).
const INK: Record<Style2, { color: string; w: number }> = {
  storybook: { color: "#7A5A44", w: 3 },   // warm brown ink, like old picture books
  retro: { color: "#3E3532", w: 3.5 },     // soft near-black, old comic print
  vintage: { color: "#5B4A5E", w: 3 },     // plum-grey ink, 80s/90s TV cartoon
};

export const Person2: React.FC<{ style: Style2; palette: Palette2; look: Look2; height?: number }> = ({ style, palette, look, height = 800 }) => {
  const R = 92; // round head
  const cx = 200, cy = 190;
  const T = cy + R + 22;
  const ink = INK[style].color;
  const sw = INK[style].w;
  const uid = `${style}-${look.gender}`;

  const Shape: React.FC<{ d: string; fill: string; shade?: boolean }> = ({ d, fill, shade }) => (
    <>
      <path d={d} fill={fill} />
      {shade && style === "retro" && <path d={d} fill={`url(#dots-${uid})`} />}
      {shade && style === "vintage" && <path d={d} fill={`url(#shade-${uid})`} />}
      <path d={d} fill="none" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
    </>
  );
  const Limb: React.FC<{ pts: string; color: string; w: number }> = ({ pts, color, w }) => (
    <>
      <polyline points={pts} fill="none" stroke={ink} strokeWidth={w + sw * 2} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
  const circle = (x: number, y: number, r: number) => `M ${x - r} ${y} a ${r} ${r} 0 1 0 ${r * 2} 0 a ${r} ${r} 0 1 0 ${-r * 2} 0 Z`;
  const rrect = (x: number, y: number, w: number, h: number, r: number) =>
    `M ${x + r} ${y} h ${w - 2 * r} q ${r} 0 ${r} ${r} v ${h - 2 * r} q 0 ${r} ${-r} ${r} h ${-(w - 2 * r)} q ${-r} 0 ${-r} ${-r} v ${-(h - 2 * r)} q 0 ${-r} ${r} ${-r} Z`;

  const eyeY = cy + R * 0.02, eyeDX = R * 0.34;
  const female = look.gender === "female";

  return (
    <svg viewBox="0 0 400 800" height={height} style={{ overflow: "visible" }}>
      <defs>
        {/* Retro: halftone dots for shading */}
        <pattern id={`dots-${uid}`} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="1.6" fill={ink} opacity="0.22" />
        </pattern>
        {/* Vintage: soft side shading */}
        <linearGradient id={`shade-${uid}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.13" />
        </linearGradient>
      </defs>

      {female && <Shape d={`M ${cx - R * 1.04} ${cy} Q ${cx - R * 1.2} ${cy + R * 1.35} ${cx - R * 0.55} ${cy + R * 1.45} L ${cx + R * 0.55} ${cy + R * 1.45} Q ${cx + R * 1.2} ${cy + R * 1.35} ${cx + R * 1.04} ${cy} Z`} fill={look.hair} />}

      {/* Legs + shoes */}
      <Limb pts={`168,${T + 220} 164,745`} color={look.pants} w={50} />
      <Limb pts={`232,${T + 220} 236,745`} color={look.pants} w={50} />
      <Shape d={rrect(124, 734, 66, 32, 16)} fill="#6A5446" />
      <Shape d={rrect(210, 734, 66, 32, 16)} fill="#6A5446" />

      {/* Left arm */}
      <Limb pts={`127,${T + 40} 110,${T + 150} 132,${T + 222}`} color={look.skin} w={34} />
      <Limb pts={`127,${T + 40} 114,${T + 108}`} color={look.shirt} w={44} />

      {/* Torso */}
      <Shape d={rrect(114, T, 172, 255, 56)} fill={look.shirt} shade />
      {look.over && look.overType === "vest" && (
        <>
          <Shape d={`M 114 ${T + 60} Q 114 ${T} 166 ${T} L 185 ${T} L 185 ${T + 255} L 145 ${T + 255} Q 114 ${T + 255} 114 ${T + 215} Z`} fill={look.over} shade />
          <Shape d={`M 286 ${T + 60} Q 286 ${T} 234 ${T} L 215 ${T} L 215 ${T + 255} L 255 ${T + 255} Q 286 ${T + 255} 286 ${T + 215} Z`} fill={look.over} shade />
        </>
      )}
      {look.over && look.overType === "apron" && (
        <>
          <Shape d={`M 147 ${T + 60} L 253 ${T + 60} L 266 ${T + 270} L 134 ${T + 270} Z`} fill={look.over} shade />
          <Shape d={rrect(172, T + 150, 56, 42, 10)} fill={palette.highlight} />
        </>
      )}
      <Shape d={`M 179 ${T} L 200 ${T + 32} L 221 ${T} Z`} fill={look.skin} />
      {look.scarf && <Shape d={`M 122 ${T + 20} Q 200 ${T + 68} 278 ${T + 20} L 283 ${T + 44} Q 200 ${T + 96} 117 ${T + 44} Z`} fill={look.scarf} />}

      {/* Right arm + prop */}
      <Limb pts={`273,${T + 40} 336,${T + 110} 328,${T + 12}`} color={look.skin} w={34} />
      <Limb pts={`273,${T + 40} 318,${T + 90}`} color={look.shirt} w={44} />
      {look.prop === "kettle" && (
        <>
          <Shape d={`M 298 ${T - 68} L 366 ${T - 68} L 376 ${T + 10} Q 332 ${T + 28} 288 ${T + 10} Z`} fill="#D5D3CF" shade />
          <Shape d={`M 288 ${T - 38} L 254 ${T - 68} L 261 ${T - 76} L 296 ${T - 53} Z`} fill="#D5D3CF" />
          <Shape d={rrect(316, T - 90, 32, 22, 8)} fill="#B9B6B0" />
          {[0, 1, 2].map((i) => <path key={i} d={`M ${304 + i * 22} ${T - 106} q 10 -18 0 -36`} stroke={ink} strokeWidth={2.5} fill="none" strokeLinecap="round" opacity={0.45} />)}
        </>
      )}
      {look.prop === "scissors" && (
        <>
          <Limb pts={`320,${T - 8} 350,${T - 78}`} color="#DADDE0" w={9} />
          <Limb pts={`338,${T - 8} 320,${T - 78}`} color="#DADDE0" w={9} />
          <Shape d={circle(316, T + 4, 12)} fill={palette.accent} />
          <Shape d={circle(344, T + 4, 12)} fill={palette.accent} />
        </>
      )}
      <Shape d={circle(330, T + 8, 20)} fill={look.skin} />

      {/* Neck, ears, head */}
      <Shape d={rrect(cx - R * 0.24, cy + R * 0.72, R * 0.48, 46, 10)} fill={look.skin} />
      <path d={rrect(cx - R * 0.24 + 2, cy + R * 0.72, R * 0.48 - 4, 20, 8)} fill="#000" opacity={0.1} />
      <Shape d={circle(cx - R * 0.98, cy + 10, R * 0.17)} fill={look.skin} />
      <Shape d={circle(cx + R * 0.98, cy + 10, R * 0.17)} fill={look.skin} />
      {female && [-1, 1].map((s) => <circle key={s} cx={cx + s * R * 0.98} cy={cy + R * 0.3} r={R * 0.06} fill={palette.highlight} stroke={ink} strokeWidth={1.5} />)}
      <Shape d={circle(cx, cy, R)} fill={look.skin} />
      {style === "vintage" && <path d={`M ${cx + R * 0.55} ${cy - R * 0.75} A ${R} ${R} 0 0 1 ${cx + R * 0.4} ${cy + R * 0.92} A ${R * 1.1} ${R * 1.1} 0 0 0 ${cx + R * 0.55} ${cy - R * 0.75} Z`} fill="#000" opacity={0.08} />}

      {/* Rosy cheeks (nostalgic touch) */}
      {[-1, 1].map((s) => <ellipse key={s} cx={cx + s * R * 0.55} cy={cy + R * 0.32} rx={R * 0.16} ry={R * 0.1} fill="#E88B7A" opacity={style === "retro" ? 0.35 : 0.45} />)}

      {look.beard && <Shape d={`M ${cx - R * 0.9} ${cy + R * 0.15} Q ${cx - R * 0.85} ${cy + R * 1.05} ${cx} ${cy + R * 1.05} Q ${cx + R * 0.85} ${cy + R * 1.05} ${cx + R * 0.9} ${cy + R * 0.15} Q ${cx + R * 0.55} ${cy + R * 0.5} ${cx} ${cy + R * 0.5} Q ${cx - R * 0.55} ${cy + R * 0.5} ${cx - R * 0.9} ${cy + R * 0.15} Z`} fill={look.hair} />}

      {/* Gentle smile (line, not teeth) */}
      <path d={`M ${cx - R * 0.2} ${cy + R * 0.5} Q ${cx} ${cy + R * 0.66} ${cx + R * 0.2} ${cy + R * 0.5}`} stroke={ink} strokeWidth={sw + 0.5} fill="none" strokeLinecap="round" />
      {look.mustache && <Shape d={`M ${cx - R * 0.36} ${cy + R * 0.46} Q ${cx - R * 0.18} ${cy + R * 0.26} ${cx} ${cy + R * 0.37} Q ${cx + R * 0.18} ${cy + R * 0.26} ${cx + R * 0.36} ${cy + R * 0.46} Q ${cx} ${cy + R * 0.42} ${cx - R * 0.36} ${cy + R * 0.46} Z`} fill={look.hair} />}
      {/* tiny nose */}
      <path d={`M ${cx - 3} ${cy + R * 0.2} q 5 6 9 0`} stroke={ink} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.7} />

      {/* Hair */}
      {female ? (
        <>
          <Shape d={`M ${cx - R * 1.04} ${cy + R * 0.12} Q ${cx - R * 1.08} ${cy - R * 1.22} ${cx} ${cy - R * 1.1} Q ${cx + R * 1.08} ${cy - R * 1.22} ${cx + R * 1.04} ${cy + R * 0.12} Q ${cx + R * 0.8} ${cy - R * 0.58} ${cx + R * 0.05} ${cy - R * 0.7} Q ${cx - R * 0.8} ${cy - R * 0.58} ${cx - R * 1.04} ${cy + R * 0.12} Z`} fill={look.hair} />
          <Shape d={circle(cx, cy - R * 1.17, R * 0.3)} fill={look.hair} />
          <circle cx={cx} cy={cy - R * 0.36} r={R * 0.05} fill="#C8574A" />
        </>
      ) : (
        <Shape d={`M ${cx - R * 1.0} ${cy - R * 0.08} Q ${cx - R * 1.06} ${cy - R * 1.2} ${cx - R * 0.1} ${cy - R * 1.16} Q ${cx + R * 1.1} ${cy - R * 1.24} ${cx + R * 1.0} ${cy - R * 0.08} Q ${cx + R * 0.84} ${cy - R * 0.6} ${cx + R * 0.3} ${cy - R * 0.6} Q ${cx - R * 0.2} ${cy - R * 0.54} ${cx - R * 0.44} ${cy - R * 0.76} Q ${cx - R * 0.74} ${cy - R * 0.5} ${cx - R * 1.0} ${cy - R * 0.08} Z`} fill={look.hair} />
      )}

      {/* Eyebrows (thin arcs) */}
      <path d={`M ${cx - eyeDX - R * 0.14} ${eyeY - R * 0.25} q ${R * 0.14} ${-R * 0.08} ${R * 0.28} 0 M ${cx + eyeDX - R * 0.14} ${eyeY - R * 0.25} q ${R * 0.14} ${-R * 0.08} ${R * 0.28} 0`} stroke={look.hair} strokeWidth={female ? 3 : 4.5} strokeLinecap="round" fill="none" />

      {/* Eyes */}
      {[-1, 1].map((s) => {
        const ex = cx + s * eyeDX;
        if (style === "storybook") return <circle key={s} cx={ex} cy={eyeY} r={R * 0.065} fill={ink} />;
        if (style === "retro")
          return (
            <g key={s}>
              <circle cx={ex} cy={eyeY} r={R * 0.08} fill={ink} />
              <circle cx={ex + 2.5} cy={eyeY - 2.5} r={R * 0.025} fill="#FFF" />
            </g>
          );
        return (
          <g key={s}>
            <ellipse cx={ex} cy={eyeY} rx={R * 0.075} ry={R * 0.11} fill={ink} />
            <circle cx={ex + 2.5} cy={eyeY - 4} r={R * 0.028} fill="#FFF" />
          </g>
        );
      })}
      {female && [-1, 1].map((s) => <path key={s} d={`M ${cx + s * (eyeDX + R * 0.07)} ${eyeY - R * 0.04} l ${s * R * 0.07} ${-R * 0.05}`} stroke={ink} strokeWidth={2.2} strokeLinecap="round" />)}

      {look.glasses && [-1, 1].map((s) => <circle key={s} cx={cx + s * eyeDX} cy={eyeY} r={R * 0.24} fill="none" stroke={ink} strokeWidth={sw} />)}
    </svg>
  );
};
