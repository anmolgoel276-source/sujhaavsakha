// Small animation helpers shared by all sujhaavsakha episodes.
import { interpolate, spring, Easing } from "remotion";

export const FPS = 30;
export const msToF = (ms: number) => Math.round((ms / 1000) * FPS);

/** 0→1 springy pop starting at frame `at`. */
export const pop = (f: number, at: number, damping = 12) =>
  f < at ? 0 : spring({ frame: f - at, fps: FPS, config: { damping, stiffness: 160, mass: 0.6 } });

/** 0→1 linear fade between frames. */
export const fade = (f: number, at: number, dur = 8) =>
  interpolate(f, [at, at + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** Smooth 0→1 ease between frames. */
export const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });

/** Gentle idle bob in px. */
export const bob = (f: number, amp = 6, speed = 0.12, phase = 0) => Math.sin(f * speed + phase) * amp;

/** Natural blink: returns 0..1 eyelid closure, about every 3–4 s, offset per character. */
export const blinkAt = (f: number, seed = 0) => {
  const period = 100 + (seed % 5) * 9;
  const k = (f + seed * 37) % period;
  return k < 2 ? 0.7 : k < 4 ? 1 : k < 6 ? 0.5 : 0;
};

/** Count up a number between frames. */
export const countUp = (f: number, a: number, b: number, from: number, to: number) =>
  Math.round(interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }));
