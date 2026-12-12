import { useEffect, useMemo, useRef } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { SRGBColorSpace, TextureLoader } from "three";
import type { Group, MeshPhysicalMaterial } from "three";
import type { Skill, SkillsMotionRefs } from "../types/skills";
import { createSkillLabelTexture } from "../utils/create-skill-label-texture";

type SkillCardProps = {
  skill: Skill;
  index: number;
  count: number;
  motion: SkillsMotionRefs;
};

const SkillCard = ({ skill, index, count, motion }: SkillCardProps) => {
  const groupRef = useRef<Group>(null);
  const glassRef = useRef<MeshPhysicalMaterial>(null);
  const iconTexture = useLoader(TextureLoader, skill.icon, (loader) => {
    loader.setCrossOrigin("anonymous");
  });
  const labelTexture = useMemo(
    () => createSkillLabelTexture(skill.name),
    [skill.name],
  );
  const { viewport } = useThree();

  useEffect(() => {
    iconTexture.colorSpace = SRGBColorSpace;
    iconTexture.needsUpdate = true;

    return () => labelTexture.dispose();
  }, [iconTexture, labelTexture]);

  useFrame(() => {
    const group = groupRef.current;
    if (!group) return;

    const angle = motion.rotation.current + (index / count) * Math.PI * 2;
    const radius = Math.min(viewport.width * 0.34, 4.35);
    const depth = Math.cos(angle);
    const emphasis = Math.max(0, depth);

    group.position.set(
      Math.sin(angle) * radius,
      Math.sin(angle * 2) * 0.16,
      depth * radius * 0.3,
    );
    group.rotation.y = angle;
    group.scale.setScalar(0.78 + emphasis * 0.24);

    if (glassRef.current) {
      glassRef.current.opacity = 0.34 + emphasis * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <boxGeometry args={[1.42, 1.62, 0.09]} />
        <meshPhysicalMaterial
          ref={glassRef}
          color="#a9c8ef"
          metalness={0.28}
          roughness={0.2}
          transmission={0.42}
          thickness={0.42}
          clearcoat={1}
          clearcoatRoughness={0.12}
          transparent
          opacity={0.42}
          emissive="#153e68"
          emissiveIntensity={0.16}
        />
      </mesh>
      <mesh position={[0, 0.16, 0.052]}>
        <planeGeometry args={[0.8, 0.8]} />
        <meshBasicMaterial
          color={skill.tileColor ?? "#172238"}
          transparent={!skill.tileColor}
          opacity={skill.tileColor ? 1 : 0.72}
        />
      </mesh>
      <mesh position={[0, 0.16, 0.065]}>
        <planeGeometry args={[0.72, 0.72]} />
        <meshBasicMaterial
          map={iconTexture}
          transparent
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, -0.55, 0.066]}>
        <planeGeometry args={[1.22, 0.27]} />
        <meshBasicMaterial
          map={labelTexture}
          transparent
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, -0.31, 0.067]}>
        <boxGeometry args={[0.68, 0.012, 0.008]} />
        <meshBasicMaterial color="#80eaff" transparent opacity={0.78} />
      </mesh>
    </group>
  );
};

export default SkillCard;
