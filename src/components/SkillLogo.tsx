import { useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";

type SkillLogoProps = {
  assetPath: string;
};

const SkillLogo = ({ assetPath }: SkillLogoProps) => {
  const texture = useLoader(TextureLoader, assetPath);

  return (
    <mesh position={[0, 0.12, 0.074]}>
      <planeGeometry args={[0.54, 0.54]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} />
    </mesh>
  );
};

export default SkillLogo;
