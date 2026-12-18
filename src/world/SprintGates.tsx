import { checkpoints, type Sprint } from "../game/sprint";
export function SprintGates({ sprint }: { sprint: Sprint }) {
  if (sprint.status !== "running") return null;
  return (
    <group>
      {checkpoints.map((point, i) =>
        i < sprint.next ? null : (
          <group key={i} position={[point.x, 0, point.z]}>
            {[-1, 1].map((side) => (
              <mesh key={side} position={[side * 3, 2, 0]}>
                <boxGeometry args={[0.22, 4, 0.22]} />
                <meshStandardMaterial
                  color={i === sprint.next ? "#ffbb36" : "#b0d9d8"}
                  transparent
                  opacity={i === sprint.next ? 1 : 0.45}
                />
              </mesh>
            ))}
            <mesh position={[0, 4, 0]}>
              <boxGeometry args={[6.2, 0.3, 0.3]} />
              <meshStandardMaterial
                color={i === sprint.next ? "#ffbb36" : "#b0d9d8"}
              />
            </mesh>
            <mesh position={[0, 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[5.5, 0.5]} />
              <meshBasicMaterial
                color={i === sprint.next ? "#ffd558" : "#cde5df"}
              />
            </mesh>
          </group>
        ),
      )}
    </group>
  );
}
