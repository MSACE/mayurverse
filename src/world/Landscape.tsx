import { Float } from "@react-three/drei";
function Tree({ x, z, size = 1 }: { x: number; z: number; size?: number }) {
  return (
    <group position={[x, 0, z]} scale={size}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.3, 1.8, 6]} />
        <meshStandardMaterial color="#a96b38" />
      </mesh>
      <mesh position={[0, 2.1, 0]} castShadow>
        <icosahedronGeometry args={[1.25, 0]} />
        <meshStandardMaterial color="#46ad57" flatShading />
      </mesh>
      <mesh position={[0.4, 2.8, 0]} castShadow>
        <icosahedronGeometry args={[0.95, 0]} />
        <meshStandardMaterial color="#85ce50" flatShading />
      </mesh>
    </group>
  );
}
export default function Landscape({
  reducedMotion,
  night,
}: {
  reducedMotion: boolean;
  night: boolean;
}) {
  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.1, 0]}
        receiveShadow
      >
        <circleGeometry args={[110, 64]} />
        <meshStandardMaterial color="#94d55a" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 0]}>
        <circleGeometry args={[117, 64]} />
        <meshStandardMaterial color="#ffe5a2" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.65, 0]}>
        <planeGeometry args={[1500, 1500]} />
        <meshStandardMaterial
          color={night ? "#173955" : "#5dd9e6"}
          roughness={0.35}
        />
      </mesh>
      {[-45, 45].map((x) => (
        <mesh key={x} position={[x, -0.04, 0]} receiveShadow>
          <boxGeometry args={[5, 0.08, 150]} />
          <meshStandardMaterial color="#e8c88c" />
        </mesh>
      ))}
      {[-36, 36].map((z) => (
        <mesh key={z} position={[0, -0.03, z]} receiveShadow>
          <boxGeometry args={[150, 0.08, 5]} />
          <meshStandardMaterial color="#e8c88c" />
        </mesh>
      ))}
      {Array.from({ length: 85 }, (_, i) => {
        const angle = i * 2.399;
        const radius = 34 + (i % 7) * 8;
        return (
          <Tree
            key={i}
            x={Math.cos(angle) * radius}
            z={Math.sin(angle) * radius}
            size={0.8 + (i % 4) * 0.3}
          />
        );
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 99, 2, Math.sin(angle) * 99]}
            scale={[1.8, 1, 1.3]}
            castShadow
          >
            <icosahedronGeometry args={[7 + (i % 3) * 3, 1]} />
            <meshStandardMaterial
              color={i % 2 ? "#77bf5a" : "#a6d975"}
              flatShading
            />
          </mesh>
        );
      })}
      <group position={[-57, 0, -25]}>
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[9, 32]} />
          <meshStandardMaterial color={night ? "#215979" : "#40bddd"} />
        </mesh>
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[20, 0.4, 3]} />
          <meshStandardMaterial color="#e7b575" />
        </mesh>
      </group>
      <group position={[48, 0, 27]}>
        <mesh position={[0, 2.2, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[2.5, 2.5, 6, 3]} />
          <meshStandardMaterial color="#ff8358" flatShading />
        </mesh>
      </group>
      <group position={[52, 0, -38]}>
        <mesh position={[0, 4, 0]} castShadow>
          <cylinderGeometry args={[1.5, 2, 8, 8]} />
          <meshStandardMaterial color="#fff5d9" />
        </mesh>
        <mesh position={[0, 8, 0]}>
          <coneGeometry args={[2.3, 2, 8]} />
          <meshStandardMaterial color="#ff775b" />
        </mesh>
        <mesh position={[0, 6, 0]}>
          <cylinderGeometry args={[1.62, 1.72, 1.2, 8]} />
          <meshStandardMaterial color="#ff775b" />
        </mesh>
      </group>
      <Float
        speed={reducedMotion ? 0 : 1}
        rotationIntensity={0.03}
        floatIntensity={1}
      >
        <group position={[-32, 18, -40]}>
          <mesh scale={[1, 1.3, 1]}>
            <sphereGeometry args={[3, 12, 8]} />
            <meshStandardMaterial color="#ffbf42" flatShading />
          </mesh>
          <mesh position={[0, -4.5, 0]}>
            <boxGeometry args={[1.2, 0.8, 1.2]} />
            <meshStandardMaterial color="#b47d4d" />
          </mesh>
          {[-0.5, 0.5].map((x) => (
            <mesh key={x} position={[x, -3.6, 0]}>
              <boxGeometry args={[0.05, 1.5, 0.05]} />
              <meshStandardMaterial color="#fff3d1" />
            </mesh>
          ))}
        </group>
      </Float>
      {[
        [-40, 28, -55],
        [30, 30, -65],
        [65, 25, 15],
        [-65, 26, 20],
      ].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          {[-3, 0, 3].map((offset, n) => (
            <mesh
              key={n}
              position={[offset, n === 1 ? 1 : 0, 0]}
              scale={[2, 1, 1]}
            >
              <sphereGeometry args={[2, 8, 6]} />
              <meshStandardMaterial color="#ffffff" flatShading />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
