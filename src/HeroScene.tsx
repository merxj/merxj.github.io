import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import Scene from "./components/Scene";
import { CAMERA_CONFIG } from "./utils/scene.constants";

const HeroScene = () => {
  const targetX = useRef(0);

  return (
    <Canvas
      camera={CAMERA_CONFIG}
      dpr={[1, 1.5]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
    >
      <Scene targetX={targetX} />
    </Canvas>
  );
};

export default HeroScene;
