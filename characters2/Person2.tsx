// Generic on-screen person for sujhaavsakha (business owners, customers, family, kids).
// Sakha is VOICE ONLY and is never drawn.
// CHOSEN LOOK: style C "vintage" (90s TV cartoon): round face, thin plum-grey ink,
// oval shiny eyes, soft side shadows, rosy cheeks. Other styles kept only for the old comparison sheet.
import React from "react";
import type { Palette2 } from "../src2/palettes2";

export type Style2 = "storybook" | "retro" | "vintage";

export type HairStyle2 = "short" | "spiky" | "bald" | "bun" | "ponytail" | "long" | "bob" | "pigtails";
export type Over2 = "vest" | "apron" | "blazer" | "overalls" | "sweater" | "none";
export type Lower2 = "pants" | "dhoti" | "saree" | "skirt" | "shorts";
export type Prop2 =
  | "kettle" | "scissors" | "stick" | "bag" | "phone" | "book" | "hose" | "wrench"
  | "ladle" | "tape" | "ball" | "schoolbag" | "newspaper" | "jhola"
  | "spray" | "sponge" | "key" | "tray" | "marker" | "vacuum" | "redpen" | "chalk" | "none";

export type Look2 = {
  gender: "male" | "female";
  age?: "kid" | "adult" | "old";
  skin: string;
  hair: string;
  hairStyle?: HairStyle2;
  headwear?: "cap" | "chef" | "turban";
  headwearColor?: string;
  shirt: string;
  fullSleeves?: boolean;
  longTop?: boolean;      // kurta / kameez / kurti that reaches the knees
  print?: "dots" | "stripes" | "buti" | "checks"; // fabric print on the top
  printColor?: string;
  dupatta?: string;       // dupatta over both shoulders
  border?: string;        // saree border colour
  bangles?: string;       // bangle colour (both wrists)
  jhumka?: boolean;       // dangling earrings
  tilak?: boolean;
  watch?: boolean;
  capBack?: boolean;      // cap worn backwards
  boots?: string;         // gumboot colour (tall boots)
  patch?: string;         // name patch text on overalls / apron
  stubble?: boolean;      // light beard shadow
  shoulderCloth?: string; // cloth/towel over the left shoulder
  leftProp?: "pad" | "cloth" | "books" | "none";
  glassesChain?: boolean;  // beaded chain hanging from the glasses
  greyStreak?: boolean;    // grey streaks in the hair (older characters) // small item in the lowered left hand
  over?: string;
  overType?: Over2;
  tie?: string;
  lower?: Lower2;
  pants: string;          // colour of pants / dhoti / saree / skirt
  beard?: boolean;
  mustache?: boolean;
  glasses?: boolean;
  scarf?: string;         // gamcha / dupatta / saree pallu colour
  prop?: Prop2;
};

const INK: Record<Style2, { color: string; w: number }> = {
  storybook: { color: "#7A5A44", w: 3 },
  retro: { color: "#3E3532", w: 3.5 },
  vintage: { color: "#5B4A5E", w: 3 },
};

export type Mood2 = "happy" | "neutral" | "sad" | "worried" | "surprised" | "excited" | "angry";

