/** A small drawing made of cubes, in the same style as the 3D world. Each cube is [x, y, z, colour]. */
type Cube = [x: number, y: number, z: number, tint: "forest" | "green" | "lime" | "white"];

const FACES = {
  forest: ["#1d5a37", "#0f3a22", "#0a2918"],
  green: ["#4b9a36", "#367f23", "#28611a"],
  lime: ["#d6fb74", "#c2f440", "#9fcf28"],
  white: ["#ffffff", "#e6efe0", "#cbdcc1"],
};

export default function Blocks({ cubes, className }: { cubes: Cube[]; className?: string }) {
  const sorted = [...cubes].sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]));
  const p = (x: number, y: number, z: number) => `${(x - z) * 26},${(x + z) * 15 - y * 30}`;
  return (
    <svg className={className} viewBox="-60 -68 120 134" aria-hidden="true">
      {sorted.map(([x, y, z, tint]) => {
        const [top, left, right] = FACES[tint];
        const face = (fill: string, ...points: string[]) => <polygon points={points.join(" ")} fill={fill} stroke={fill} strokeWidth="0.6" strokeLinejoin="round" />;
        return (
          <g key={`${x}${y}${z}`}>
            {face(top, p(x, y + 1, z), p(x + 1, y + 1, z), p(x + 1, y + 1, z + 1), p(x, y + 1, z + 1))}
            {face(left, p(x, y + 1, z + 1), p(x + 1, y + 1, z + 1), p(x + 1, y, z + 1), p(x, y, z + 1))}
            {face(right, p(x + 1, y + 1, z), p(x + 1, y + 1, z + 1), p(x + 1, y, z + 1), p(x + 1, y, z))}
          </g>
        );
      })}
    </svg>
  );
}
