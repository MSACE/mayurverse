import RAPIER from "./rapier-runtime.js";
import { collisionBoxes } from "../world/collisionLayout.js";
import {
  LIMIT,
  type DriveInput,
  type VehicleController,
} from "./controller.js";
export const WHEELS = [
  { x: -0.91, y: 0.1, z: -1 },
  { x: 0.91, y: 0.1, z: -1 },
  { x: -0.91, y: 0.1, z: 1 },
  { x: 0.91, y: 0.1, z: 1 },
];
let initialized: Promise<void> | undefined;
export const initPhysics = () => (initialized ??= RAPIER.init());
export function attachPhysics(bridge: VehicleController) {
  const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
  world.timestep = 1 / 60;
  for (const box of collisionBoxes()) {
    const c = RAPIER.ColliderDesc.cuboid(
      box.size[0] / 2,
      box.size[1] / 2,
      box.size[2] / 2,
    )
      .setTranslation(...box.position)
      .setFriction(0.8)
      .setRestitution(0.02);
    if (box.rotation)
      c.setRotation({
        x: Math.sin(box.rotation / 2),
        y: 0,
        z: 0,
        w: Math.cos(box.rotation / 2),
      });
    world.createCollider(c);
  }
  const body = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(bridge.state.x, 1.2, bridge.state.z)
      .setLinearDamping(0.15)
      .setAngularDamping(1.8)
      .setCcdEnabled(true)
      .setCanSleep(false),
  );
  world.createCollider(
    RAPIER.ColliderDesc.cuboid(0.8, 0.3, 1.52).setMass(300).setFriction(0.35),
    body,
  );
  world.createCollider(
    RAPIER.ColliderDesc.cuboid(0.72, 0.3, 0.87)
      .setTranslation(0, 0.52, 0.18)
      .setMass(30)
      .setFriction(0.3),
    body,
  );
  const vehicle = world.createVehicleController(body);
  vehicle.indexUpAxis = 1;
  vehicle.setIndexForwardAxis = 2;
  WHEELS.forEach((point, i) => {
    vehicle.addWheel(
      point,
      { x: 0, y: -1, z: 0 },
      { x: -1, y: 0, z: 0 },
      0.45,
      0.42,
    );
    vehicle.setWheelSuspensionStiffness(i, 35);
    vehicle.setWheelSuspensionCompression(i, 4.4);
    vehicle.setWheelSuspensionRelaxation(i, 3.2);
    vehicle.setWheelMaxSuspensionTravel(i, 0.25);
    vehicle.setWheelMaxSuspensionForce(i, 7000);
    vehicle.setWheelFrictionSlip(i, 2.8);
    vehicle.setWheelSideFrictionStiffness(i, 1);
  });
  let accumulator = 0,
    steering = 0,
    overturned = 0;
  let safe = { x: 7, z: 17 };
  let disposed = false;
  const sync = () => {
    const p = body.translation(),
      q = body.rotation(),
      v = body.linvel();
    const forward = {
      x: -2 * (q.x * q.z + q.w * q.y),
      y: -2 * (q.y * q.z - q.w * q.x),
      z: -(1 - 2 * (q.x * q.x + q.y * q.y)),
    };
    Object.assign(bridge.state, {
      x: p.x,
      y: p.y,
      z: p.z,
      rotation: { ...q },
      heading: Math.atan2(-forward.x, -forward.z),
      speed: v.x * forward.x + v.y * forward.y + v.z * forward.z,
      grounded: WHEELS.filter((_, i) => vehicle.wheelIsInContact(i)).length,
    });
    for (let i = 0; i < 4; i++)
      Object.assign(bridge.state.wheels[i], {
        length: vehicle.wheelSuspensionLength(i) ?? 0.45,
        steer: vehicle.wheelSteering(i) ?? 0,
        spin: vehicle.wheelRotation(i) ?? 0,
      });
  };
  const reset = (x: number, z: number) => {
    safe = {
      x: Math.max(-LIMIT + 3, Math.min(LIMIT - 3, x)),
      z: Math.max(-LIMIT + 3, Math.min(LIMIT - 3, z)),
    };
    body.setTranslation({ ...safe, y: 1.3 }, true);
    body.setRotation({ x: 0, y: 0, z: 0, w: 1 }, true);
    body.setLinvel({ x: 0, y: 0, z: 0 }, true);
    body.setAngvel({ x: 0, y: 0, z: 0 }, true);
    body.resetForces(true);
    body.resetTorques(true);
    accumulator = 0;
    steering = 0;
    overturned = 0;
    for (let i = 0; i < 4; i++) {
      vehicle.setWheelSteering(i, 0);
      vehicle.setWheelEngineForce(i, 0);
      vehicle.setWheelBrake(i, 0);
    }
    sync();
  };
  const step = (input: DriveInput, dt: number) => {
    if (disposed) return;
    accumulator += Math.min(Math.max(dt, 0), 0.1);
    while (accumulator >= 1 / 60) {
      const speed = bridge.state.speed;
      steering +=
        (input.steer * (0.48 / (1 + Math.abs(speed) * 0.045)) - steering) *
        0.14;
      const opposing = input.throttle !== 0 && input.throttle * speed < -0.6;
      const limited = input.throttle > 0 ? speed > 16 : speed < -7;
      for (let i = 0; i < 4; i++) {
        vehicle.setWheelSteering(i, i < 2 ? steering : 0);
        vehicle.setWheelEngineForce(
          i,
          input.brake || opposing || limited ? 0 : -input.throttle * 850,
        );
        vehicle.setWheelBrake(
          i,
          input.brake ? 12 : opposing ? 10 : input.throttle === 0 ? 1.5 : 0,
        );
      }
      vehicle.updateVehicle(
        1 / 60,
        undefined,
        undefined,
        (c) => c.parent()?.handle !== body.handle,
      );
      world.step();
      sync();
      const q = body.rotation();
      const up = 1 - 2 * (q.x * q.x + q.z * q.z);
      overturned = up < 0.25 ? overturned + 1 / 60 : 0;
      if (
        overturned > 2.5 ||
        bridge.state.y < -5 ||
        Math.abs(bridge.state.x) > LIMIT + 5 ||
        Math.abs(bridge.state.z) > LIMIT + 5
      ) {
        bridge.state.recovered++;
        reset(safe.x, safe.z);
        break;
      }
      accumulator -= 1 / 60;
    }
  };
  bridge.step = step;
  bridge.reset = reset;
  bridge.state.ready = true;
  sync();
  return {
    world,
    body,
    vehicle,
    dispose() {
      disposed = true;
      bridge.state.ready = false;
      bridge.step = () => {};
      bridge.reset = (x, z) => {
        Object.assign(bridge.state, { x, z });
      };
      world.free();
    },
  };
}