export const Person2: React.FC<{
  look: Look2; palette: Palette2; style?: Style2; height?: number; flip?: boolean;
  mood?: Mood2;   // facial expression
  blink?: number; // 0 = eyes open, 1 = eyes closed
}> = ({
  look, palette, style = "vintage", height = 800, flip = false, mood = "happy", blink = 0,
}) => {
  const R = 92;
  const cx = 200, cy = 190;
  const T = cy + R + 22; // torso top (before kid scaling)
  const ink = INK[style].color;
  const sw = INK[style].w;
  const uid = React.useId().replace(/:/g, "");
  const female = look.gender === "female";
  const age = look.age ?? "adult";
  const kid = age === "kid";
  const old = age === "old";
  const hairStyle: HairStyle2 = look.hairStyle ?? (female ? "bun" : "short");
  const lower: Lower2 = look.lower ?? "pants";
  const overType: Over2 = look.overType ?? (look.over ? "vest" : "none");

  // Kids: same head, shorter body (scaled toward the feet) => big-head kid proportions.
  const KX = kid ? 0.82 : 1, KY = kid ? 0.66 : 1, FOOT = 770;
  const headDY = kid ? (FOOT - (FOOT - T) * KY) - T : 0;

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

  const LH = { x: 132, y: T + 222 }; // left hand (down)
  const RH = { x: 330, y: T + 8 };   // right hand (raised)
  const sleeve = (look.fullSleeves || overType === "blazer") ? (overType === "blazer" ? look.over! : look.shirt) : null;
  const shoe = look.boots ?? (old ? "#7B6A5E" : "#6A5446");

  // ---------- BODY (scaled for kids) ----------
  const body = (
    <g transform={kid ? `translate(${200 * (1 - KX)} ${FOOT * (1 - KY)}) scale(${KX} ${KY})` : undefined}>
      {/* Lower body */}
      {lower === "saree" ? (
        <>
          <Shape d={`M 120 ${T + 200} L 280 ${T + 200} L 300 752 L 100 752 Z`} fill={look.pants} shade />
          <path d={`M 175 ${T + 215} L 165 752 M 205 ${T + 215} L 205 752 M 235 ${T + 215} L 245 752`} stroke={ink} strokeWidth={1.5} opacity={0.35} />
          <path d={`M 104 735 L 296 735`} stroke={look.border ?? palette.highlight} strokeWidth={12} />
          <Shape d={rrect(136, 748, 56, 22, 10)} fill={shoe} />
          <Shape d={rrect(208, 748, 56, 22, 10)} fill={shoe} />
        </>
      ) : lower === "dhoti" ? (
        <>
          <Limb pts={`168,${T + 220} 160,742`} color={look.pants} w={64} />
          <Limb pts={`232,${T + 220} 240,742`} color={look.pants} w={64} />
          <path d={`M 200 ${T + 225} Q 192 ${T + 330} 200 ${T + 420}`} stroke={ink} strokeWidth={2} fill="none" opacity={0.45} />
          <Limb pts={`160,742 160,748`} color={look.skin} w={22} />
          <Limb pts={`240,742 240,748`} color={look.skin} w={22} />
          <Shape d={rrect(124, 744, 66, 26, 13)} fill={shoe} />
          <Shape d={rrect(210, 744, 66, 26, 13)} fill={shoe} />
        </>
      ) : lower === "skirt" || lower === "shorts" ? (
        <>
          <Limb pts={`170,${T + 300} 166,745`} color={look.skin} w={34} />
          <Limb pts={`230,${T + 300} 234,745`} color={look.skin} w={34} />
          {lower === "skirt"
            ? <Shape d={`M 122 ${T + 200} L 278 ${T + 200} L 300 ${T + 360} L 100 ${T + 360} Z`} fill={look.pants} shade />
            : <><Limb pts={`168,${T + 220} 166,${T + 330}`} color={look.pants} w={56} /><Limb pts={`232,${T + 220} 234,${T + 330}`} color={look.pants} w={56} /></>}
          <Shape d={rrect(130, 734, 66, 32, 16)} fill={shoe} />
          <Shape d={rrect(204, 734, 66, 32, 16)} fill={shoe} />
        </>
      ) : (
        <>
          <Limb pts={`168,${T + 220} 164,745`} color={look.pants} w={50} />
          <Limb pts={`232,${T + 220} 236,745`} color={look.pants} w={50} />
          {look.boots && <><Shape d={rrect(136, 660, 58, 90, 12)} fill={shoe} shade /><Shape d={rrect(208, 660, 58, 90, 12)} fill={shoe} shade /><path d="M 140 676 h 50 M 212 676 h 50" stroke="#FFFFFF" strokeWidth={4} opacity={0.25} /></>}
          <Shape d={rrect(124, 734, 66, 32, 16)} fill={shoe} />
          <Shape d={rrect(210, 734, 66, 32, 16)} fill={shoe} />
        </>
      )}

      {/* Walking stick (left hand) — behind the arm */}
      {look.prop === "stick" && <Limb pts={`${LH.x - 4},${LH.y - 10} ${LH.x - 14},768`} color="#A0784F" w={10} />}

      {/* Left arm (down) */}
      <Limb pts={`127,${T + 40} 110,${T + 150} ${LH.x},${LH.y}`} color={sleeve ?? look.skin} w={34} />
      {!sleeve && <Limb pts={`127,${T + 40} 114,${T + 108}`} color={look.shirt} w={44} />}
      {sleeve && <Shape d={circle(LH.x, LH.y, 18)} fill={look.skin} />}

      {/* Torso */}
      {look.longTop
        ? <Shape d={`M 170 ${T} L 230 ${T} Q 286 ${T} 290 ${T + 60} L 304 ${T + 345} L 96 ${T + 345} L 110 ${T + 60} Q 114 ${T} 170 ${T} Z`} fill={look.shirt} shade />
        : <Shape d={rrect(114, T, 172, 255, 56)} fill={overType === "sweater" ? look.over! : look.shirt} shade />}
      {look.print && (look.longTop
        ? <path d={`M 170 ${T} L 230 ${T} Q 286 ${T} 290 ${T + 60} L 304 ${T + 345} L 96 ${T + 345} L 110 ${T + 60} Q 114 ${T} 170 ${T} Z`} fill={`url(#print-${uid})`} />
        : <path d={rrect(114, T, 172, 255, 56)} fill={`url(#print-${uid})`} />)}
      {look.longTop && <path d={`M 104 ${T + 345} L 112 ${T + 270} M 296 ${T + 345} L 288 ${T + 270}`} stroke={ink} strokeWidth={2} opacity={0.5} />}
      {look.longTop && look.printColor && <path d={`M 98 ${T + 335} L 302 ${T + 335}`} stroke={look.printColor} strokeWidth={10} />}
      {overType === "sweater" && <Shape d={`M 168 ${T} L 200 ${T + 90} L 232 ${T} Z`} fill={look.shirt} />}
      {overType === "vest" && (
        <>
          <Shape d={`M 114 ${T + 60} Q 114 ${T} 166 ${T} L 185 ${T} L 185 ${T + 255} L 145 ${T + 255} Q 114 ${T + 255} 114 ${T + 215} Z`} fill={look.over!} shade />
          <Shape d={`M 286 ${T + 60} Q 286 ${T} 234 ${T} L 215 ${T} L 215 ${T + 255} L 255 ${T + 255} Q 286 ${T + 255} 286 ${T + 215} Z`} fill={look.over!} shade />
        </>
      )}
      {overType === "blazer" && (
        <>
          <Shape d={`M 114 ${T + 60} Q 114 ${T} 166 ${T} L 182 ${T} L 200 ${T + 150} L 200 ${T + 255} L 145 ${T + 255} Q 114 ${T + 255} 114 ${T + 215} Z`} fill={look.over!} shade />
          <Shape d={`M 286 ${T + 60} Q 286 ${T} 234 ${T} L 218 ${T} L 200 ${T + 150} L 200 ${T + 255} L 255 ${T + 255} Q 286 ${T + 255} 286 ${T + 215} Z`} fill={look.over!} shade />
          <circle cx={210} cy={T + 185} r={5} fill={ink} />
        </>
      )}
      {overType === "apron" && (
        <>
          <Shape d={`M 147 ${T + 60} L 253 ${T + 60} L 266 ${T + 270} L 134 ${T + 270} Z`} fill={look.over!} shade />
          <Shape d={rrect(172, T + 150, 56, 42, 10)} fill={palette.highlight} />
        </>
      )}
      {overType === "overalls" && (
        <>
          <Shape d={rrect(148, T + 70, 104, 190, 14)} fill={look.over!} shade />
          <path d={`M 150 ${T + 80} L 140 ${T + 6} M 250 ${T + 80} L 260 ${T + 6}`} stroke={look.over} strokeWidth={14} />
          <path d={`M 150 ${T + 80} L 140 ${T + 6} M 250 ${T + 80} L 260 ${T + 6}`} stroke={ink} strokeWidth={2} opacity={0.5} />
          <Shape d={rrect(176, T + 100, 48, 36, 6)} fill={look.over!} />
          {look.patch && <><Shape d={rrect(162, T + 150, 76, 26, 6)} fill="#FFFDF6" /><text x={200} y={T + 169} textAnchor="middle" fontSize={17} fontWeight={800} fill={ink} fontFamily="'Baloo 2', sans-serif">{look.patch}</text></>}
        </>
      )}
      {lower === "saree" && look.scarf && (
        <>
          <Shape d={`M 130 ${T + 10} L 175 ${T + 5} L 286 ${T + 200} L 286 ${T + 250} Z`} fill={look.scarf} shade />
          {look.border && <path d={`M 175 ${T + 5} L 286 ${T + 200}`} stroke={look.border} strokeWidth={9} />}
        </>
      )}
      <Shape d={`M 179 ${T} L 200 ${T + 32} L 221 ${T} Z`} fill={look.skin} />
      {look.tie && <Shape d={`M 194 ${T + 30} L 206 ${T + 30} L 212 ${T + 140} L 200 ${T + 156} L 188 ${T + 140} Z`} fill={look.tie} />}
      {look.scarf && lower !== "saree" && (
        <Shape d={`M 122 ${T + 20} Q 200 ${T + 68} 278 ${T + 20} L 283 ${T + 44} Q 200 ${T + 96} 117 ${T + 44} Z`} fill={look.scarf} />
      )}

      {look.dupatta && (
        <>
          <Shape d={rrect(96, T + 15, 34, 300, 14)} fill={look.dupatta} shade />
          <Shape d={rrect(270, T + 15, 34, 300, 14)} fill={look.dupatta} shade />
          <Shape d={`M 112 ${T + 8} Q 200 ${T + 120} 288 ${T + 8} L 292 ${T + 40} Q 200 ${T + 160} 108 ${T + 40} Z`} fill={look.dupatta} shade />
          {look.border && <path d={`M 110 ${T + 38} Q 200 ${T + 156} 290 ${T + 38}`} stroke={look.border} strokeWidth={6} fill="none" />}
        </>
      )}

      {look.shoulderCloth && (
        <>
          <Shape d={`M 118 ${T + 8} Q 140 ${T - 6} 160 ${T + 6} L 158 ${T + 120} Q 146 ${T + 128} 134 ${T + 120} Z`} fill={look.shoulderCloth} shade />
          <path d={`M 140 ${T + 30} v 80 M 150 ${T + 20} v 90`} stroke="#FFFFFF" strokeWidth={3} opacity={0.35} />
        </>
      )}
      {look.leftProp === "pad" && <><Shape d={rrect(LH.x - 34, LH.y - 6, 56, 70, 6)} fill="#FFFDF6" /><path d={`M ${LH.x - 26} ${LH.y + 12} h 40 M ${LH.x - 26} ${LH.y + 26} h 40 M ${LH.x - 26} ${LH.y + 40} h 26`} stroke={ink} strokeWidth={2.5} opacity={0.5} /></>}
      {look.leftProp === "books" && [0, 1, 2, 3].map((i) => <Shape key={i} d={rrect(LH.x - 44 + (i % 2) * 4, LH.y - 10 + i * 18, 84, 18, 3)} fill={["#3DBE8B", "#FF9F45", "#7B9CFF", "#FFE45E"][i]} />)}
      {look.leftProp === "cloth" && <Shape d={`M ${LH.x - 30} ${LH.y} q 30 -10 50 6 l -6 70 q -26 8 -46 -4 Z`} fill="#F6A623" shade />}

      {/* Left-hand props (in front of torso) */}
      {look.prop === "bag" && <><Shape d={rrect(LH.x - 50, LH.y + 4, 96, 70, 10)} fill="#7A5C48" shade /><path d={`M ${LH.x - 20} ${LH.y + 6} q 18 -22 36 0`} stroke={ink} strokeWidth={4} fill="none" /></>}
      {look.prop === "schoolbag" && <Shape d={rrect(118, T + 30, 40, 150, 14)} fill={palette.accent} shade />}
      {look.prop === "jhola" && (
        <>
          <path d={`M 128 ${T + 30} Q 110 ${T + 150} ${LH.x - 18} ${LH.y + 10}`} stroke={ink} strokeWidth={8} fill="none" />
          <path d={`M 128 ${T + 30} Q 110 ${T + 150} ${LH.x - 18} ${LH.y + 10}`} stroke="#E8C77A" strokeWidth={5} fill="none" />
          <Shape d={`M ${LH.x - 55} ${LH.y + 5} L ${LH.x + 35} ${LH.y + 5} L ${LH.x + 45} ${LH.y + 105} L ${LH.x - 65} ${LH.y + 105} Z`} fill="#E8C77A" shade />
          <path d={`M ${LH.x - 40} ${LH.y + 55} h 60`} stroke={palette.accent} strokeWidth={8} />
        </>
      )}
      {look.prop === "tape" && <><Shape d={circle(LH.x, LH.y + 20, 26)} fill={palette.highlight} /><Shape d={circle(LH.x, LH.y + 20, 9)} fill="#FFF" /></>}

      {/* Right arm (raised) */}
      <Limb pts={`273,${T + 40} 336,${T + 110} ${RH.x},${RH.y + 4}`} color={sleeve ?? look.skin} w={34} />
      {!sleeve && <Limb pts={`273,${T + 40} 318,${T + 90}`} color={look.shirt} w={44} />}

      {/* Right-hand props */}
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
      {look.prop === "phone" && <><Shape d={rrect(312, T - 66, 40, 72, 8)} fill="#4A4552" /><path d={rrect(317, T - 60, 30, 56, 4)} fill="#BFE3F2" /></>}
      {look.prop === "book" && <><Shape d={rrect(300, T - 70, 66, 84, 6)} fill={palette.primary} shade /><path d={`M 310 ${T - 70} v 84`} stroke={ink} strokeWidth={2} /></>}
      {look.prop === "wrench" && <><Limb pts={`330,${T + 4} 352,${T - 72}`} color="#B9BEC4" w={12} /><Shape d={`M 340 ${T - 92} a 18 18 0 1 0 28 10 l -10 -2 l -2 -12 Z`} fill="#B9BEC4" /></>}
      {look.prop === "ladle" && <><Limb pts={`330,${T + 4} 346,${T - 70}`} color="#C9A06A" w={9} /><Shape d={`M 326 ${T - 82} a 22 16 0 0 0 44 6 Z`} fill="#B9BEC4" /></>}
      {look.prop === "hose" && (
        <>
          <path d={`M 330 ${T + 10} q 60 80 0 160 q -50 70 20 140`} stroke={ink} strokeWidth={18} fill="none" strokeLinecap="round" />
          <path d={`M 330 ${T + 10} q 60 80 0 160 q -50 70 20 140`} stroke={palette.primary} strokeWidth={12} fill="none" strokeLinecap="round" />
          <Shape d={rrect(318, T - 50, 22, 54, 6)} fill="#E0B44A" />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={322 + i * 9} cy={T - 70 - i * 10} r={4} fill="#9FD3F0" />)}
        </>
      )}
      {look.prop === "newspaper" && (
        <>
          <Shape d={`M 292 ${T - 80} L 372 ${T - 70} L 366 ${T + 20} L 286 ${T + 10} Z`} fill="#F4F1E8" shade />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${300} ${T - 55 + i * 18} l 56 6`} stroke={ink} strokeWidth={2.5} opacity={0.45} />)}
        </>
      )}
      {look.prop === "spray" && (
        <>
          <path d={`M ${RH.x - 6} ${RH.y + 20} q -40 120 -150 210`} stroke={ink} strokeWidth={16} fill="none" strokeLinecap="round" />
          <path d={`M ${RH.x - 6} ${RH.y + 20} q -40 120 -150 210`} stroke="#3FA7F5" strokeWidth={10} fill="none" strokeLinecap="round" />
          <Shape d={rrect(RH.x - 14, RH.y - 60, 28, 64, 8)} fill="#FFD84D" />
          <Shape d={rrect(RH.x - 6, RH.y - 118, 12, 62, 4)} fill="#8E959C" />
        </>
      )}
      {look.prop === "sponge" && <><Shape d={rrect(RH.x - 34, RH.y - 60, 68, 44, 12)} fill="#FFD84D" shade />{[0, 1, 2].map((i) => <circle key={i} cx={RH.x - 20 + i * 22} cy={RH.y - 72 - (i % 2) * 10} r={9} fill="#FFFFFF" stroke="#9FD3F0" strokeWidth={2} />)}</>}
      {look.prop === "key" && <><Shape d={rrect(RH.x - 12, RH.y - 58, 26, 40, 8)} fill="#2F3945" /><circle cx={RH.x + 1} cy={RH.y - 46} r={5} fill="#FF7A59" /><Shape d={`M ${RH.x - 4} ${RH.y - 20} l 0 22 l 10 0 l 0 -22 Z`} fill="#C9CED4" /><circle cx={RH.x + 1} cy={RH.y - 64} r={8} fill="none" stroke="#C9CED4" strokeWidth={4} /></>}
      {look.prop === "tray" && <><Shape d={`M ${RH.x - 110} ${RH.y - 6} L ${RH.x + 50} ${RH.y - 6} L ${RH.x + 40} ${RH.y + 10} L ${RH.x - 100} ${RH.y + 10} Z`} fill="#C9CED4" shade />{[0, 1].map((i) => <Shape key={i} d={rrect(RH.x - 80 + i * 60, RH.y - 50, 34, 44, 6)} fill="#DDF1F7" />)}</>}
      {look.prop === "marker" && <><Shape d={rrect(RH.x - 8, RH.y - 80, 16, 64, 6)} fill="#2F3945" /><Shape d={rrect(RH.x - 8, RH.y - 96, 16, 20, 4)} fill="#FF7A59" /></>}
      {look.prop === "vacuum" && <><path d={`M ${RH.x} ${RH.y + 10} L ${RH.x + 40} ${RH.y + 300}`} stroke={ink} strokeWidth={18} strokeLinecap="round" /><path d={`M ${RH.x} ${RH.y + 10} L ${RH.x + 40} ${RH.y + 300}`} stroke="#8E959C" strokeWidth={12} strokeLinecap="round" /><Shape d={rrect(RH.x + 4, RH.y + 292, 90, 26, 8)} fill="#FF7A59" /></>}
      {look.prop === "redpen" && <><Shape d={rrect(RH.x - 7, RH.y - 78, 14, 62, 6)} fill="#D7263D" /><path d={`M ${RH.x - 7} ${RH.y - 78} l 7 -16 l 7 16 Z`} fill="#F2F2F2" stroke={ink} strokeWidth={2} /></>}
      {look.prop === "chalk" && <><Shape d={rrect(RH.x - 8, RH.y - 50, 16, 34, 5)} fill="#FFFFFF" />{[0, 1, 2].map((i) => <circle key={i} cx={RH.x - 14 + i * 14} cy={RH.y - 62 - (i % 2) * 8} r={3} fill="#FFFFFF" opacity={0.7} />)}</>}
      {look.prop === "ball" && <Shape d={circle(338, T - 30, 30)} fill={palette.accent} shade />}
      <Shape d={circle(RH.x, RH.y + 8, 20)} fill={look.skin} />
      {look.bangles && [0, 1, 2].map((i) => (
        <g key={i}>
          <ellipse cx={RH.x + 2} cy={RH.y + 30 + i * 8} rx={19} ry={5} fill="none" stroke={look.bangles} strokeWidth={4} />
          <ellipse cx={LH.x - 3} cy={LH.y - 24 + i * 8} rx={19} ry={5} fill="none" stroke={look.bangles} strokeWidth={4} />
        </g>
      ))}
      {look.watch && <><rect x={LH.x - 20} y={LH.y - 30} width={40} height={12} rx={4} fill="#5A4A3E" /><circle cx={LH.x} cy={LH.y - 24} r={9} fill="#E9E4DA" stroke={ink} strokeWidth={2} /></>}
    </g>
  );

  // ---------- HEAD ----------
  const eyeY = cy + R * 0.02, eyeDX = R * 0.34;
  const hairBack =
    female && (hairStyle === "long" || hairStyle === "bun") ? (
      <Shape d={`M ${cx - R * 1.04} ${cy} Q ${cx - R * 1.2} ${cy + R * 1.35} ${cx - R * 0.55} ${cy + R * 1.45} L ${cx + R * 0.55} ${cy + R * 1.45} Q ${cx + R * 1.2} ${cy + R * 1.35} ${cx + R * 1.04} ${cy} Z`} fill={look.hair} />
    ) : hairStyle === "bob" ? (
      <Shape d={`M ${cx - R * 1.1} ${cy - R * 0.2} Q ${cx - R * 1.2} ${cy + R * 0.85} ${cx - R * 0.7} ${cy + R * 0.85} L ${cx + R * 0.7} ${cy + R * 0.85} Q ${cx + R * 1.2} ${cy + R * 0.85} ${cx + R * 1.1} ${cy - R * 0.2} Z`} fill={look.hair} />
    ) : hairStyle === "ponytail" ? (
      <Shape d={`M ${cx + R * 0.7} ${cy - R * 0.7} Q ${cx + R * 1.7} ${cy - R * 0.4} ${cx + R * 1.25} ${cy + R * 1.0} Q ${cx + R * 1.05} ${cy + R * 0.2} ${cx + R * 0.6} ${cy - R * 0.3} Z`} fill={look.hair} />
    ) : hairStyle === "pigtails" ? (
      <>
        <Shape d={circle(cx - R * 1.08, cy + R * 0.05, R * 0.3)} fill={look.hair} />
        <Shape d={circle(cx + R * 1.08, cy + R * 0.05, R * 0.3)} fill={look.hair} />
      </>
    ) : null;

  const capTop = `M ${cx - R * 1.02} ${cy + R * 0.12} Q ${cx - R * 1.08} ${cy - R * 1.22} ${cx} ${cy - R * 1.1} Q ${cx + R * 1.08} ${cy - R * 1.22} ${cx + R * 1.02} ${cy + R * 0.12} Q ${cx + R * 0.8} ${cy - R * 0.58} ${cx + R * 0.05} ${cy - R * 0.7} Q ${cx - R * 0.8} ${cy - R * 0.58} ${cx - R * 1.02} ${cy + R * 0.12} Z`;
  const hairFront =
    hairStyle === "short" ? (
      <Shape d={`M ${cx - R * 1.0} ${cy - R * 0.08} Q ${cx - R * 1.06} ${cy - R * 1.2} ${cx - R * 0.1} ${cy - R * 1.16} Q ${cx + R * 1.1} ${cy - R * 1.24} ${cx + R * 1.0} ${cy - R * 0.08} Q ${cx + R * 0.84} ${cy - R * 0.6} ${cx + R * 0.3} ${cy - R * 0.6} Q ${cx - R * 0.2} ${cy - R * 0.54} ${cx - R * 0.44} ${cy - R * 0.76} Q ${cx - R * 0.74} ${cy - R * 0.5} ${cx - R * 1.0} ${cy - R * 0.08} Z`} fill={look.hair} />
    ) : hairStyle === "spiky" ? (
      <Shape d={`M ${cx - R * 1.0} ${cy - R * 0.1} L ${cx - R * 0.95} ${cy - R * 0.9} L ${cx - R * 0.6} ${cy - R * 0.85} L ${cx - R * 0.45} ${cy - R * 1.3} L ${cx - R * 0.1} ${cy - R * 0.98} L ${cx + R * 0.15} ${cy - R * 1.35} L ${cx + R * 0.4} ${cy - R * 0.98} L ${cx + R * 0.8} ${cy - R * 1.15} L ${cx + R * 0.85} ${cy - R * 0.7} L ${cx + R * 1.0} ${cy - R * 0.1} Q ${cx + R * 0.7} ${cy - R * 0.55} ${cx} ${cy - R * 0.6} Q ${cx - R * 0.7} ${cy - R * 0.55} ${cx - R * 1.0} ${cy - R * 0.1} Z`} fill={look.hair} />
    ) : hairStyle === "bald" ? (
      <>
        <Shape d={`M ${cx - R * 1.0} ${cy + R * 0.05} Q ${cx - R * 1.08} ${cy - R * 0.55} ${cx - R * 0.7} ${cy - R * 0.62} Q ${cx - R * 0.8} ${cy - R * 0.2} ${cx - R * 0.82} ${cy + R * 0.05} Z`} fill={look.hair} />
        <Shape d={`M ${cx + R * 1.0} ${cy + R * 0.05} Q ${cx + R * 1.08} ${cy - R * 0.55} ${cx + R * 0.7} ${cy - R * 0.62} Q ${cx + R * 0.8} ${cy - R * 0.2} ${cx + R * 0.82} ${cy + R * 0.05} Z`} fill={look.hair} />
        <path d={`M ${cx - R * 0.35} ${cy - R * 0.75} q ${R * 0.2} ${-R * 0.12} ${R * 0.4} 0`} stroke="#FFF" strokeWidth={5} opacity={0.5} fill="none" strokeLinecap="round" />
      </>
    ) : hairStyle === "bob" ? (
      <Shape d={`M ${cx - R * 1.06} ${cy - R * 0.05} Q ${cx - R * 1.1} ${cy - R * 1.25} ${cx} ${cy - R * 1.12} Q ${cx + R * 1.1} ${cy - R * 1.25} ${cx + R * 1.06} ${cy - R * 0.05} Q ${cx + R * 0.6} ${cy - R * 0.85} ${cx - R * 0.25} ${cy - R * 0.55} Q ${cx - R * 0.75} ${cy - R * 0.45} ${cx - R * 1.06} ${cy - R * 0.05} Z`} fill={look.hair} />
    ) : (
      <>
        <Shape d={capTop} fill={look.hair} />
        {hairStyle === "bun" && <Shape d={circle(cx, cy - R * 1.17, R * 0.3)} fill={look.hair} />}
        {hairStyle === "ponytail" && <Shape d={circle(cx + R * 0.72, cy - R * 0.72, R * 0.12)} fill={palette.accent} />}
        {hairStyle === "pigtails" && [-1, 1].map((s) => <Shape key={s} d={circle(cx + s * R * 0.86, cy - R * 0.2, R * 0.09)} fill={palette.accent} />)}
      </>
    );

  const head = (
    <g transform={headDY ? `translate(0 ${headDY})` : undefined}>
      <Shape d={rrect(cx - R * 0.24, cy + R * 0.72, R * 0.48, 46, 10)} fill={look.skin} />
      <path d={rrect(cx - R * 0.24 + 2, cy + R * 0.72, R * 0.48 - 4, 20, 8)} fill="#000" opacity={0.1} />
      <Shape d={circle(cx - R * 0.98, cy + 10, R * 0.17)} fill={look.skin} />
      <Shape d={circle(cx + R * 0.98, cy + 10, R * 0.17)} fill={look.skin} />
      {female && !kid && [-1, 1].map((s) => look.jhumka ? (
        <g key={s}>
          <circle cx={cx + s * R * 0.98} cy={cy + R * 0.28} r={R * 0.04} fill="#E7B53C" />
          <path d={`M ${cx + s * R * 0.98 - R * 0.09} ${cy + R * 0.48} q ${R * 0.09} ${-R * 0.22} ${R * 0.18} 0 Z`} fill="#E7B53C" stroke={ink} strokeWidth={1.5} />
          <circle cx={cx + s * R * 0.98} cy={cy + R * 0.52} r={R * 0.03} fill="#C8574A" />
        </g>
      ) : <circle key={s} cx={cx + s * R * 0.98} cy={cy + R * 0.3} r={R * 0.06} fill={palette.highlight} stroke={ink} strokeWidth={1.5} />)}
      <Shape d={circle(cx, cy, R)} fill={look.skin} />
      {style === "vintage" && <path d={`M ${cx + R * 0.55} ${cy - R * 0.75} A ${R} ${R} 0 0 1 ${cx + R * 0.4} ${cy + R * 0.92} A ${R * 1.1} ${R * 1.1} 0 0 0 ${cx + R * 0.55} ${cy - R * 0.75} Z`} fill="#000" opacity={0.08} />}
      {[-1, 1].map((s) => <ellipse key={s} cx={cx + s * R * 0.55} cy={cy + R * 0.32} rx={R * 0.16} ry={R * 0.1} fill="#E88B7A" opacity={kid ? 0.6 : 0.45} />)}

      {old && (
        <>
          <path d={`M ${cx - R * 0.3} ${cy - R * 0.42} q ${R * 0.3} ${-R * 0.08} ${R * 0.6} 0 M ${cx - R * 0.22} ${cy - R * 0.32} q ${R * 0.22} ${-R * 0.06} ${R * 0.44} 0`} stroke={ink} strokeWidth={1.8} fill="none" opacity={0.45} strokeLinecap="round" />
          {[-1, 1].map((s) => <path key={s} d={`M ${cx + s * R * 0.42} ${cy + R * 0.42} q ${s * R * 0.06} ${R * 0.1} 0 ${R * 0.2}`} stroke={ink} strokeWidth={1.8} fill="none" opacity={0.4} />)}
        </>
      )}

      {look.stubble && <path d={`M ${cx - R * 0.85} ${cy + R * 0.25} Q ${cx - R * 0.8} ${cy + R * 1.0} ${cx} ${cy + R} Q ${cx + R * 0.8} ${cy + R * 1.0} ${cx + R * 0.85} ${cy + R * 0.25} Q ${cx + R * 0.5} ${cy + R * 0.62} ${cx} ${cy + R * 0.66} Q ${cx - R * 0.5} ${cy + R * 0.62} ${cx - R * 0.85} ${cy + R * 0.25} Z`} fill={look.hair} opacity={0.16} />}
      {look.beard && <Shape d={`M ${cx - R * 0.9} ${cy + R * 0.15} Q ${cx - R * 0.85} ${cy + R * 1.05} ${cx} ${cy + R * 1.05} Q ${cx + R * 0.85} ${cy + R * 1.05} ${cx + R * 0.9} ${cy + R * 0.15} Q ${cx + R * 0.55} ${cy + R * 0.5} ${cx} ${cy + R * 0.5} Q ${cx - R * 0.55} ${cy + R * 0.5} ${cx - R * 0.9} ${cy + R * 0.15} Z`} fill={look.hair} />}
      {mood === "angry" && [-1, 1].map((s) => <ellipse key={`fl${s}`} cx={cx + s * R * 0.55} cy={cy + R * 0.3} rx={R * 0.16} ry={R * 0.09} fill="#E0533D" opacity={0.3} />)}
      {mood === "angry" ? (
        <g><path d={`M ${cx - R * 0.22} ${cy + R * 0.68} Q ${cx} ${cy + R * 0.42} ${cx + R * 0.22} ${cy + R * 0.68} Z`} fill="#7A3B3B" stroke={ink} strokeWidth={sw} strokeLinejoin="round" /><path d={`M ${cx - R * 0.12} ${cy + R * 0.56} Q ${cx} ${cy + R * 0.5} ${cx + R * 0.12} ${cy + R * 0.56}`} stroke="#FFFFFF" strokeWidth={R * 0.05} fill="none" strokeLinecap="round" /></g>
      ) : mood === "surprised" ? (
        <ellipse cx={cx} cy={cy + R * 0.58} rx={R * 0.1} ry={R * 0.13} fill="#7A3B3B" stroke={ink} strokeWidth={sw} />
      ) : mood === "excited" ? (
        <path d={`M ${cx - R * 0.26} ${cy + R * 0.48} Q ${cx} ${cy + R * 0.86} ${cx + R * 0.26} ${cy + R * 0.48} Z`} fill="#FFFFFF" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
      ) : mood === "sad" ? (
        <path d={`M ${cx - R * 0.18} ${cy + R * 0.64} Q ${cx} ${cy + R * 0.5} ${cx + R * 0.18} ${cy + R * 0.64}`} stroke={ink} strokeWidth={sw + 0.5} fill="none" strokeLinecap="round" />
      ) : mood === "worried" ? (
        <path d={`M ${cx - R * 0.18} ${cy + R * 0.6} q ${R * 0.09} ${-R * 0.06} ${R * 0.18} 0 q ${R * 0.09} ${R * 0.06} ${R * 0.18} 0`} stroke={ink} strokeWidth={sw + 0.5} fill="none" strokeLinecap="round" />
      ) : mood === "neutral" ? (
        <path d={`M ${cx - R * 0.16} ${cy + R * 0.58} L ${cx + R * 0.16} ${cy + R * 0.58}`} stroke={ink} strokeWidth={sw + 0.5} strokeLinecap="round" />
      ) : (
        <path d={`M ${cx - R * 0.2} ${cy + R * 0.5} Q ${cx} ${cy + R * 0.66} ${cx + R * 0.2} ${cy + R * 0.5}`} stroke={ink} strokeWidth={sw + 0.5} fill="none" strokeLinecap="round" />
      )}
      {look.mustache && <Shape d={`M ${cx - R * 0.36} ${cy + R * 0.46} Q ${cx - R * 0.18} ${cy + R * 0.26} ${cx} ${cy + R * 0.37} Q ${cx + R * 0.18} ${cy + R * 0.26} ${cx + R * 0.36} ${cy + R * 0.46} Q ${cx} ${cy + R * 0.42} ${cx - R * 0.36} ${cy + R * 0.46} Z`} fill={look.hair} />}
      <path d={`M ${cx - 3} ${cy + R * 0.2} q 5 6 9 0`} stroke={ink} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.7} />

      {hairFront}
      {(hairStyle === "short" || hairStyle === "bob" || ["bun", "long", "ponytail", "pigtails"].includes(hairStyle)) && !look.headwear && (
        <path d={`M ${cx - R * 0.55} ${cy - R * 0.85} q ${R * 0.3} ${-R * 0.25} ${R * 0.7} ${-R * 0.18}`} stroke="#FFFFFF" strokeWidth={6} opacity={0.28} fill="none" strokeLinecap="round" />
      )}
      {look.greyStreak && <path d={`M ${cx - R * 0.5} ${cy - R * 0.98} Q ${cx - R * 0.1} ${cy - R * 0.85} ${cx + R * 0.3} ${cy - R * 0.98}`} stroke="#D9D6D2" strokeWidth={R * 0.09} fill="none" strokeLinecap="round" />}
      {look.tilak && <path d={`M ${cx} ${cy - R * 0.5} v ${R * 0.22}`} stroke="#E0533D" strokeWidth={6} strokeLinecap="round" />}
      {female && !kid && hairStyle !== "bob" && <circle cx={cx} cy={cy - R * 0.36} r={R * 0.05} fill="#C8574A" />}

      {look.headwear === "cap" && (
        <>
          <Shape d={`M ${cx - R * 1.0} ${cy - R * 0.25} Q ${cx - R * 1.0} ${cy - R * 1.2} ${cx} ${cy - R * 1.15} Q ${cx + R * 1.0} ${cy - R * 1.2} ${cx + R * 1.0} ${cy - R * 0.25} Z`} fill={look.headwearColor ?? palette.primary} shade />
          {look.capBack
            ? <Shape d={`M ${cx + R * 0.2} ${cy - R * 0.55} L ${cx - R * 1.35} ${cy - R * 0.45} Q ${cx - R * 1.4} ${cy - R * 0.28} ${cx - R * 0.85} ${cy - R * 0.3} L ${cx + R * 0.2} ${cy - R * 0.4} Z`} fill={look.headwearColor ?? palette.primary} />
            : <Shape d={`M ${cx - R * 0.2} ${cy - R * 0.3} L ${cx + R * 1.5} ${cy - R * 0.3} Q ${cx + R * 1.5} ${cy - R * 0.12} ${cx + R * 0.9} ${cy - R * 0.12} L ${cx - R * 0.2} ${cy - R * 0.15} Z`} fill={look.headwearColor ?? palette.primary} />}
          <circle cx={cx} cy={cy - R * 1.12} r={R * 0.07} fill={look.headwearColor ?? palette.primary} stroke={ink} strokeWidth={2} />
        </>
      )}
      {look.headwear === "turban" && (
        <>
          <Shape d={`M ${cx - R * 1.04} ${cy - R * 0.12} Q ${cx - R * 1.2} ${cy - R * 1.45} ${cx} ${cy - R * 1.5} Q ${cx + R * 1.2} ${cy - R * 1.45} ${cx + R * 1.04} ${cy - R * 0.12} Q ${cx} ${cy - R * 0.5} ${cx - R * 1.04} ${cy - R * 0.12} Z`} fill={look.headwearColor ?? palette.accent} shade />
          <path d={`M ${cx - R * 0.95} ${cy - R * 0.45} Q ${cx - R * 0.1} ${cy - R * 1.2} ${cx + R * 0.8} ${cy - R * 1.05} M ${cx - R * 0.7} ${cy - R * 0.25} Q ${cx + R * 0.1} ${cy - R * 0.95} ${cx + R * 1.0} ${cy - R * 0.6}`} stroke={ink} strokeWidth={2.5} fill="none" opacity={0.55} />
          <path d={`M ${cx - R * 0.05} ${cy - R * 0.55} L ${cx + R * 0.15} ${cy - R * 1.1}`} stroke={ink} strokeWidth={2.5} opacity={0.4} />
        </>
      )}
      {look.headwear === "chef" && (
        <>
          <Shape d={rrect(cx - R * 0.8, cy - R * 0.95, R * 1.6, R * 0.45, 8)} fill="#FFFFFF" />
          <Shape d={`M ${cx - R * 0.8} ${cy - R * 0.9} Q ${cx - R * 1.2} ${cy - R * 1.6} ${cx - R * 0.45} ${cy - R * 1.65} Q ${cx} ${cy - R * 2.15} ${cx + R * 0.45} ${cy - R * 1.65} Q ${cx + R * 1.2} ${cy - R * 1.6} ${cx + R * 0.8} ${cy - R * 0.9} Z`} fill="#FFFFFF" />
        </>
      )}

      {(() => {
        // inner-end lift: sad/worried raise inner ends; surprised raises both
        const lift = mood === "sad" || mood === "worried" ? R * 0.1 : mood === "angry" ? -R * 0.16 : 0;
        const up = mood === "surprised" || mood === "excited" ? R * 0.08 : 0;
        const y = eyeY - R * 0.25 - up;
        const L = `M ${cx - eyeDX - R * 0.14} ${y} q ${R * 0.14} ${-R * 0.08} ${R * 0.28} ${-lift}`;
        const Rr = `M ${cx + eyeDX + R * 0.14} ${y} q ${-R * 0.14} ${-R * 0.08} ${-R * 0.28} ${-lift}`;
        return <path d={`${L} ${Rr}`} stroke={look.hair} strokeWidth={(female ? 3 : 4.5) * (mood === "angry" ? 1.4 : 1)} strokeLinecap="round" fill="none" />;
      })()}
      {[-1, 1].map((s) => {
        const ex = cx + s * eyeDX;
        if (style === "storybook") return <circle key={s} cx={ex} cy={eyeY} r={R * 0.065} fill={ink} />;
        if (style === "retro") return <g key={s}><circle cx={ex} cy={eyeY} r={R * 0.08} fill={ink} /><circle cx={ex + 2.5} cy={eyeY - 2.5} r={R * 0.025} fill="#FFF" /></g>;
        const k = kid ? 1.2 : 1;
        if (blink > 0.6) return <path key={s} d={`M ${ex - R * 0.09} ${eyeY} q ${R * 0.09} ${R * 0.06} ${R * 0.18} 0`} stroke={ink} strokeWidth={sw + 0.5} fill="none" strokeLinecap="round" />;
        const sq = mood === "sad" ? 0.8 : mood === "angry" ? 0.75 : 1;
        return <g key={s}><ellipse cx={ex} cy={eyeY} rx={R * 0.075 * k} ry={R * 0.11 * k * sq * (1 - blink)} fill={ink} />{blink < 0.3 && <circle cx={ex + 2.5} cy={eyeY - 4} r={R * 0.028 * k} fill="#FFF" />}</g>;
      })}
      {female && [-1, 1].map((s) => <path key={s} d={`M ${cx + s * (eyeDX + R * 0.07)} ${eyeY - R * 0.04} l ${s * R * 0.07} ${-R * 0.05}`} stroke={ink} strokeWidth={2.2} strokeLinecap="round" />)}
      {look.glasses && look.glassesChain && [-1, 1].map((s) => (
        <path key={`ch${s}`} d={`M ${cx + s * (eyeDX + R * 0.24)} ${eyeY} Q ${cx + s * R * 1.05} ${cy + R * 0.9} ${cx + s * R * 0.75} ${cy + R * 1.35}`} stroke="#E7B53C" strokeWidth={2.5} strokeDasharray="2 5" fill="none" />
      ))}
      {look.glasses && (
        <>
          {[-1, 1].map((s) => <circle key={s} cx={cx + s * eyeDX} cy={eyeY} r={R * 0.24} fill="#FFFFFF" fillOpacity={0.15} stroke={ink} strokeWidth={sw} />)}
          <path d={`M ${cx - eyeDX + R * 0.24} ${eyeY} q ${eyeDX - R * 0.24} ${-R * 0.08} ${(eyeDX - R * 0.24) * 2} 0`} stroke={ink} strokeWidth={sw} fill="none" />
        </>
      )}
    </g>
  );

  return (
    <svg viewBox="0 0 400 800" height={height} style={{ overflow: "visible", transform: flip ? "scaleX(-1)" : undefined }}>
      <defs>
        <pattern id={`dots-${uid}`} width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.6" fill={ink} opacity="0.22" /></pattern>
        <pattern id={`print-${uid}`} width={look.print === "stripes" ? 22 : 30} height={look.print === "stripes" ? 400 : 30} patternUnits="userSpaceOnUse">
          {look.print === "dots" && <circle cx="15" cy="15" r="4" fill={look.printColor ?? "#FFFFFF"} opacity="0.85" />}
          {look.print === "stripes" && <rect x="0" y="0" width="8" height="400" fill={look.printColor ?? "#FFFFFF"} opacity="0.7" />}
          {look.print === "checks" && <g opacity="0.55"><rect x="0" y="0" width="30" height="8" fill={look.printColor ?? "#FFFFFF"} /><rect x="0" y="0" width="8" height="30" fill={look.printColor ?? "#FFFFFF"} /></g>}
          {look.print === "buti" && <g fill={look.printColor ?? "#FFFFFF"} opacity="0.9">{[[15, 10], [10, 15], [20, 15], [15, 20]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" />)}</g>}
        </pattern>
        <linearGradient id={`shade-${uid}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.13" />
        </linearGradient>
      </defs>
      <g transform={headDY ? `translate(0 ${headDY})` : undefined}>{hairBack}</g>
      {body}
      {head}
    </svg>
  );
};
