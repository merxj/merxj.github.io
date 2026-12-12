import { Suspense } from "react";
import type { PointerTargetRef } from "../types/scene";
import Model from "./Model";
import SceneLights from "./SceneLights";

type SceneProps = {
  targetX: PointerTargetRef;
};

const Scene = ({ targetX }: SceneProps) => (
  <>
    <SceneLights />
    <Suspense fallback={null}>
      <Model targetX={targetX} />
    </Suspense>
  </>
);

export default Scene;
