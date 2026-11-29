// Word-by-word captions for sujhaavsakha (Roman Hinglish), timed from Whisper.
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import type { Palette2 } from "./palettes2";
import { FPS } from "./anim2";

export type Word2 = { text: string; startMs: number; endMs: number; para: number };

const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9₹]/g, "");

/** Splits words into short caption chunks (max ~4 words, breaks at punctuation). */
export const chunkWords2 = (words: Word2[]) => {
  const chunks: Word2[][] = [];
  let cur: Word2[] = [];
  words.forEach((w, i) => {
    cur.push(w);
    const len = cur.map((x) => x.text).join(" ").length;
    const punct = /[.,!?…:"]$/.test(w.text) || w.text.endsWith("—");
    const nextPara = words[i + 1] && words[i + 1].para !== w.para;
    const lonelyNext = words[i + 1] && (/[.,!?…"]$/.test(words[i + 1].text)) && cur.length < 4 && !nextPara; // avoid a 1-word chunk next
    if (((punct && cur.length >= 2) || cur.length >= 4 || len > 20 || nextPara || i === words.length - 1) && !(lonelyNext && !punct && len < 18)) {
      chunks.push(cur);
      cur = [];
    }
  });
  return chunks;
};

export const Captions2: React.FC<{ words: Word2[]; palette: Palette2; keywords?: string[]; y?: number }> = ({ words, palette, keywords = [], y = 1395 }) => {
  const f = useCurrentFrame();
  const ms = (f / FPS) * 1000;
  const chunks = React.useMemo(() => chunkWords2(words), [words]);
  const kw = keywords.map(clean);
  let ci = -1;
  for (let i = 0; i < chunks.length; i++) if (chunks[i][0].startMs <= ms + 40) ci = i;
  if (ci < 0) return null;
  const chunk = chunks[ci];
  const last = chunk[chunk.length - 1];
  const nextStart = chunks[ci + 1]?.[0].startMs ?? Infinity;
  // hide during long silences (more than 0.9 s after the chunk ends and before the next one)
  if (ms > last.endMs + 900 && ms < nextStart) return null;
  const startF = (chunk[0].startMs / 1000) * FPS;
  const appear = interpolate(f, [startF - 1, startF + 4], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: y, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          transform: `scale(${appear})`,
          background: "rgba(255,253,246,0.94)",
          borderRadius: 34,
          padding: "14px 34px 10px",
          boxShadow: "0 8px 24px rgba(60,40,30,0.18)",
          border: `4px solid ${palette.text}`,
          maxWidth: 940,
          textAlign: "center",
          fontFamily: "'Baloo 2', sans-serif",
          fontWeight: 800,
          fontSize: 74,
          lineHeight: 1.12,
          color: palette.text,
        }}
      >
        {chunk.map((w, i) => {
          const active = ms >= w.startMs - 40 && (ms < (chunk[i + 1]?.startMs ?? w.endMs + 600));
          const isKw = kw.some((k) => k && clean(w.text).startsWith(k));
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                margin: "0 14px",
                padding: isKw ? "0 10px" : 0,
                borderRadius: 14,
                background: isKw ? palette.highlight : "transparent",
                color: active ? palette.accent : palette.text,
                transform: active ? "scale(1.08) translateY(-3px)" : "none",
                opacity: ms >= w.startMs - 40 ? 1 : 0.45,
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
