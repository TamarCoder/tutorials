type Point = [number, number];

const SIDE_STEPS = 5;
const BOTTOM_TIPS = 4;

// One fir tier on a 100 x 100 grid: spiky sides and a jagged, drooping bottom.
export function buildBoughPath(): string {
  const right: Point[] = [];
  for (let step = 1; step <= SIDE_STEPS; step++) {
    const edgeX = 50 + 50 * (step / SIDE_STEPS);
    const edgeY = 82 * (step / SIDE_STEPS);
    right.push([edgeX - 6, edgeY - 2], [Math.min(edgeX + 1, 100), edgeY + 3]);
  }

  const gap = 76 / (BOTTOM_TIPS - 1);
  const bottom: Point[] = [];
  for (let tip = 0; tip < BOTTOM_TIPS; tip++) {
    const tipX = 88 - tip * gap;
    bottom.push([tipX, 100]);
    if (tip < BOTTOM_TIPS - 1) bottom.push([tipX - gap / 2, 87]);
  }

  const left = right.map(([x, y]): Point => [100 - x, y]).reverse();
  const outline = [[50, 0], ...right, ...bottom, ...left] as Point[];
  return `M${outline.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
}
