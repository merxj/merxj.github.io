import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { Group, MeshPhysicalMaterial } from "three";
import type { Skill, SkillsMotionRefs } from "../types/skills";
import { createSkillArtworkTexture } from "../utils/create-skill-artwork-texture";
import { createSkillLabelTexture } from "../utils/create-skill-label-texture";
import SkillLogo from "./SkillLogo";

type SkillCardProps = {
  skill: Skill;
  index: number;
  count: number;
  motion: SkillsMotionRefs;
};

const SkillCard = ({
  skill,
  index,
  count,
  motion,
}: SkillCardProps) => {
  const groupRef = useRef<Group>(null);
  const glassRef = useRef<MeshPhysicalMaterial>(null);
  const artworkTexture = useMemo(() => createSkillArtworkTexture(skill), [skill]);
  const labelTexture = useMemo(() => createSkillLabelTexture(skill.name), [skill.name]);
  const { viewport } = useThree();

  useEffect(() => () => {
    artworkTexture.dispose();
    labelTexture.dispose();
  }, [artworkTexture, labelTexture]);

  useFrame(() => {
    const group = groupRef.current;
    if (!group) return;

    const angle = motion.rotation.current + (index / count) * Math.PI * 2;
    const radius = Math.min(viewport.width * 0.35, 4.55);
    const depth = Math.cos(angle);
    const emphasis = Math.max(0, depth);

    group.position.set(
      Math.sin(angle) * radius,
      Math.sin(angle * 2) * 0.2,
      depth * radius * 0.34,
    );
    group.rotation.y = angle + Math.PI;
    group.rotation.x = Math.sin(angle * 2) * 0.035;
    group.scale.setScalar(0.76 + emphasis * 0.28);

    if (glassRef.current) {
      glassRef.current.opacity = 0.18 + emphasis * 0.12;
      glassRef.current.roughness = 0.16 + (1 - emphasis) * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <boxGeometry args={[1.72, 1.98, 0.1]} />
        <meshPhysicalMaterial
          ref={glassRef}
          color="#a9c8ef"
          metalness={0.22}
          roughness={0.18}
          transmission={0.72}
          thickness={0.7}
          ior={1.42}
          clearcoat={1}
          clearcoatRoughness={0.08}
          transparent
          opacity={0.28}
          emissive={skill.accent}
          emissiveIntensity={0.08}
        />
      </mesh>

      <mesh position={[0, 0.12, 0.058]}>
        <planeGeometry args={[1.22, 1.22]} />
        <meshBasicMaterial map={artworkTexture} toneMapped={false} />
      </mesh>

      <mesh position={[0, -0.69, 0.066]}>
        <planeGeometry args={[1.38, 0.25]} />
        <meshBasicMaterial map={labelTexture} transparent toneMapped={false} />
      </mesh>

      {skill.assetPath && <SkillLogo assetPath={skill.assetPath} />}

      <mesh position={[0, 0.12, 0.067]}>
        <planeGeometry args={[1.3, 1.3]} />
        <meshBasicMaterial color="#b9eaff" wireframe transparent opacity={0.045} />
      </mesh>

      <mesh position={[0, -0.49, 0.07]}>
        <boxGeometry args={[0.78, 0.012, 0.008]} />
        <meshBasicMaterial color={skill.accent} transparent opacity={0.9} />
      </mesh>

      <mesh position={[0.72, 0.88, 0.06]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial color={skill.accent} toneMapped={false} />
      </mesh>

      <mesh position={[0, 0.99, 0.02]}>
        <boxGeometry args={[1.42, 0.012, 0.012]} />
        <meshBasicMaterial color={skill.accent} transparent opacity={0.72} />
      </mesh>
      <mesh position={[0, -0.99, 0.02]}>
        <boxGeometry args={[1.42, 0.012, 0.012]} />
        <meshBasicMaterial color={skill.accent} transparent opacity={0.36} />
      </mesh>
      <mesh position={[-0.86, 0, 0.02]}>
        <boxGeometry args={[0.012, 1.62, 0.012]} />
        <meshBasicMaterial color={skill.accent} transparent opacity={0.5} />
      </mesh>
      <mesh position={[0.86, 0, 0.02]}>
        <boxGeometry args={[0.012, 1.62, 0.012]} />
        <meshBasicMaterial color={skill.accent} transparent opacity={0.5} />
      </mesh>
    </group>
  );
};

export default SkillCard;
