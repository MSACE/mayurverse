export const tokens = [
  { id: "coast", name: "Coastal explorer", x: 38, z: 18 },
  { id: "north", name: "Northern lights", x: 7, z: -36 },
  { id: "park", name: "Park ranger", x: -36, z: 6 },
  { id: "south", name: "Sunshine circuit", x: -7, z: 36 },
  { id: "bridge", name: "Bridge builder", x: -48, z: -25 },
];
export function axis(value: number) {
  return Math.abs(value) < 0.18
    ? 0
    : Math.sign(value) * Math.min(1, (Math.abs(value) - 0.18) / 0.82);
}
export function collect(found: string[], x: number, z: number) {
  return [
    ...new Set([
      ...found,
      ...tokens
        .filter((t) => Math.hypot(x - t.x, z - t.z) < 3)
        .map((t) => t.id),
    ]),
  ];
}
export function distanceStep(
  a: { x: number; z: number },
  b: { x: number; z: number },
) {
  const d = Math.hypot(a.x - b.x, a.z - b.z);
  return d < 8 ? d : 0;
}
