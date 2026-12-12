import { CanvasTexture, SRGBColorSpace } from "three";

export const createSkillLabelTexture = (label: string): CanvasTexture => {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 112;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Unable to create the skill label canvas context.");
  }

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.font = "600 42px Arial, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "rgba(241, 247, 255, 0.96)";
  context.shadowColor = "rgba(83, 208, 255, 0.45)";
  context.shadowBlur = 14;
  context.fillText(label.toUpperCase(), canvas.width / 2, canvas.height / 2);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;

  return texture;
};
