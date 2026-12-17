import { zones } from "../data/zones.js";
export interface SolidBox {
  position: [number, number, number];
  size: [number, number, number];
  rotation?: number;
  color?: string;
}
export const ramps: SolidBox[] = [
  {
    position: [0, 0.9, -30],
    size: [5, 0.3, 10],
    rotation: 0.18,
    color: "#eea24e",
  },
  {
    position: [38, 0.7, 12],
    size: [4, 0.3, 8],
    rotation: -0.16,
    color: "#7cb7cf",
  },
];
export const barriers: SolidBox[] = [
  { position: [-76, 0.5, 0], size: [0.5, 1.2, 152] },
  { position: [76, 0.5, 0], size: [0.5, 1.2, 152] },
  { position: [0, 0.5, -76], size: [152, 1.2, 0.5] },
  { position: [0, 0.5, 76], size: [152, 1.2, 0.5] },
];
export function collisionBoxes(): SolidBox[] {
  const boxes: SolidBox[] = [
    { position: [0, -0.6, 0], size: [220, 1, 220] },
    { position: [0, -0.7, 0], size: [60, 1.4, 60] },
    ...barriers,
    ...ramps,
  ];
  for (const x of [-21, -7, 7, 21])
    boxes.push({ position: [x, 0.05, 0], size: [4, 0.08, 58] });
  for (const z of [-18, -6, 6, 18])
    boxes.push({ position: [0, 0.06, z], size: [58, 0.08, 4] });
  zones.forEach((zone, i) => {
    boxes.push({ position: [zone.x, 0.18, zone.z], size: [9, 0.3, 7.5] });
    if (zone.id === "welcome") {
      boxes.push({ position: [0, 1.2, 12], size: [3, 2.4, 3] });
      return;
    }
    if (zone.id === "playground") {
      for (let n = 0; n < 3; n++)
        boxes.push({
          position: [zone.x - 2 + n * 2, 0.5 + n * 0.3, zone.z],
          size: [1.4, 0.3 + n * 0.6, 3],
        });
      return;
    }
    const h = i === 4 ? 7 : 3 + i * 0.25;
    const h2 = i === 4 ? 4.5 : 2.1;
    boxes.push(
      { position: [zone.x - 2, h / 2, zone.z - 0.7], size: [3, h, 3.1] },
      { position: [zone.x + 1.6, h2 / 2, zone.z + 0.3], size: [3, h2, 3.1] },
    );
  });
  for (let i = 0; i < 20; i++)
    boxes.push({
      position: [-26 + (i % 10) * 5.7, 0.8, i < 10 ? -26 : 26],
      size: [0.5, 1.6, 0.5],
    });
  for (let i = 0; i < 85; i++) {
    const a = i * 2.399,
      r = 34 + (i % 7) * 8,
      s = 0.8 + (i % 4) * 0.3;
    boxes.push({
      position: [Math.cos(a) * r, 0.9 * s, Math.sin(a) * r],
      size: [0.5 * s, 1.8 * s, 0.5 * s],
    });
  }
  for (const x of [-23, -9, 9, 23])
    for (const z of [-20, 4, 20])
      boxes.push({ position: [x, 1.5, z], size: [0.18, 3, 0.18] });
  boxes.push(
    { position: [-57, 0.4, -25], size: [20, 0.4, 3] },
    { position: [48, 1.4, 27], size: [6, 2.8, 4] },
    { position: [52, 4, -38], size: [3.4, 8, 3.4] },
  );
  return boxes;
}
