export function Landmarks() {
  return (
    <group>
      <group position={[-17, 5.2, 0]}>
        {[-1, 0, 1].map((i) => (
          <mesh key={i} position={[i * 0.7, Math.abs(i) * -0.4, 0]}>
            <boxGeometry args={[0.3, 1.5 - Math.abs(i) * 0.5, 0.3]} />
            <meshStandardMaterial color="#fff4be" />
          </mesh>
        ))}
      </group>
      <group position={[13, 5.7, -0.7]} rotation={[0, 0, 0.15]}>
        <mesh>
          <torusGeometry args={[1, 0.22, 6, 16]} />
          <meshStandardMaterial color="#ffce50" />
        </mesh>
        <mesh position={[0, 0, 0.1]}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="#f28e89" />
        </mesh>
      </group>
      <group position={[-17, 6.6, -12.7]}>
        <mesh rotation={[0, 0, -0.15]} position={[-0.45, 0, 0]}>
          <boxGeometry args={[0.9, 0.18, 1.6]} />
          <meshStandardMaterial color="#fff9e7" />
        </mesh>
        <mesh rotation={[0, 0, 0.15]} position={[0.45, 0, 0]}>
          <boxGeometry args={[0.9, 0.18, 1.6]} />
          <meshStandardMaterial color="#fff9e7" />
        </mesh>
      </group>
      <group position={[13, 7, 11.3]}>
        <mesh>
          <boxGeometry args={[2, 0.15, 1.2]} />
          <meshStandardMaterial color="#fff6d8" />
        </mesh>
        <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, Math.PI / 4]}>
          <coneGeometry args={[0.7, 0.12, 4]} />
          <meshStandardMaterial color="#f5bb5b" />
        </mesh>
      </group>
    </group>
  );
}
