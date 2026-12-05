// Episode 2 props (car wash · compromise effect). Thin plum ink, flat shading, Aasmaan palette.
import React from "react";
import { paletteFor2 } from "../../src2/palettes2";

export const P2 = paletteFor2("services");
export const INK = "#5B4A5E";
export const FONT = "'Baloo 2', DejaVu Sans, sans-serif";
const sw = 4;

type XY = { x?: number; y?: number; s?: number; style?: React.CSSProperties };
const Svg: React.FC<{ w: number; h: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ w, h, children, style }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", ...style }}>{children}</svg>
);
const R: React.FC<{ x: number; y: number; w: number; h: number; f: string; rx?: number; o?: number; s?: number }> = ({ x, y, w, h, f, rx = 0, o = 1, s = sw }) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={f} stroke={INK} strokeWidth={s} opacity={o} />
);

// ---------------- Detailing machine (polisher on a trolley) ----------------
export const DetailingMachine2: React.FC<{ covered?: boolean; dust?: number; running?: boolean; loanTag?: boolean; cobweb?: number; swing?: number; width?: number }> = ({ covered = true, dust = 1, running = false, loanTag = true, cobweb = 1, swing = 0, width = 420 }) => (
  <svg width={width} height={width * (560 / 420)} viewBox="0 0 420 560" style={{ overflow: "visible" }}>
    {/* trolley */}
    <R x={60} y={420} w={300} h={26} f="#8E959C" rx={8} />
    {[90, 330].map((x) => <g key={x}><circle cx={x} cy={490} r={34} fill="#3E3A44" stroke={INK} strokeWidth={sw} /><circle cx={x} cy={490} r={12} fill="#C9CED4" /></g>)}
    <R x={80} y={446} w={18} h={44} f="#8E959C" /><R x={322} y={446} w={18} h={44} f="#8E959C" />
    {/* machine body */}
    <R x={90} y={170} w={240} h={250} f="#B9C2CC" rx={26} />
    <R x={120} y={200} w={180} h={90} f="#2F3945" rx={12} />
    <rect x={136} y={214} width={110} height={18} rx={6} fill={running ? "#7CF0A8" : "#4A5562"} />
    {[0, 1, 2].map((i) => <circle key={i} cx={150 + i * 40} cy={262} r={10} fill={["#FF7A59", "#FFD84D", "#3FA7F5"][i]} stroke={INK} strokeWidth={2} />)}
    <text x={210} y={330} textAnchor="middle" fontSize={30} fontWeight={800} fill="#2F3945" fontFamily={FONT}>PRO-DETAIL</text>
    <text x={210} y={360} textAnchor="middle" fontSize={20} fontWeight={600} fill="#4A5562" fontFamily={FONT}>polish · wax · ceramic</text>
    {/* polisher head + coiled cable */}
    <path d="M 330 230 C 400 230 400 120 330 110" stroke={INK} strokeWidth={14} fill="none" />
    <path d="M 330 230 C 400 230 400 120 330 110" stroke="#2F3945" strokeWidth={9} fill="none" />
    <R x={260} y={70} w={120} h={46} f="#FFD84D" rx={20} />
    <ellipse cx={320} cy={128} rx={70} ry={16} fill="#FF7A59" stroke={INK} strokeWidth={sw} />
    {/* bottles */}
    {["WAX", "POLISH", "CERAMIC"].map((t, i) => (
      <g key={t}><R x={100 + i * 76} y={110 - (i % 2) * 14} w={56} h={60 + (i % 2) * 14} f={["#FF7A59", "#3FA7F5", "#FFD84D"][i]} rx={10} s={3} />
        <text x={128 + i * 76} y={150} textAnchor="middle" fontSize={11} fontWeight={800} fill={INK} fontFamily={FONT}>{t}</text></g>
    ))}
    {/* dust cover */}
    {covered && <path d="M 70 150 Q 210 40 350 150 L 370 430 Q 210 460 50 430 Z" fill="#E8EDF2" opacity={0.92} stroke={INK} strokeWidth={3} />}
    {covered && <path d="M 110 200 Q 150 300 120 420 M 250 160 Q 290 300 270 430" stroke={INK} strokeWidth={2} opacity={0.25} fill="none" />}
    {/* dust layer */}
    {dust > 0 && <>
      <path d="M 80 160 Q 210 70 345 160" stroke="#B9A48A" strokeWidth={14} fill="none" opacity={0.45 * dust} strokeLinecap="round" />
      {Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={80 + ((i * 53) % 280)} cy={150 + ((i * 37) % 270)} r={2 + (i % 3)} fill="#B9A48A" opacity={0.5 * dust} />)}
    </>}
    {/* cobweb on the handle corner */}
    {cobweb > 0 && <g opacity={cobweb} stroke={INK} strokeWidth={1.6} fill="none">
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={330} y1={110} x2={330 + Math.cos((i * 22.5 * Math.PI) / 180) * 80} y2={110 - Math.sin((i * 22.5 * Math.PI) / 180) * 80} />)}
      {[25, 45, 65].map((r) => <path key={r} d={`M ${330 + r} 110 Q ${330 + r * 0.8} ${110 - r * 0.6} ${330 + r * 0.38} ${110 - r * 0.92} Q ${330 + r * 0.1} ${110 - r * 0.7} ${330} ${110 - r}`} />)}
    </g>}
    {/* loan tag on a string */}
    {loanTag && <g transform={`rotate(${swing} 110 175)`}>
      <line x1={110} y1={175} x2={60} y2={250} stroke={INK} strokeWidth={3} />
      <g transform="rotate(-8 40 290)">
        <R x={-40} y={240} w={170} h={86} f="#FFFDF6" rx={10} />
        <circle cx={-20} cy={262} r={7} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
        <text x={50} y={278} textAnchor="middle" fontSize={30} fontWeight={800} fill="#D7263D" fontFamily={FONT}>₹2,50,000</text>
        <text x={50} y={312} textAnchor="middle" fontSize={26} fontWeight={800} fill={INK} fontFamily={FONT}>LOAN</text>
      </g>
    </g>}
    {running && [0, 1, 2].map((i) => <path key={i} d={`M ${250 + i * 30} 60 l 10 -26 l 10 26`} stroke="#FFD84D" strokeWidth={6} fill="none" strokeLinecap="round" />)}
  </svg>
);

