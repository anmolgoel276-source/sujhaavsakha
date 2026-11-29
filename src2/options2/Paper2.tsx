// Subtle paper-grain overlay for the nostalgic look.
export const Paper2: React.FC<{ opacity?: number }> = ({ opacity = 0.14 }) => (
  <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity, mixBlendMode: "multiply", pointerEvents: "none" }}>
    <filter id="grain2"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.3  0 0 0 0.9 0" /></filter>
    <rect width="100%" height="100%" filter="url(#grain2)" />
  </svg>
);
