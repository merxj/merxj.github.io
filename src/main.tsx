import { createRoot } from "react-dom/client";
import HeroSceneLoader from "./HeroSceneLoader";

const mount = document.getElementById("hero-scene-root");

if (mount) {
  createRoot(mount).render(<HeroSceneLoader />);
}
