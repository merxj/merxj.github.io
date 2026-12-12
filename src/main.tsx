import { createRoot } from "react-dom/client";
import AmbientBackgroundLayer from "./components/AmbientBackgroundLayer";
import HeroSceneLoader from "./HeroSceneLoader";
import SkillsCarousel from "./components/SkillsCarousel";

const backgroundMount = document.getElementById("ambient-background-root");
const heroMount = document.getElementById("hero-scene-root");
const skillsMount = document.getElementById("skills-scene-root");

if (backgroundMount) {
  createRoot(backgroundMount).render(<AmbientBackgroundLayer />);
}

if (heroMount) {
  createRoot(heroMount).render(<HeroSceneLoader />);
}

if (skillsMount) {
  createRoot(skillsMount).render(<SkillsCarousel />);
}
