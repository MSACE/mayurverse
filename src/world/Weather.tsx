import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { BufferAttribute, BufferGeometry, Points } from 'three';
import { useEffect } from 'react';
export function Weather({
  enabled,
  active,
  reducedMotion,
}: {
  enabled: boolean;
  active: boolean;
  reducedMotion: boolean;
}) {
  const points = useRef<Points>(null);
  const geometry = useMemo(() => {
    const p = new Float32Array(240 * 3);
    for (let i = 0; i < 240; i++) {
      p[i * 3] = Math.sin(i * 73.4) * 72;
      p[i * 3 + 1] = (i % 30) + 2;
      p[i * 3 + 2] = Math.cos(i * 29.7) * 72;
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(p, 3));
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame((_, dt) => {
    if (!enabled || !active || reducedMotion) return;
    const p = geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) - Math.min(dt, 0.05) * 14;
      p.setY(i, y < 0.3 ? 32 : y);
    }
    p.needsUpdate = true;
  });
  return enabled ? (
    <points ref={points} geometry={geometry}>
      <pointsMaterial color="#cceeff" size={0.13} transparent opacity={0.65} />
    </points>
  ) : null;
}
