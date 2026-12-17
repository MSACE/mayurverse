import { useRef, useEffect } from "react";
import { attachPhysics, initPhysics, WHEELS } from "./physics";
import { useFrame } from "@react-three/fiber";
import { Group, Vector3, MeshStandardMaterial } from "three";
import type { DriveInput, VehicleController } from "./controller";
export function SUV({
  controller,
  input,
  reducedMotion,
  onMove,
  onFailure,
  active,
}: {
  controller: VehicleController;
  input: React.RefObject<DriveInput>;
  reducedMotion: boolean;
  onMove: (x: number, z: number, speed: number) => void;
  onFailure: () => void;
  active: boolean;
}) {
  const brakeLights = useRef<(MeshStandardMaterial | null)[]>([]);
  const wheelGroups = useRef<(Group | null)[]>([]);
  const wheelRolls = useRef<(Group | null)[]>([]);
  const car = useRef<Group>(null!);
  const elapsed = useRef(0);
  const target = useRef(new Vector3());
  const look = useRef(new Vector3(0, 0, 17));
  useEffect(() => {
    let cancelled = false;
    let engine: ReturnType<typeof attachPhysics> | undefined;
    initPhysics()
      .then(() => {
        if (!cancelled) engine = attachPhysics(controller);
      })
      .catch(onFailure);
    return () => {
      cancelled = true;
      engine?.dispose();
    };
  }, [controller, onFailure]);
  useFrame(({ camera }, dt) => {
    if (active) controller.step(input.current, dt);
    const s = controller.state;
    brakeLights.current.forEach((light) => {
      if (light)
        light.emissiveIntensity = active && input.current.brake ? 3 : 0.5;
    });
    car.current.position.set(s.x, s.y, s.z);
    car.current.quaternion.set(
      s.rotation.x,
      s.rotation.y,
      s.rotation.z,
      s.rotation.w,
    );
    s.wheels.forEach((wheel, i) => {
      const g = wheelGroups.current[i],
        r = wheelRolls.current[i];
      if (g) {
        g.position.y = 0.1 - wheel.length;
        g.rotation.y = wheel.steer;
      }
      if (r) r.rotation.x = wheel.spin;
    });
    target.current.set(s.x + 22, 26 + Math.max(0, s.y - 1), s.z + 28);
    const alpha = reducedMotion ? 1 : 1 - Math.exp(-3 * dt);
    camera.position.lerp(target.current, alpha);
    look.current.lerp(new Vector3(s.x, 0, s.z - 3), alpha);
    camera.lookAt(look.current);
    elapsed.current += dt;
    if (elapsed.current > 0.1) {
      onMove(s.x, s.z, s.speed);
      elapsed.current = 0;
    }
  });
  return (
    <group ref={car}>
      <group position={[0, -0.52, 0]}>
        <mesh position={[0, 0.52, 0]} castShadow>
          <boxGeometry args={[1.65, 0.65, 3.1]} />
          <meshStandardMaterial
            color="#111923"
            metalness={0.55}
            roughness={0.35}
          />
        </mesh>
        <mesh position={[0, 1.05, 0.18]} castShadow>
          <boxGeometry args={[1.5, 0.65, 1.8]} />
          <meshStandardMaterial
            color="#172634"
            metalness={0.45}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0, 1.11, -0.735]} rotation={[-0.15, 0, 0]}>
          <boxGeometry args={[1.3, 0.45, 0.05]} />
          <meshStandardMaterial
            color="#559cad"
            metalness={0.6}
            roughness={0.15}
          />
        </mesh>
        {[-1, 1].map((side) => (
          <group key={side}>
            <mesh position={[side * 0.765, 1.12, 0.17]}>
              <boxGeometry args={[0.02, 0.4, 1.4]} />
              <meshStandardMaterial color="#528699" metalness={0.5} />
            </mesh>
            <mesh position={[side * 0.52, 0.65, -1.56]}>
              <boxGeometry args={[0.4, 0.16, 0.04]} />
              <meshStandardMaterial
                color="#cfffff"
                emissive="#84ffff"
                emissiveIntensity={2}
              />
            </mesh>
            <mesh position={[side * 0.58, 0.65, 1.56]}>
              <boxGeometry args={[0.25, 0.14, 0.04]} />
              <meshStandardMaterial
                ref={(m) => {
                  brakeLights.current[side === -1 ? 0 : 1] = m;
                }}
                color="#ff5670"
                emissive="#ff2744"
              />
            </mesh>
            <mesh position={[side * 0.52, 1.45, 0.2]}>
              <boxGeometry args={[0.07, 0.08, 1.8]} />
              <meshStandardMaterial color="#5b6d7c" />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.36, -1.6]}>
          <boxGeometry args={[1.7, 0.18, 0.17]} />
          <meshStandardMaterial color="#52606c" />
        </mesh>
      </group>
      {WHEELS.map((point, i) => (
        <group
          key={i}
          ref={(g) => {
            wheelGroups.current[i] = g;
          }}
          position={[point.x, -0.35, point.z]}
        >
          <group
            ref={(g) => {
              wheelRolls.current[i] = g;
            }}
          >
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.42, 0.42, 0.26, 16]} />
              <meshStandardMaterial color="#15202a" />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.23, 0.23, 0.28, 8]} />
              <meshStandardMaterial
                color="#c9d9df"
                metalness={0.65}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[point.x < 0 ? -0.15 : 0.15, 0, 0]}>
              <boxGeometry args={[0.025, 0.36, 0.06]} />
              <meshStandardMaterial color="#4b6677" />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
