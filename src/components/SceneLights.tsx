import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { DirectionalLight } from "three";
import { LIGHT_ORBIT_RADIUS, LIGHT_ORBIT_SPEED } from "../utils/scene.constants";

const SceneLights = () => {
  const pinkLightRef = useRef<DirectionalLight>(null);
  const blueLightRef = useRef<DirectionalLight>(null);
  const angleRef = useRef(0);

  useFrame((_, delta) => {
    angleRef.current += LIGHT_ORBIT_SPEED * delta;

    const angle = angleRef.current;
    const pinkLight = pinkLightRef.current;
    const blueLight = blueLightRef.current;

    if (pinkLight) {
      pinkLight.position.set(
        Math.cos(angle) * LIGHT_ORBIT_RADIUS,
        100,
        Math.sin(angle) * LIGHT_ORBIT_RADIUS,
      );
    }

    if (blueLight) {
      blueLight.position.set(
        Math.sin(angle) * LIGHT_ORBIT_RADIUS,
        -100,
        Math.cos(angle) * LIGHT_ORBIT_RADIUS,
      );
    }
  });

  return (
    <>
      <ambientLight color="#ffffff" />
      <directionalLight
        color="#ffffff"
        intensity={2}
        position={[0, -300, 0]}
      />
      <directionalLight
        ref={pinkLightRef}
        color="#aa2244"
        intensity={10}
        position={[LIGHT_ORBIT_RADIUS, 100, 0]}
      />
      <directionalLight
        ref={blueLightRef}
        color="#0000ff"
        intensity={10}
        position={[0, -100, LIGHT_ORBIT_RADIUS]}
      />
    </>
  );
};

export default SceneLights;
