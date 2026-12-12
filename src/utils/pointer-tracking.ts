import type { PointerTargetRef } from "../types/scene";

export const attachPointerTracking = (
  canvas: HTMLCanvasElement,
  targetX: PointerTargetRef,
): (() => void) => {
  const handlePointerMove = (event: PointerEvent): void => {
    const bounds = canvas.getBoundingClientRect();
    if (bounds.width === 0) return;

    targetX.current = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  };

  const handlePointerLeave = (): void => {
    targetX.current = 0;
  };

  canvas.addEventListener("pointermove", handlePointerMove, { passive: true });
  canvas.addEventListener("pointerleave", handlePointerLeave, { passive: true });

  return (): void => {
    canvas.removeEventListener("pointermove", handlePointerMove);
    canvas.removeEventListener("pointerleave", handlePointerLeave);
  };
};
