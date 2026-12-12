import { Canvas } from "@react-three/fiber";
import AmbientPlane from "./AmbientPlane";

const AmbientBackground = () => (
  <Canvas
    orthographic
    camera={{ position: [0, 0, 1], zoom: 1 }}
    dpr={[1, 1.25]}
    gl={{
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    }}
    style={{ width: "100%", height: "100%" }}
  >
    <AmbientPlane />
  </Canvas>
);

export default AmbientBackground;
