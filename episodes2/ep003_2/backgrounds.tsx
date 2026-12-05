// Episode 3 backgrounds — rendered ONCE to PNG (node scripts2/render-bgs2.mjs ep003).
import React from "react";
import { AbsoluteFill } from "remotion";
import "@fontsource/baloo-2/800.css";
import { Storybook2, INK2 } from "../../backgrounds2/scenes2";
import { P3, FONT } from "./props";

const W = 1080, H = 1920;
const B: React.FC<{ x: number; y: number; w: number; h: number; f: string; rx?: number; o?: number; s?: number }> = ({ x, y, w, h, f, rx = 0, o = 1, s = 3 }) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={f} stroke={INK2} strokeWidth={s} opacity={o} />;
const T: React.FC<{ x: number; y: number; size: number; fill: string; children: React.ReactNode; anchor?: "middle" | "start" }> = ({ x, y, size, fill, children, anchor = "middle" }) => <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={800} fill={fill} fontFamily={FONT}>{children}</text>;

/** Tuition room (day / night / parent-meet). */
export const TuitionRoom3: React.FC<{ mode: "day" | "night" | "meet" }> = ({ mode }) => {
  const night = mode === "night";
  return (
    <Storybook2 id={`tuition-${mode}`} bg={night ? "#2C3A3A" : "#F3EFE2"} light={night ? "#FFD9A0" : "#FFFFFF"}
      far={<>
        <rect width={W} height={1380} fill={night ? "#3A4646" : "#EFE7CF"} />
        <rect y={1060} width={W} height={320} fill={night ? "#334040" : "#E3D8BC"} />
        {/* window with grill */}
        <B x={760} y={330} w={260} h={330} f={night ? "#1E2A44" : "#CFEAF7"} rx={6} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={790 + i * 60} y1={330} x2={790 + i * 60} y2={660} stroke={INK2} strokeWidth={4} />)}
        {night ? <circle cx={940} cy={400} r={30} fill="#F4F1DE" /> : <path d="M 760 660 L 560 1380 L 1080 1380 L 1020 660 Z" fill="#FFF7D6" opacity={0.35} />}
        {/* wall clock + calendar + temple picture */}
        <circle cx={640} cy={300} r={48} fill="#FFFFFF" stroke={INK2} strokeWidth={4} />
        <path d={night ? "M 640 300 L 640 262 M 640 300 L 642 264" : "M 640 300 L 640 270 M 640 300 L 662 312"} stroke={INK2} strokeWidth={5} strokeLinecap="round" />
        <B x={480} y={380} w={130} h={170} f="#FFFFFF" rx={4} /><B x={490} y={390} w={110} h={70} f="#F2B33D" s={2} /><circle cx={545} cy={425} r={18} fill="#E57373" />
        {/* shelf with NCERT books + globe, almirah */}
        <B x={60} y={1000} w={220} h={14} f="#9C6B45" />
        {Array.from({ length: 8 }).map((_, i) => <B key={i} x={70 + i * 24} y={920 + (i % 3) * 6} w={20} h={80 - (i % 3) * 6} f={["#3DBE8B", "#FF9F45", "#7B9CFF", "#FFE45E", "#E57373"][i % 5]} s={2} />)}
        <circle cx={250} cy={960} r={34} fill="#7FB3D5" stroke={INK2} strokeWidth={3} /><path d="M 250 994 L 250 1000" stroke={INK2} strokeWidth={4} />
        <B x={840} y={760} w={190} h={300} f="#AEB6BD" rx={6} /><line x1={935} y1={770} x2={935} y2={1050} stroke={INK2} strokeWidth={3} />
        {/* money plant */}
        <path d="M 330 1060 L 345 980 L 405 980 L 420 1060 Z" fill="#FF9F45" stroke={INK2} strokeWidth={3} />
        {[[350, 940], [380, 910], [410, 950], [370, 960]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={22} ry={14} fill="#6CC48E" stroke={INK2} strokeWidth={2} />)}
      </>}
      near={<>
        {/* ceiling fan */}
        <line x1={540} y1={0} x2={540} y2={110} stroke={INK2} strokeWidth={6} />
        <ellipse cx={540} cy={120} rx={40} ry={16} fill="#8E959C" stroke={INK2} strokeWidth={3} />
        <path d="M 500 118 L 300 100 L 300 128 Z M 580 118 L 780 100 L 780 128 Z" fill="#B9C2CC" stroke={INK2} strokeWidth={3} />
        {/* blackboard */}
        <B x={70} y={300} w={380} h={300} f="#2F4A3A" rx={10} s={6} />
        <B x={70} y={600} w={380} h={18} f="#9C6B45" />
        <T x={260} y={380} size={46} fill="#F4F1DE">¾ + ½ = ?</T>
        <T x={260} y={450} size={38} fill="#F4F1DE">LCM (4, 6) = 12</T>
        <T x={260} y={530} size={34} fill="#FFE45E">✓ Practice: 20 sawaal</T>
        <B x={100} y={590} w={50} h={14} f="#FFFFFF" rx={3} s={2} />
        {/* floor */}
        <rect y={1380} width={W} height={540} fill={night ? "#4A3F36" : "#D9C4A0"} />
        {/* durrie */}
        <B x={60} y={1440} w={960} h={260} f={night ? "#6A3B3B" : "#C0392B"} rx={10} o={0.85} />
        {[0, 1, 2].map((i) => <rect key={i} x={60} y={1470 + i * 80} width={960} height={14} fill="#F2B33D" opacity={0.7} />)}
        {/* chappals at the door */}
        {mode !== "night" && Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={120 + i * 52} cy={1800} rx={20} ry={9} fill={["#2F4A7A", "#E63946", "#3DBE8B", "#FF9F45", "#7B9CFF", "#2F2B33"][i]} stroke={INK2} strokeWidth={2} />)}
        {mode === "night" && <>
          {/* study table with tall copy pile, lamp, chai */}
          <B x={420} y={1180} w={560} h={36} f="#9C6B45" rx={6} />
          <B x={450} y={1216} w={26} h={200} f="#7A5638" /><B x={924} y={1216} w={26} h={200} f="#7A5638" />
          {Array.from({ length: 12 }).map((_, i) => <B key={i} x={560 + (i % 2) * 6} y={1170 - i * 22} w={200} h={22} f={["#7B9CFF", "#3DBE8B", "#FFE45E", "#FF9F45"][i % 4]} rx={3} s={2} />)}
          <path d="M 860 1180 L 870 1040" stroke={INK2} strokeWidth={6} /><path d="M 820 1050 L 900 1050 L 880 990 L 840 990 Z" fill="#FFD23F" stroke={INK2} strokeWidth={3} />
          <ellipse cx={860} cy={1110} rx={120} ry={80} fill="#FFE9A8" opacity={0.25} />
          <path d="M 480 1180 L 486 1140 L 524 1140 L 530 1180 Z" fill="#FFFDF6" stroke={INK2} strokeWidth={3} />
          {[0, 1].map((i) => <path key={i} d={`M ${496 + i * 14} 1130 q 8 -16 0 -32`} stroke="#C9CED4" strokeWidth={4} fill="none" />)}
        </>}
        {mode === "meet" && <>
          {/* table with two notebooks space + parents' chairs */}
          <B x={300} y={1180} w={480} h={30} f="#9C6B45" rx={6} /><B x={320} y={1210} w={22} h={190} f="#7A5638" /><B x={740} y={1210} w={22} h={190} f="#7A5638" />
          {[120, 860].map((x) => <g key={x}><B x={x} y={1240} w={110} h={18} f="#3DBE8B" rx={4} /><B x={x + 6} y={1120} w={98} h={120} f="#3DBE8B" rx={10} /><B x={x + 8} y={1258} w={12} h={140} f="#3DBE8B" /><B x={x + 90} y={1258} w={12} h={140} f="#3DBE8B" /></g>)}
        </>}
      </>}
    />
  );
};

