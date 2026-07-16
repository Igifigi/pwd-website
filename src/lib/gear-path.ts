/**
 * Generates an SVG path for a gear/cog silhouette: `teeth` rectangular teeth
 * between an inner (root) and outer (tip) radius, centered at (cx, cy).
 */
export function gearPath(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  teeth: number,
  toothWidthRatio = 0.5
) {
  const sliceAngle = (2 * Math.PI) / teeth;
  const toothAngle = sliceAngle * toothWidthRatio;
  const points: string[] = [];

  const point = (angle: number, r: number) => {
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  };

  for (let i = 0; i < teeth; i++) {
    const sliceStart = i * sliceAngle;
    const toothStart = sliceStart + (sliceAngle - toothAngle) / 2;
    const toothEnd = toothStart + toothAngle;

    points.push(point(toothStart, rInner));
    points.push(point(toothStart, rOuter));
    points.push(point(toothEnd, rOuter));
    points.push(point(toothEnd, rInner));
  }

  return `M${points.join("L")}Z`;
}
