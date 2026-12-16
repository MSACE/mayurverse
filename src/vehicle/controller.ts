export interface VehicleState {
  x: number;
  y: number;
  z: number;
  heading: number;
  speed: number;
  rotation: { x: number; y: number; z: number; w: number };
  ready: boolean;
  grounded: number;
  recovered: number;
  wheels: { length: number; steer: number; spin: number }[];
}
export interface DriveInput {
  throttle: number;
  steer: number;
  brake: boolean;
}
export interface VehicleController {
  state: VehicleState;
  step: (input: DriveInput, dt: number) => void;
  reset: (x: number, z: number) => void;
}
export const LIMIT = 75;
// Stable UI bridge; physics is installed only after the WASM engine is ready.
export function createController(): VehicleController {
  const state: VehicleState = {
    x: 7,
    y: 1.2,
    z: 17,
    heading: 0,
    speed: 0,
    rotation: { x: 0, y: 0, z: 0, w: 1 },
    ready: false,
    grounded: 0,
    recovered: 0,
    wheels: Array.from({ length: 4 }, () => ({
      length: 0.45,
      steer: 0,
      spin: 0,
    })),
  };
  return {
    state,
    step() {},
    reset(x, z) {
      Object.assign(state, { x, z, y: 1.2, speed: 0, heading: 0 });
    },
  };
}