/** Home gate with nameplate. */
export const HomeGate3: React.FC = () => (
  <Storybook2 id="home-gate" bg={P3.bg} light="#FFFFFF"
    far={<>
      <circle cx={880} cy={250} r={90} fill={P3.highlight} opacity={0.8} />
      {[[0, 700, 300, 700, "#F4D6C6"], [760, 640, 320, 760, "#D9EAF5"]].map(([x, y, w, h, c], i) => <B key={i} x={x as number} y={y as number} w={w as number} h={h as number} f={c as string} s={2} />)}
      <rect x={110} y={420} width={16} height={720} fill="#7A8794" /><circle cx={118} cy={420} r={26} fill="#FFF3C4" stroke={INK2} strokeWidth={3} />
    </>}
    near={<>
      {/* house front */}
      <B x={220} y={520} w={640} h={880} f="#FFF4DC" />
      <path d="M 190 520 L 540 380 L 890 520 Z" fill="#C0392B" stroke={INK2} strokeWidth={4} />
      <B x={430} y={900} w={220} h={500} f="#8E6240" rx={6} /><circle cx={620} cy={1150} r={10} fill="#FFD23F" />
      <B x={270} y={640} w={130} h={150} f="#CFEAF7" rx={6} /><B x={680} y={640} w={130} h={150} f="#CFEAF7" rx={6} />
      {/* nameplate */}
      <B x={300} y={820} w={480} h={64} f="#FFFDF6" rx={10} />
      <T x={540} y={862} size={30} fill={P3.text}>Sangeeta Sharma — Tuition Classes · 6–10</T>
      {/* bougainvillea */}
      {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={200 + (i * 37) % 160} cy={540 + (i * 53) % 220} r={16} fill={i % 3 ? "#E83E8C" : "#6CC48E"} stroke={INK2} strokeWidth={1.5} />)}
      {/* green iron gate (open) */}
      <B x={220} y={1180} w={190} h={240} f="none" s={6} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={240 + i * 30} y1={1180} x2={240 + i * 30} y2={1420} stroke="#2E7D5B" strokeWidth={8} />)}
      <B x={670} y={1180} w={190} h={240} f="none" s={6} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={690 + i * 30} y1={1180} x2={690 + i * 30} y2={1420} stroke="#2E7D5B" strokeWidth={8} />)}
      {/* scooty */}
      <g transform="translate(870 1250)"><path d="M 0 120 L 20 40 Q 40 10 90 10 L 140 10 L 160 120 Z" fill="#3FA7F5" stroke={INK2} strokeWidth={3} />{[30, 150].map((x) => <circle key={x} cx={x} cy={130} r={26} fill="#2F2B33" />)}</g>
      <rect y={1420} width={W} height={500} fill="#D9D2C4" /><rect y={1420} width={W} height={14} fill="#C4BBAA" />
    </>}
  />
);

