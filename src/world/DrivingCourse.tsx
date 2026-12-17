import { barriers, ramps } from "./collisionLayout";
export function DrivingCourse() {
  return (
    <group>
      {ramps.map((r, i) => (
        <group key={i} position={r.position} rotation={[r.rotation ?? 0, 0, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={r.size} />
            <meshStandardMaterial color={r.color} />
          </mesh>
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * (r.size[0] / 2 - 0.15), 0.17, 0]}
            >
              <boxGeometry args={[0.15, 0.04, r.size[2]]} />
              <meshStandardMaterial color="#fff1c4" />
            </mesh>
          ))}
        </group>
      ))}
      {barriers.map((b, i) => (
        <mesh key={i} position={b.position} castShadow>
          <boxGeometry args={b.size} />
          <meshStandardMaterial color="#edc986" />
        </mesh>
      ))}
    </group>
  );
}