// ---------------- Rate board (A-frame whiteboard) ----------------
export type Rate = { icon: string; label: string; price: string; star?: boolean; dim?: boolean; tick?: boolean };
export const RATES_TWO: Rate[] = [{ icon: "🚿", label: "WASH", price: "₹300" }, { icon: "✨", label: "FULL DETAILING", price: "₹1500" }];
export const RATES_THREE: Rate[] = [{ icon: "✨", label: "FULL DETAILING", price: "₹1500" }, { icon: "🧽", label: "WASH + INTERIOR", price: "₹700", star: true }, { icon: "🚿", label: "WASH", price: "₹300" }];
export const RateBoard2: React.FC<{ rates: Rate[]; width?: number; ribbon?: boolean }> = ({ rates, width = 520, ribbon = true }) => {
  const rowH = 96, h = 120 + rates.length * rowH;
  return (
    <div style={{ position: "relative", width, fontFamily: FONT }}>
      <svg width={width} height={h + 140} viewBox={`0 0 ${width} ${h + 140}`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={`M 50 ${h - 10} L 20 ${h + 130} M ${width - 50} ${h - 10} L ${width - 20} ${h + 130}`} stroke="#9C6B45" strokeWidth={16} strokeLinecap="round" />
        <path d={`M 50 ${h - 10} L 20 ${h + 130} M ${width - 50} ${h - 10} L ${width - 20} ${h + 130}`} stroke={INK} strokeWidth={2} opacity={0.5} />
      </svg>
      <div style={{ position: "relative", background: "#FFFFFF", border: `10px solid #B07A4F`, outline: `3px solid ${INK}`, borderRadius: 18, padding: "0 0 16px", boxShadow: "0 10px 24px rgba(0,0,0,0.15)" }}>
        <div style={{ background: P2.primary, color: "#FFFFFF", fontWeight: 800, fontSize: 44, textAlign: "center", padding: "8px 0 2px", borderBottom: `3px solid ${INK}` }}>RATE LIST</div>
        {rates.map((r, i) => (
          <div key={i} style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, margin: "12px 18px 0", padding: "10px 16px 4px", borderRadius: 14, background: r.star ? "#FFF3C4" : "#F4F8FB", border: `3px solid ${r.star ? P2.accent : "#D6E2EC"}`, opacity: r.dim ? 0.45 : 1 }}>
            <div style={{ fontSize: 40 }}>{r.icon}</div>
            <div style={{ flex: 1, fontSize: 34, fontWeight: 800, color: P2.text }}>{r.label}</div>
            <div style={{ fontSize: 46, fontWeight: 800, color: r.star ? P2.accent : P2.text }}>{r.price}</div>
            {r.tick && <div style={{ position: "absolute", right: -26, top: -18, fontSize: 52 }}>✅</div>}
            {r.star && ribbon && <div style={{ position: "absolute", left: -30, top: -26, background: P2.accent, color: "#FFFFFF", fontSize: 26, fontWeight: 800, padding: "4px 16px 0", borderRadius: 10, border: `3px solid ${INK}`, transform: "rotate(-8deg)" }}>⭐ SABSE POPULAR</div>}
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------------- Cars (side view) ----------------
export type CarType = "hatch" | "sedan" | "suv" | "maruti";
export const Car2: React.FC<{ type?: CarType; color?: string; width?: number; foam?: boolean; shine?: boolean; plate?: string; flip?: boolean }> = ({ type = "sedan", color = "#E63946", width = 620, foam = false, shine = false, plate = "DL 3C 4821", flip = false }) => {
  const body: Record<CarType, string> = {
    hatch: "M 40 250 L 40 180 Q 50 150 100 140 L 180 132 L 250 70 Q 270 56 300 56 L 450 56 Q 480 56 500 80 L 550 150 L 580 160 Q 600 170 600 200 L 600 250 Z",
    sedan: "M 20 250 L 20 190 Q 30 160 90 150 L 170 142 L 240 80 Q 260 66 300 66 L 430 66 Q 470 66 495 92 L 545 145 L 600 156 Q 630 166 630 200 L 630 250 Z",
    suv: "M 30 260 L 30 160 Q 40 120 90 112 L 140 108 L 180 40 Q 190 26 220 26 L 520 26 Q 560 26 575 60 L 600 120 Q 625 130 625 170 L 625 260 Z",
    maruti: "M 60 250 L 60 170 Q 70 140 110 136 L 170 132 L 220 76 Q 236 62 262 62 L 430 62 Q 456 62 470 84 L 520 150 Q 540 160 540 190 L 540 250 Z",
  };
  const win: Record<CarType, string> = {
    hatch: "M 190 140 L 255 82 L 330 82 L 330 140 Z M 350 140 L 350 82 L 440 82 Q 470 82 485 104 L 510 140 Z",
    sedan: "M 185 146 L 250 92 L 340 92 L 340 146 Z M 360 146 L 360 92 L 430 92 Q 460 92 478 112 L 505 146 Z",
    suv: "M 150 110 L 195 50 L 330 50 L 330 110 Z M 350 110 L 350 50 L 515 50 Q 545 50 558 78 L 575 110 Z",
    maruti: "M 180 134 L 232 86 L 320 86 L 320 134 Z M 340 134 L 340 86 L 425 86 Q 448 86 460 104 L 480 134 Z",
  };
  const wheels: Record<CarType, [number, number]> = { hatch: [150, 500], sedan: [150, 510], suv: [160, 500], maruti: [160, 450] };
  const vw = type === "suv" ? 660 : 660;
  return (
    <svg width={width} height={width * (330 / vw)} viewBox={`0 0 ${vw} 330`} style={{ overflow: "visible", transform: flip ? "scaleX(-1)" : undefined }}>
      <ellipse cx={330} cy={300} rx={300} ry={18} fill="rgba(40,50,70,0.18)" />
      <path d={body[type]} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={win[type]} fill="#CFEAF7" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M 40 205 L 620 205`} stroke="#FFFFFF" strokeWidth={6} opacity={0.35} />
      <rect x={type === "maruti" ? 500 : 585} y={180} width={34} height={18} rx={6} fill="#FFF3C4" stroke={INK} strokeWidth={3} />
      <rect x={type === "maruti" ? 64 : 26} y={186} width={26} height={16} rx={5} fill="#FF7A59" stroke={INK} strokeWidth={3} />
      <rect x={type === "maruti" ? 248 : 280} y={224} width={110} height={28} rx={5} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
      <text x={type === "maruti" ? 303 : 335} y={245} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK} fontFamily={FONT} transform={flip ? `scale(-1 1) translate(${-2 * (type === "maruti" ? 303 : 335)} 0)` : undefined}>{plate}</text>
      {wheels[type].map((cx) => <g key={cx}><circle cx={cx} cy={252} r={52} fill="#2F2B33" stroke={INK} strokeWidth={5} /><circle cx={cx} cy={252} r={24} fill="#C9CED4" stroke={INK} strokeWidth={3} />{[0, 72, 144, 216, 288].map((a) => <line key={a} x1={cx} y1={252} x2={cx + Math.cos((a * Math.PI) / 180) * 20} y2={252 + Math.sin((a * Math.PI) / 180) * 20} stroke="#8E959C" strokeWidth={4} />)}</g>)}
      {shine && [[120, 120], [420, 70], [560, 170]].map(([x, y], i) => <path key={i} d={`M ${x} ${y - 22} L ${x + 6} ${y - 6} L ${x + 22} ${y} L ${x + 6} ${y + 6} L ${x} ${y + 22} L ${x - 6} ${y + 6} L ${x - 22} ${y} L ${x - 6} ${y - 6} Z`} fill="#FFFFFF" stroke={INK} strokeWidth={2} />)}
      {foam && Array.from({ length: 18 }).map((_, i) => { const x = 60 + ((i * 97) % 540), y = 60 + ((i * 53) % 150), r = 18 + (i % 4) * 7; return <g key={i}><circle cx={x} cy={y} r={r} fill="#FFFFFF" stroke="#9FD3F0" strokeWidth={2} opacity={0.95} /><circle cx={x - r / 3} cy={y - r / 3} r={r / 4} fill="#FFFFFF" /></g>; })}
    </svg>
  );
};

/** Grid of small car icons (for "30 mein se 27"). */
export const CarGrid2: React.FC<{ total?: number; grey?: number; shown?: number }> = ({ total = 30, grey = 27, shown = 30 }) => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 130px)", gap: 14 }}>
    {Array.from({ length: total }).map((_, i) => {
      const isGold = i >= grey;
      return (
        <div key={i} style={{ opacity: i < shown ? 1 : 0, background: "#FFFFFF", borderRadius: 16, border: `3px solid ${isGold ? "#E8B400" : "#C9D3DD"}`, padding: "6px 4px 0", textAlign: "center" }}>
          <Car2 type={(["hatch", "sedan", "suv", "maruti"] as CarType[])[i % 4]} color={isGold ? "#FFD84D" : "#B8C2CC"} width={112} plate="" />
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 20, color: isGold ? "#B58800" : "#7A8794" }}>{isGold ? "₹1500" : "₹300"}</div>
        </div>
      );
    })}
  </div>
);

// ---------------- Phone with SMS ----------------
export const PhoneSMS2: React.FC<{ text: string; ok?: boolean; scale?: number }> = ({ text, ok = false, scale = 1 }) => (
  <div style={{ width: 300 * scale, height: 560 * scale, background: "#2F3945", borderRadius: 44 * scale, border: `5px solid ${INK}`, padding: 18 * scale, boxShadow: "0 12px 30px rgba(0,0,0,0.25)" }}>
    <div style={{ width: "100%", height: "100%", background: "#EAF6FF", borderRadius: 30 * scale, padding: 18 * scale, fontFamily: FONT, boxSizing: "border-box" }}>
      <div style={{ fontSize: 20 * scale, fontWeight: 800, color: "#7A8794" }}>BANK · SMS</div>
      <div style={{ marginTop: 16 * scale, background: ok ? "#DFF6E6" : "#FFE3DC", border: `3px solid ${ok ? "#2E9E6E" : "#D7263D"}`, borderRadius: 18 * scale, padding: `${12 * scale}px ${14 * scale}px ${6 * scale}px`, fontSize: 30 * scale, fontWeight: 800, color: ok ? "#1E6B47" : "#9E1B2B", lineHeight: 1.15 }}>{text}</div>
      <div style={{ marginTop: 14 * scale, fontSize: 18 * scale, color: "#7A8794" }}>Machine loan · A/C ••4821</div>
    </div>
  </div>
);

// ---------------- Wall calendar ----------------
export const Calendar2: React.FC<{ month: string; state: "due" | "paid"; width?: number }> = ({ month, state, width = 300 }) => (
  <div style={{ width, background: "#FFFFFF", border: `4px solid ${INK}`, borderRadius: 12, fontFamily: FONT, boxShadow: "0 8px 18px rgba(0,0,0,0.15)" }}>
    <div style={{ background: "#D7263D", color: "#FFF", fontWeight: 800, fontSize: 32, textAlign: "center", padding: "4px 0 0", borderRadius: "8px 8px 0 0" }}>{month}</div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", padding: 10, gap: 4 }}>
      {Array.from({ length: 28 }).map((_, i) => (
        <div key={i} style={{ position: "relative", textAlign: "center", fontSize: 18, fontWeight: 600, color: "#5B6672", height: 28 }}>
          {i + 1}
          {i === 4 && <div style={{ position: "absolute", left: -6, top: -8, width: 40, height: 40, borderRadius: "50%", border: `4px solid ${state === "due" ? "#D7263D" : "#2E9E6E"}` }} />}
          {i === 4 && state === "paid" && <div style={{ position: "absolute", left: 8, top: -16, fontSize: 30 }}>✔</div>}
        </div>
      ))}
    </div>
    <div style={{ textAlign: "center", fontWeight: 800, fontSize: 24, color: state === "due" ? "#D7263D" : "#2E9E6E", paddingBottom: 6 }}>{state === "due" ? "KISHT ₹7,850" : "KISHT PAID ✔"}</div>
  </div>
);

// ---------------- Steel thaali ----------------
export const Thaali2: React.FC<{ width?: number }> = ({ width = 360 }) => (
  <Svg w={width} h={width * 0.45}>
    <g transform={`scale(${width / 360})`}>
      <ellipse cx={180} cy={90} rx={170} ry={70} fill="#D5DADF" stroke={INK} strokeWidth={4} />
      <ellipse cx={180} cy={86} rx={150} ry={58} fill="#E9EDF0" />
      {[[100, 70, "#F2B33D"], [170, 52, "#C0392B"], [240, 70, "#7CB342"]].map(([x, y, c], i) => <g key={i}><ellipse cx={x as number} cy={y as number} rx={34} ry={16} fill="#BFC6CC" stroke={INK} strokeWidth={3} /><ellipse cx={x as number} cy={(y as number) - 2} rx={28} ry={11} fill={c as string} /></g>)}
      <ellipse cx={130} cy={112} rx={46} ry={20} fill="#F6F0DE" stroke={INK} strokeWidth={2} />
      <path d="M 200 104 q 30 -14 66 0 q -30 22 -66 0 Z" fill="#E6C17A" stroke={INK} strokeWidth={2} />
      <circle cx={280} cy={110} r={14} fill="#F6E7B4" stroke={INK} strokeWidth={2} />
      <circle cx={88} cy={110} r={8} fill="#E57373" /><circle cx={100} cy={118} r={6} fill="#C5E1A5" />
    </g>
  </Svg>
);

// ---------------- Charpai (front piece, so a character looks seated behind it) ----------------
export const Charpai2: React.FC<{ width?: number; plank?: boolean }> = ({ width = 640, plank = false }) => (
  <Svg w={width} h={220}>
    <R x={0} y={40} w={width} h={30} f="#B07A4F" rx={8} />
    {Array.from({ length: Math.floor(width / 26) }).map((_, i) => <line key={i} x1={14 + i * 26} y1={44} x2={14 + i * 26 + 20} y2={66} stroke="#E8D4A8" strokeWidth={4} />)}
    <R x={20} y={70} w={26} h={150} f="#9C6B45" /><R x={width - 46} y={70} w={26} h={150} f="#9C6B45" />
    {plank && <><R x={width * 0.25} y={-8} w={width * 0.5} h={22} f="#C98F5E" rx={4} /></>}
  </Svg>
);

// ---------------- Balance scale ----------------
export const Balance2: React.FC<{ stage: "two" | "three"; width?: number }> = ({ stage, width = 760 }) => {
  const tilt = stage === "two" ? 12 : 0;
  const pan = (x: number, y: number, label: string, tag: string, tagColor: string, glow = false) => (
    <g>
      <line x1={x} y1={y} x2={x - 70} y2={y + 120} stroke={INK} strokeWidth={3} /><line x1={x} y1={y} x2={x + 70} y2={y + 120} stroke={INK} strokeWidth={3} />
      <path d={`M ${x - 90} ${y + 120} Q ${x} ${y + 170} ${x + 90} ${y + 120} Z`} fill={glow ? "#FFE680" : "#E2B44E"} stroke={INK} strokeWidth={4} />
      <rect x={x - 70} y={y + 62} width={140} height={62} rx={14} fill="#FFFDF6" stroke={INK} strokeWidth={4} />
      <text x={x} y={y + 108} textAnchor="middle" fontSize={44} fontWeight={800} fill={INK} fontFamily={FONT}>{label}</text>
      <g transform={`translate(${x} ${y + 200})`}><rect x={-120} y={0} width={240} height={56} rx={28} fill={tagColor} stroke={INK} strokeWidth={3} /><text x={0} y={38} textAnchor="middle" fontSize={30} fontWeight={800} fill="#FFFFFF" fontFamily={FONT}>{tag}</text></g>
    </g>
  );
  return (
    <Svg w={width} h={640}>
      <g transform={`scale(${width / 760})`}>
        <rect x={350} y={120} width={60} height={420} rx={10} fill="#E2B44E" stroke={INK} strokeWidth={4} />
        <path d="M 260 560 L 500 560 L 460 520 L 300 520 Z" fill="#C9962F" stroke={INK} strokeWidth={4} />
        <circle cx={380} cy={110} r={26} fill="#E2B44E" stroke={INK} strokeWidth={4} />
        <g transform={`rotate(${tilt} 380 110)`}>
          <rect x={90} y={100} width={580} height={20} rx={10} fill="#E2B44E" stroke={INK} strokeWidth={4} />
          {pan(120, 110, "₹300", "Sasta 😬", "#7A8794")}
          {pan(640, 110, "₹1500", "Faltu kharcha 😵", "#D7263D")}
        </g>
        {stage === "three" && pan(380, 150, "₹700", "Samajhdaari 😎", "#2E9E6E", true)}
      </g>
    </Svg>
  );
};

// ---------------- Cameras + bars ----------------
export const Camera2: React.FC<{ kind: "basic" | "mid" | "pro"; width?: number }> = ({ kind, width = 220 }) => {
  const c = kind === "basic" ? "#2F3945" : kind === "mid" ? "#B9C2CC" : "#E8B400";
  return (
    <Svg w={width} h={width * 0.75}>
      <g transform={`scale(${width / 220})`}>
        <R x={20} y={40} w={180} h={110} f={c} rx={16} />
        <R x={40} y={22} w={60} h={24} f={c} rx={6} />
        <circle cx={110} cy={95} r={kind === "pro" ? 46 : 38} fill="#3E3A44" stroke={INK} strokeWidth={4} />
        <circle cx={110} cy={95} r={kind === "pro" ? 30 : 24} fill="#7FB3D5" stroke={INK} strokeWidth={3} />
        <circle cx={100} cy={85} r={7} fill="#FFFFFF" opacity={0.8} />
        {kind === "pro" && <R x={150} y={60} w={70} h={70} f="#3E3A44" rx={10} />}
        <circle cx={175} cy={55} r={8} fill="#FF7A59" stroke={INK} strokeWidth={2} />
      </g>
    </Svg>
  );
};

/** The loan tag on its own (same coordinate space as DetailingMachine2), so only this small piece animates. */
export const LoanTag2: React.FC<{ swing?: number; width?: number }> = ({ swing = 0, width = 420 }) => (
  <svg width={width} height={width * (560 / 420)} viewBox="0 0 420 560" style={{ overflow: "visible" }}>
    <g transform={`rotate(${swing} 110 175)`}>
      <line x1={110} y1={175} x2={60} y2={250} stroke={INK} strokeWidth={3} />
      <g transform="rotate(-8 40 290)">
        <rect x={-40} y={240} width={170} height={86} rx={10} fill="#FFFDF6" stroke={INK} strokeWidth={4} />
        <circle cx={-20} cy={262} r={7} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
        <text x={50} y={278} textAnchor="middle" fontSize={30} fontWeight={800} fill="#D7263D" fontFamily={FONT}>₹2,50,000</text>
        <text x={50} y={312} textAnchor="middle" fontSize={26} fontWeight={800} fill={INK} fontFamily={FONT}>LOAN</text>
      </g>
    </g>
  </svg>
);