/** Big coaching centre across the road (fictional brand). */
export const BigCoaching3: React.FC = () => (
  <Storybook2 id="big-coaching" bg="#EAF3FF" light="#FFFFFF"
    far={<><circle cx={180} cy={260} r={90} fill={P3.highlight} opacity={0.7} /></>}
    near={<>
      <B x={80} y={420} w={920} h={1000} f="#DDE6F0" />
      {Array.from({ length: 3 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => <B key={`${r}${c}`} x={120 + c * 220} y={700 + r * 160} w={180} h={120} f="#BFD9F2" rx={6} s={2} />))}
      <B x={100} y={450} w={880} h={200} f="#1F3B73" rx={14} />
      <T x={540} y={540} size={78} fill="#FFD23F">TOPPERS ACADEMY</T>
      <T x={540} y={610} size={40} fill="#FFFFFF">Fees ₹4,000 / month</T>
      {/* LED ticker */}
      <B x={200} y={1200} w={680} h={80} f="#111A2E" rx={8} />
      <T x={540} y={1253} size={34} fill="#7CF0A8">WEEKLY TEST RESULTS · 18/25 · 22/25 · 20/25</T>
      <B x={420} y={1290} w={240} h={130} f="#8FB3D9" rx={6} />
      <rect y={1420} width={W} height={500} fill="#D3D9E2" /><rect y={1420} width={W} height={14} fill="#BCC4CF" />
    </>}
  />
);

