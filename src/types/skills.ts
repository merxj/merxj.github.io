export type Skill = {
  name: string;
  icon: string;
};

export type SkillsMotionRefs = {
  rotation: React.MutableRefObject<number>;
  velocity: React.MutableRefObject<number>;
  dragging: React.MutableRefObject<boolean>;
};
