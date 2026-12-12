import {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { KeyboardEvent } from "react";
import { Canvas } from "@react-three/fiber";
import { SKILLS } from "../data/skills";
import type { SkillsMotionRefs } from "../types/skills";
import SkillsRing from "./SkillsRing";

type SkillsCarouselProps = {
  active: boolean;
};

const SkillsCarousel = ({ active }: SkillsCarouselProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef(0);
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const motion = useRef<SkillsMotionRefs>({
    rotation: rotationRef,
    velocity: velocityRef,
    dragging: draggingRef,
    reducedMotion: reducedMotionRef,
  }).current;

  const handleActiveChange = useCallback((index: number): void => {
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = (): void => {
      reducedMotionRef.current = mediaQuery.matches;
    };

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);

    return () => {
      mediaQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const handlePointerDown = (event: PointerEvent): void => {
      if (event.button !== 0 || (event.target as HTMLElement).closest("button")) {
        return;
      }

      draggingRef.current = true;
      lastPointerXRef.current = event.clientX;
      lastPointerTimeRef.current = event.timeStamp;
      velocityRef.current = 0;
      container.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event: PointerEvent): void => {
      if (!draggingRef.current) return;

      const deltaX = event.clientX - lastPointerXRef.current;
      const elapsed = Math.max(
        (event.timeStamp - lastPointerTimeRef.current) / 1000,
        0.001,
      );
      const rotationDelta = deltaX * 0.006;

      rotationRef.current += rotationDelta;
      velocityRef.current = Math.max(
        -4,
        Math.min(4, rotationDelta / elapsed),
      );
      lastPointerXRef.current = event.clientX;
      lastPointerTimeRef.current = event.timeStamp;
    };

    const handlePointerUp = (): void => {
      draggingRef.current = false;
    };

    container.addEventListener("pointerdown", handlePointerDown);
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerup", handlePointerUp);
    container.addEventListener("pointercancel", handlePointerUp);
    container.addEventListener("lostpointercapture", handlePointerUp);

    return () => {
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerup", handlePointerUp);
      container.removeEventListener("pointercancel", handlePointerUp);
      container.removeEventListener("lostpointercapture", handlePointerUp);
    };
  }, []);

  const rotate = (direction: number): void => {
    rotationRef.current += (Math.PI * 2 * direction) / SKILLS.length;
    velocityRef.current = 0;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      rotate(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      rotate(1);
    }
  };

  return (
    <div
      ref={containerRef}
      className="skills-carousel"
      role="region"
      aria-label="Technology skills carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="skills-carousel-stage">
        <Suspense fallback={<div className="skills-loading">LOADING SKILL MATRIX</div>}>
          <Canvas
            camera={{ position: [0, 0, 10], fov: 42 }}
            dpr={[1, 1.4]}
            frameloop={active ? "always" : "demand"}
            gl={{
              alpha: true,
              antialias: true,
              powerPreference: "high-performance",
            }}
          >
            <ambientLight intensity={1.2} />
            <pointLight position={[0, 3, 7]} color="#8cecff" intensity={18} />
            <pointLight position={[-6, -2, -4]} color="#a45bff" intensity={24} />
            <SkillsRing
              skills={SKILLS}
              motion={motion}
              onActiveChange={handleActiveChange}
            />
          </Canvas>
        </Suspense>
      </div>
      <div className="skills-carousel-meta">
        <div className="skills-active">
          <span className="skills-kicker">ACTIVE TECHNOLOGY</span>
          <strong aria-live="polite">{SKILLS[activeIndex]?.name}</strong>
        </div>
        <div className="skills-controls">
          <button type="button" aria-label="Previous skill" onClick={() => rotate(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <span>DRAG TO EXPLORE / {String(SKILLS.length).padStart(2, "0")}</span>
          <button type="button" aria-label="Next skill" onClick={() => rotate(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <ul className="visually-hidden" aria-label="All technologies">
        {SKILLS.map((skill) => <li key={skill.name}>{skill.name}</li>)}
      </ul>
    </div>
  );
};

export default SkillsCarousel;
