import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Group, Vector3 } from "three";
import type { DriveInput } from "../vehicle/controller";
export function SimpleCar({
  input,
  active,
}: {
  input: React.RefObject<DriveInput>;
  active: boolean;
}) {
  const car = useRef<Group>(null!);
  const speed = useRef(0);
  const angle = useRef(0);
  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    if (active) {
      speed.current += (input.current.throttle * 12 - speed.current * 2) * dt;
      if (input.current.brake) speed.current *= Math.exp(-12 * dt);
      angle.current += input.current.steer * speed.current * 0.12 * dt;
      car.current.rotation.y = angle.current;
      car.current.position.x = Math.max(
        -26,
        Math.min(
          26,
          car.current.position.x - Math.sin(angle.current) * speed.current * dt,
        ),
      );
      car.current.position.z = Math.max(
        -26,
        Math.min(
          26,
          car.current.position.z - Math.cos(angle.current) * speed.current * dt,
        ),
      );
    }
    const p = car.current.position;
    camera.position.lerp(
      new Vector3(p.x + 22, 26, p.z + 28),
      1 - Math.exp(-3 * dt),
    );
    camera.lookAt(p.x, 0, p.z - 3);
  });
  return (
    <group ref={car} position={[7, 0, 17]}>
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[1.7, 0.8, 3.2]} />
        <meshStandardMaterial color="#142029" />
      </mesh>
      <mesh position={[0, 1.3, 0.2]}>
        <boxGeometry args={[1.5, 0.7, 1.8]} />
        <meshStandardMaterial color="#203f4b" />
      </mesh>
      {[-1, 1].flatMap((x) =>
        [-1, 1].map((z) => (
          <mesh
            key={x + "," + z}
            position={[x * 0.9, 0.4, z]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.4, 0.4, 0.25, 12]} />
            <meshStandardMaterial color="#111" />
          </mesh>
        )),
      )}
    </group>
  );
}
