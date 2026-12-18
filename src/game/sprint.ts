export const checkpoints = [
  { x: 7, z: 12 },
  { x: 7, z: 0 },
  { x: 7, z: -12 },
  { x: 7, z: -24 },
] as const;
export interface Sprint {
  status: "idle" | "running" | "finished" | "cancelled";
  next: number;
  seconds: number;
  previous: { x: number; z: number };
  reason: string;
}
export function newSprint(): Sprint {
  return {
    status: "running",
    next: 0,
    seconds: 0,
    previous: { x: 7, z: 23 },
    reason: "",
  };
}
export function advanceSprint(
  s: Sprint,
  position: { x: number; z: number },
  dt: number,
): Sprint {
  if (s.status !== "running" || dt <= 0) return s;
  const gate = checkpoints[s.next],
    dx = position.x - s.previous.x,
    dz = position.z - s.previous.z;
  const length = dx * dx + dz * dz;
  const t = length
    ? Math.max(
        0,
        Math.min(
          1,
          ((gate.x - s.previous.x) * dx + (gate.z - s.previous.z) * dz) /
            length,
        ),
      )
    : 0;
  const hit =
    Math.hypot(
      s.previous.x + t * dx - gate.x,
      s.previous.z + t * dz - gate.z,
    ) <= 2.7;
  const next = s.next + Number(hit);
  return {
    ...s,
    next,
    seconds: s.seconds + dt,
    previous: position,
    status: next === checkpoints.length ? "finished" : "running",
  };
}
export function cancelSprint(s: Sprint, reason: string): Sprint {
  return s.status === "running" ? { ...s, status: "cancelled", reason } : s;
}
