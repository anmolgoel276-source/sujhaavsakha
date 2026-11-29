// Episode 1 backgrounds. These are rendered ONCE to still PNGs (scripts2/render-bgs2.mjs)
// and used as images in the episode, so heavy SVG filters never flicker between frames.
import React from "react";
import { AbsoluteFill } from "remotion";
import { paletteFor2 } from "../../src2/palettes2";
import { ChaiStall2, Storybook2, INK2 } from "../../backgrounds2/scenes2";
import { ConceptBg2, FONT2 } from "../../src2/props2";

const P = paletteFor2("food");
export const OLD_SIGN = "Chai ₹10";
export const NEW_SIGN = "Ramesh Special Masala Kulhad Chai";

// ---------- cafe across the road ----------
export const Cafe2: React.FC = () => (
  <Storybook2 id="cafe" bg="#EAF2F7" light="#FFFFFF"
    far={<>
      {[[0, 700, 300, 700], [780, 640, 300, 760]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={INK2} strokeWidth={2} opacity={0.8} />)}
      <circle cx={880} cy={260} r={90} fill={P.highlight} opacity={0.7} />
    </>}
    near={<>
      <rect x={120} y={560} width={840} height={860} fill="#2F3A40" stroke={INK2} strokeWidth={4} />
      <rect x={160} y={720} width={760} height={560} rx={10} fill="#FFE9B8" stroke={INK2} strokeWidth={3} />
      {[0, 1, 2].map((i) => <circle key={i} cx={300 + i * 240} cy={800} r={26} fill="#FFF6D6" stroke={INK2} strokeWidth={3} />)}
      <rect x={200} y={600} width={680} height={100} rx={20} fill="#1F2A30" stroke="#F6D365" strokeWidth={5} />
      <text x={540} y={668} textAnchor="middle" fontSize={56} fontWeight={800} fill="#F6D365" fontFamily={FONT2}>BREW &amp; CO. CAFE</text>
      <rect x={640} y={900} width={240} height={160} rx={14} fill="#FFFFFF" stroke={INK2} strokeWidth={3} />
      <text x={760} y={960} textAnchor="middle" fontSize={40} fontWeight={800} fill={P.text} fontFamily={FONT2}>Chai</text>
      <text x={760} y={1025} textAnchor="middle" fontSize={56} fontWeight={800} fill={P.accent} fontFamily={FONT2}>₹60</text>
      <rect y={1420} width={1080} height={500} fill="#E3E6EA" /><rect y={1420} width={1080} height={16} fill="#C9CED4" />
    </>}
  />
);


/** id → component; each becomes backgrounds2/rendered/<id>.png */
export const EP001_BGS: Record<string, React.FC> = {
  "ep001-chai-back-old": () => <ChaiStall2 p={P} sign={OLD_SIGN} layer="back" />,
  "ep001-chai-back-new": () => <ChaiStall2 p={P} sign={NEW_SIGN} layer="back" />,
  "ep001-chai-front": () => <ChaiStall2 p={P} layer="front" />,
  "ep001-cafe": () => <Cafe2 />,
  "ep001-concept": () => <AbsoluteFill><ConceptBg2 palette={P} /></AbsoluteFill>,
};