/** Locksmith street stall. */
export const Locksmith3: React.FC = () => (
  <Storybook2 id="locksmith-street" bg="#F4EFE6" light="#FFF3D6"
    far={<><circle cx={880} cy={260} r={90} fill={P3.highlight} opacity={0.7} />
      {[[0, 640, 360, 760, "#E9D8C4"], [360, 700, 360, 700, "#D7E4DA"], [720, 620, 360, 780, "#EADBE6"]].map(([x, y, w, h, c], i) => <B key={i} x={x as number} y={y as number} w={w as number} h={h as number} f={c as string} s={2} />)}
    </>}
    near={<>
      {/* house door with big padlock */}
      <B x={620} y={760} w={320} h={660} f="#8E6240" rx={8} />
      <B x={760} y={1060} w={60} h={80} f="#C9A227" rx={10} /><path d="M 770 1060 Q 790 1010 810 1060" stroke="#8E959C" strokeWidth={10} fill="none" />
      {/* stall: key board + machine */}
      <B x={60} y={760} w={420} h={300} f="#FFF4DC" rx={10} />
      <T x={270} y={810} size={40} fill={P3.text}>CHAABI · TAALA</T>
      {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 8 }).map((_, c) => <path key={`${r}${c}`} d={`M ${100 + c * 46} ${840 + r * 50} l 0 30 l 8 0 l 0 -10 l 6 0`} stroke="#C9A227" strokeWidth={6} fill="none" />))}
      <B x={80} y={1120} w={380} h={40} f="#9C6B45" rx={6} />
      <B x={140} y={1050} w={140} h={70} f="#3E3A44" rx={8} /><circle cx={300} cy={1080} r={30} fill="#8E959C" stroke={INK2} strokeWidth={3} />
      <rect y={1420} width={W} height={500} fill="#D8CDBD" /><rect y={1420} width={W} height={14} fill="#C2B6A4" />
    </>}
  />
);

/** Concept background (education green). */
export const ConceptEdu3: React.FC = () => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <defs>
        <radialGradient id="c3g" cx="0.5" cy="0.4" r="0.9"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor={P3.bg} /></radialGradient>
        <pattern id="c3lines" width="1080" height="56" patternUnits="userSpaceOnUse"><line x1="0" y1="55" x2="1080" y2="55" stroke="#CFE9D9" strokeWidth="2" /></pattern>
      </defs>
      <rect width={W} height={H} fill="url(#c3g)" />
      <rect width={W} height={H} fill="url(#c3lines)" />
      <line x1={120} y1={0} x2={120} y2={H} stroke="#F2B8B8" strokeWidth={3} />
      {[[160, 330, 100, P3.highlight], [960, 560, 130, P3.accent], [140, 1300, 120, P3.primary], [940, 1520, 90, P3.highlight]].map(([x, y, r, c], i) => <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={c as string} opacity={0.18} />)}
    </svg>
  </AbsoluteFill>
);

export const EP003_BGS: Record<string, React.FC> = {
  "ep003-tuition-day": () => <TuitionRoom3 mode="day" />,
  "ep003-tuition-night": () => <TuitionRoom3 mode="night" />,
  "ep003-parent-meet": () => <TuitionRoom3 mode="meet" />,
  "ep003-home-gate": () => <HomeGate3 />,
  "ep003-big-coaching": () => <BigCoaching3 />,
  "ep003-locksmith": () => <Locksmith3 />,
  "ep003-concept": () => <ConceptEdu3 />,
};
