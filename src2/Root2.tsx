import { Composition, AbsoluteFill } from "remotion";
import { WIDTH2, HEIGHT2, FPS2 } from "./config2";

// Placeholder test reel. Real episodes from /episodes2 get registered here.
const Test2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0F3D3E", justifyContent: "center", alignItems: "center" }}>
    <div style={{ color: "#F2C14E", fontSize: 110, fontWeight: 800, fontFamily: "sans-serif" }}>sujhaavsakha</div>
  </AbsoluteFill>
);

export const Root2: React.FC = () => (
  <Composition id="Test2" component={Test2} durationInFrames={FPS2 * 2} fps={FPS2} width={WIDTH2} height={HEIGHT2} />
);
