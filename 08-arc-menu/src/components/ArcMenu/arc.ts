// Radius of the arc, in canvas pixels.
export const ARC_RADIUS = 300;

// Spreads items from the left (180°) over the top to the right (360°).
export function findArcOffset(index: number, count: number) {
  const angle = Math.PI + (Math.PI * index) / (count - 1);
  return {
    x: Number((ARC_RADIUS * Math.cos(angle)).toFixed(1)),
    y: Number((ARC_RADIUS * Math.sin(angle)).toFixed(1)),
  };
}
