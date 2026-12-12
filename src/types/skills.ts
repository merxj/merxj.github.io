import type { MutableRefObject } from "react";

export type Skill = {
  name: string;
  mark: string;
  accent: string;
  assetPath?: string;
  tileColor?: string;
};

export type SkillsMotionRefs = {
  rotation: MutableRefObject<number>;
  velocity: MutableRefObject<number>;
  dragging: MutableRefObject<boolean>;
  reducedMotion: MutableRefObject<boolean>;
};
