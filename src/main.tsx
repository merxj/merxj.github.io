import { createRoot } from "react-dom/client";
import AmbientBackgroundLayer from "./components/AmbientBackgroundLayer";
import HeroSceneLoader from "./HeroSceneLoader";
import SkillsCarouselLoader from "./components/SkillsCarouselLoader";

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
  createRoot(skillsMount).render(<SkillsCarouselLoader />);
}
