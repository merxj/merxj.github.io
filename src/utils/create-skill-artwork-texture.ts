import { CanvasTexture, SRGBColorSpace } from "three";
import type { Skill } from "../types/skills";

export const createSkillArtworkTexture = (skill: Skill): CanvasTexture => {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Unable to create the skill artwork canvas context.");
  }

  const accent = skill.accent;
  const background = context.createLinearGradient(36, 24, 476, 488);
  background.addColorStop(0, "#17243b");
  background.addColorStop(0.55, "#0b1325");
  background.addColorStop(1, "#080d19");
  context.fillStyle = background;
  context.fillRect(0, 0, 512, 512);

  const glow = context.createRadialGradient(256, 218, 8, 256, 218, 250);
  glow.addColorStop(0, accent + "66");
  glow.addColorStop(0.52, accent + "1c");
  glow.addColorStop(1, "transparent");
  context.fillStyle = glow;
  context.fillRect(0, 0, 512, 512);

  context.strokeStyle = "rgba(181, 218, 255, 0.12)";
  context.lineWidth = 1;
  for (let offset = 0; offset <= 512; offset += 32) {
    context.beginPath();
    context.moveTo(offset, 0);
    context.lineTo(offset, 512);
    context.stroke();
    context.beginPath();
    context.moveTo(0, offset);
    context.lineTo(512, offset);
    context.stroke();
  }

  context.save();
  context.translate(256, 218);
  context.strokeStyle = accent + "b8";
  context.lineWidth = 3;
  context.shadowColor = accent;
  context.shadowBlur = 22;
  context.beginPath();
  context.arc(0, 0, 132, -Math.PI * 0.82, Math.PI * 0.78);
  context.stroke();
  context.beginPath();
  context.arc(0, 0, 108, Math.PI * 0.12, Math.PI * 1.82);
  context.stroke();
  context.restore();

  context.fillStyle = "rgba(255,255,255,0.06)";
  context.fillRect(42, 42, 3, 92);
  context.fillRect(42, 42, 92, 3);
  context.fillRect(467, 378, 3, 92);
  context.fillRect(378, 467, 92, 3);

  context.textAlign = "center";
  context.textBaseline = "middle";
  context.shadowColor = accent;
  context.shadowBlur = 24;
  context.fillStyle = "#f4f8ff";
  context.font = skill.mark.length > 3 ? "700 92px Arial, sans-serif" : "700 132px Arial, sans-serif";
  context.fillText(skill.mark, 256, 220);
  context.shadowBlur = 0;

  context.fillStyle = accent;
  context.fillRect(86, 390, 58, 4);
  context.font = "600 25px Arial, sans-serif";
  context.textAlign = "left";
  context.fillStyle = "rgba(239, 246, 255, 0.94)";
  context.fillText(skill.name.toUpperCase(), 86, 432);

  context.font = "500 14px monospace";
  context.textAlign = "right";
  context.fillStyle = "rgba(176, 199, 230, 0.72)";
  context.fillText("TECH / " + skill.mark.toUpperCase(), 426, 432);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
};
