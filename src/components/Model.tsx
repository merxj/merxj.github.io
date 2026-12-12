import { useEffect, useMemo, useRef } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { MathUtils, type Group } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import type { PointerTargetRef } from "../types/scene";
import { MODEL_POSITION, MODEL_ROTATION_LIMIT, MODEL_URL } from "../utils/scene.constants";
import { attachPointerTracking } from "../utils/pointer-tracking";

type ModelProps = {
  targetX: PointerTargetRef;
};

const Model = ({ targetX }: ModelProps) => {
  const gltf = useLoader(GLTFLoader, MODEL_URL);
  const model = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  const modelRef = useRef<Group>(null);
  const { gl } = useThree();

  useEffect(() => attachPointerTracking(gl.domElement, targetX), [gl, targetX]);

  useFrame((_, delta) => {
    const currentModel = modelRef.current;
    if (!currentModel) return;

    const targetRotation = targetX.current * MODEL_ROTATION_LIMIT;
    currentModel.rotation.y = MathUtils.damp(
      currentModel.rotation.y,
      targetRotation,
      5,
      delta,
    );
  });

  return (
    <primitive
      ref={modelRef}
      object={model}
      position={MODEL_POSITION}
      dispose={null}
    />
  );
};

export default Model;
