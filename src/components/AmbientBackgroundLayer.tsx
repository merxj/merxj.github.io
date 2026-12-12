import { Suspense } from "react";
import AmbientBackground from "./AmbientBackground";

const AmbientBackgroundLayer = () => (
  <div className="ambient-background-layer" aria-hidden="true">
    <Suspense fallback={null}>
      <AmbientBackground />
    </Suspense>
  </div>
);

export default AmbientBackgroundLayer;
