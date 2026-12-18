import { useMemo } from "react";
import { BufferGeometry, Float32BufferAttribute } from "three";
import { useEffect } from "react";
export function NightSky({ night }: { night: boolean }) {
  const geometry = useMemo(() => {
    const g = new BufferGeometry();
    const positions = [];
    for (let i = 0; i < 160; i++) {
      const a = i * 2.399,
        r = 90 + (i % 9) * 7;
      positions.push(Math.cos(a) * r, 45 + ((i * 17) % 65), Math.sin(a) * r);
    }
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  if (!night) return null;
  return (
    <group>
      <points geometry={geometry}>
        <pointsMaterial
          color="#d4eaff"
          size={0.65}
          sizeAttenuation
          fog={false}
        />
      </points>
      <mesh position={[-55, 48, -70]}>
        <sphereGeometry args={[4, 16, 12]} />
        <meshBasicMaterial color="#fff2c9" fog={false} />
      </mesh>
    </group>
  );
}
