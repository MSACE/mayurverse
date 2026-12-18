export function CityDetails({ night }: { night: boolean }) {
  return (
    <group>
      {[-21, -7, 7, 21].flatMap((x) =>
        [-18, -6, 6, 18].map((z) => (
          <group key={`${x}:${z}`} position={[x, 0.12, z]}>
            {[-1.3, -0.65, 0, 0.65, 1.3].map((offset) => (
              <mesh key={offset} position={[offset, 0, 1.5]}>
                <boxGeometry args={[0.3, 0.015, 0.65]} />
                <meshStandardMaterial color="#fff5d5" />
              </mesh>
            ))}
          </group>
        )),
      )}
      {[
        [13, 7.2, -12.7],
        [-17, 4.7, -12.7],
        [-17, 3.7, 11.3],
        [13, 4.2, -0.7],
      ].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]} rotation={[0.15, 0, 0]}>
          <mesh>
            <boxGeometry args={[2, 0.12, 1.6]} />
            <meshStandardMaterial
              color="#23496a"
              metalness={0.35}
              roughness={0.4}
            />
          </mesh>
          {[-0.6, 0, 0.6].map((offset) => (
            <mesh key={offset} position={[offset, 0.07, 0]}>
              <boxGeometry args={[0.03, 0.02, 1.6]} />
              <meshStandardMaterial color="#7abbd6" />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, 0.42, 12]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.2, 2.4, 40]} />
        <meshStandardMaterial
          color="#f6d268"
          emissive="#ffb94f"
          emissiveIntensity={night ? 0.7 : 0.1}
        />
      </mesh>
      {[-23, -9, 9, 23].flatMap((x) =>
        [-20, 4, 20].map((z) => (
          <mesh
            key={`${x}:${z}`}
            position={[x + 0.4, 0.125, z]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <circleGeometry args={[1.15, 16]} />
            <meshBasicMaterial
              color="#ffd780"
              transparent
              opacity={night ? 0.13 : 0}
              depthWrite={false}
            />
          </mesh>
        )),
      )}
    </group>
  );
}
