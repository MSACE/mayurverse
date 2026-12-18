import { tokens } from "../game/exploration";
export function Discoveries({ found }: { found: string[] }) {
  return (
    <group>
      {tokens
        .filter((t) => !found.includes(t.id))
        .map((t) => (
          <group key={t.id} position={[t.x, 1.4, t.z]}>
            <mesh rotation={[0, Math.PI / 4, 0]}>
              <octahedronGeometry args={[0.8]} />
              <meshStandardMaterial
                color="#ffb839"
                emissive="#ff9c21"
                emissiveIntensity={0.5}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.3, 0]}>
              <ringGeometry args={[1.2, 1.5, 24]} />
              <meshBasicMaterial color="#ffcb51" />
            </mesh>
          </group>
        ))}
    </group>
  );
}
