import { createRoot } from "react-dom/client";
import AmbientBackgroundLayer from "./components/AmbientBackgroundLayer";
import HeroSceneLoader from "./HeroSceneLoader";

const backgroundMount = document.getElementById("ambient-background-root");
const heroMount = document.getElementById("hero-scene-root");

if (backgroundMount) {
  createRoot(backgroundMount).render(<AmbientBackgroundLayer />);
}

if (heroMount) {
  createRoot(heroMount).render(<HeroSceneLoader />);
}
