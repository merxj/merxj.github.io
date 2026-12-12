import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Skill, SkillsMotionRefs } from "../types/skills";
import SkillCard from "./SkillCard";

type SkillsRingProps = {
  skills: Skill[];
  motion: SkillsMotionRefs;
  onActiveChange: (index: number) => void;
};

const SkillsRing = ({ skills, motion, onActiveChange }: SkillsRingProps) => {
  const lastActiveIndex = useRef(-1);

  useFrame((_, delta) => {
    if (!motion.dragging.current) {
      if (!motion.reducedMotion.current) {
        motion.rotation.current += (0.075 + motion.velocity.current) * delta;
      } else {
        motion.velocity.current = 0;
      }

      motion.velocity.current *= Math.exp(-3.4 * delta);
    }

    const step = (Math.PI * 2) / skills.length;
    const nextActiveIndex =
      ((Math.round(-motion.rotation.current / step) % skills.length) +
        skills.length) %
      skills.length;

    if (nextActiveIndex !== lastActiveIndex.current) {
      lastActiveIndex.current = nextActiveIndex;
      onActiveChange(nextActiveIndex);
    }
  });

  return (
    <group>
      {skills.map((skill, index) => (
        <SkillCard
          key={skill.name}
          skill={skill}
          index={index}
          count={skills.length}
          motion={motion}
        />
      ))}
    </group>
  );
};

export default SkillsRing;
