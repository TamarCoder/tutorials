// A swag is a curve: start, control point, end, on a 100 x 100 grid.
export type Swag = readonly [number, number, number, number, number, number];

export const SWAGS: readonly Swag[] = [
  [35, 31, 50, 38, 65, 31],
  [31, 43, 50, 52, 69, 43],
  [26, 56, 50, 66, 74, 56],
  [20, 70, 50, 81, 80, 70],
  [17, 82, 50, 94, 83, 82],
];

export function buildSwagPath([x0, y0, cx, cy, x1, y1]: Swag): string {
  return `M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`;
}

// A point on the curve. t runs from 0 at the left end to 1 at the right end.
export function findPointOnSwag([x0, y0, cx, cy, x1, y1]: Swag, t: number): [number, number] {
  const rest = 1 - t;
  return [
    rest * rest * x0 + 2 * rest * t * cx + t * t * x1,
    rest * rest * y0 + 2 * rest * t * cy + t * t * y1,
  ];
}
