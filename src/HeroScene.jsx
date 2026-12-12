import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import { MathUtils } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const MODEL_URL = `${import.meta.env.BASE_URL}model/scene.gltf`;

function Model({ targetX }) {
  const gltf = useLoader(GLTFLoader, MODEL_URL);
  const model = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  const modelRef = useRef(null);
  const { gl, invalidate } = useThree();

  useEffect(() => {
    const canvas = gl.domElement;
    const onMove = (event) => {
      const bounds = canvas.getBoundingClientRect();
      targetX.current = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      invalidate();
    };
    const onLeave = () => {
      targetX.current = 0;
      invalidate();
    };

    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [gl, invalidate, targetX]);

  useFrame((_, delta) => {
    const mesh = modelRef.current;
    if (!mesh) return;
    const target = targetX.current * (Math.PI / 2);
    mesh.rotation.y = MathUtils.damp(mesh.rotation.y, target, 5, delta);
    if (Math.abs(mesh.rotation.y - target) > 0.001) invalidate();
  });

  return <primitive ref={modelRef} object={model} position={[0, 0, -100]} dispose={null} />;
}

function Scene({ targetX }) {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight color="#ffffff" intensity={2} position={[0, -300, 0]} />
      <directionalLight color="#aa2244" intensity={3.5} position={[400, 100, -100]} />
      <directionalLight color="#3030ff" intensity={3.5} position={[-400, -100, 100]} />
      <Suspense fallback={null}>
        <Model targetX={targetX} />
      </Suspense>
    </>
  );
}

export default function HeroScene() {
  const targetX = useRef(0);

  return (
    <Canvas
      camera={{ fov: 30, near: 0.1, far: 2000, position: [0, 200, 900] }}
      dpr={[1, 1.5]}
      frameloop="demand"
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
    >
      <Scene targetX={targetX} />
    </Canvas>
  );
}
