import React from "react";
import { AbsoluteFill } from "remotion";
import "@fontsource/baloo-2/800.css";
import { Person2 } from "../../characters2/Person2";
import { castLook2 } from "../../characters2/cast2";
import { paletteFor2 } from "../../src2/palettes2";
const P = paletteFor2("services");
export const CastCheck2: React.FC = () => {
  const b = castLook2("carwash", P);
  const variants = [
    { l: { ...b }, mood: "worried" as const, t: "Bunty · hose" },
    { l: { ...b, prop: "spray" as const }, mood: "happy" as const, t: "spray gun" },
    { l: { ...b, capBack: true, prop: "none" as const, leftProp: "cloth" as const }, mood: "tired" as never, t: "night, cap back" },
    { l: { ...b, prop: "marker" as const }, mood: "excited" as const, t: "marker" },
    { l: { ...b, prop: "vacuum" as const }, mood: "happy" as const, t: "vacuum" },
    { l: castLook2("chhotu", P), mood: "neutral" as const, t: "Chhotu" },
    { l: { ...castLook2("office-man", P), prop: "key" as const }, mood: "surprised" as const, t: "Rohan · key" },
  ];
  return (
    <AbsoluteFill style={{ background: P.bg, flexDirection: "row", alignItems: "flex-end", justifyContent: "space-around", padding: 30, fontFamily: "'Baloo 2'" }}>
      {variants.map((v, i) => (
        <div key={i} style={{ textAlign: "center" }}>
          <Person2 look={v.l} palette={P} height={520} mood={v.mood === ("tired" as never) ? "sad" : v.mood} />
          <div style={{ fontSize: 26, fontWeight: 800, color: P.text }}>{v.t}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
