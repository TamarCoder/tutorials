const POINT_COUNT = 10;
const OUTER_RADIUS = 50;
const INNER_RADIUS = 21;

// A five point star. The points sit on two circles, so every arm is equal.
export function buildStarPolygon(): string {
  const points = Array.from({ length: POINT_COUNT }, (_, index) => {
    const angle = ((index * 360) / POINT_COUNT - 90) * (Math.PI / 180);
    const radius = index % 2 === 0 ? OUTER_RADIUS : INNER_RADIUS;
    return `${(50 + radius * Math.cos(angle)).toFixed(1)}% ${(53 + radius * Math.sin(angle)).toFixed(1)}%`;
  });
  return `polygon(${points.join(', ')})`;
}
