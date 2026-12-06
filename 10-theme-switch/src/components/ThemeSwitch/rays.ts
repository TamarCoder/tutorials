// Eight short lines around the sun, as 24 x 24 icon coordinates.
export const RAYS = Array.from({ length: 8 }, (_, index) => {
  const angle = (Math.PI / 4) * index;
  const at = (radius: number) => ({
    x: Number((12 + radius * Math.cos(angle)).toFixed(2)),
    y: Number((12 + radius * Math.sin(angle)).toFixed(2)),
  });
  return { from: at(9), to: at(11) };
});
