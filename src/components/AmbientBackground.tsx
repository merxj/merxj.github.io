import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Vector2 } from "three";
import type { ShaderMaterial } from "three";
import {
  AMBIENT_FRAGMENT_SHADER,
  AMBIENT_VERTEX_SHADER,
} from "../shaders/ambient-background";

const AmbientPlane = () => {
  const materialRef = useRef<ShaderMaterial>(null);
  const { viewport } = useThree();
  const pointerRef = useRef(new Vector2(0, 0));
  const motionRef = useRef(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = (): void => {
      motionRef.current = !mediaQuery.matches;
    };
    const handlePointerMove = (event: PointerEvent): void => {
      pointerRef.current.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        1 - (event.clientY / window.innerHeight) * 2,
      );
    };

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      mediaQuery.removeEventListener("change", updateMotionPreference);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  useFrame((_, delta) => {
    const material = materialRef.current;
    if (!material || document.hidden) return;

    if (motionRef.current) {
      material.uniforms.uTime.value += delta;
    }

    const pointer = material.uniforms.uPointer.value as Vector2;
    pointer.lerp(pointerRef.current, Math.min(delta * 1.8, 1));
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={AMBIENT_VERTEX_SHADER}
        fragmentShader={AMBIENT_FRAGMENT_SHADER}
        uniforms={{
          uTime: { value: 0 },
          uPointer: { value: new Vector2(0, 0) },
        }}
        depthWrite={false}
        depthTest={false}
        toneMapped={false}
      />
    </mesh>
  );
};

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
