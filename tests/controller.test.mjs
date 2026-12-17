import { describe, it, before } from "node:test";
import assert from "node:assert/strict";
import { createController } from "../.test-build/vehicle/controller.js";
import { attachPhysics, initPhysics } from "../.test-build/vehicle/physics.js";
const idle = { throttle: 0, steer: 0, brake: false },
  forward = { ...idle, throttle: 1 };
before(async () => await initPhysics());
function setup(x = 7, z = 17) {
  const c = createController();
  const engine = attachPhysics(c);
  c.reset(x, z);
  for (let i = 0; i < 120; i++) c.step(idle, 1 / 60);
  return { c, engine };
}
function run(c, input, seconds) {
  for (let i = 0; i < seconds * 60; i++) c.step(input, 1 / 60);
}
function scenario(fn, x = 7, z = 17) {
  const { c, engine } = setup(x, z);
  try {
    fn(c, engine);
  } finally {
    engine.dispose();
  }
}
describe("Rapier vehicle integration", () => {
  it("settles on four suspension wheels", () =>
    scenario((c) => {
      assert.equal(c.state.grounded, 4);
      assert.ok(c.state.y > 0.55 && c.state.y < 1.2);
      assert.ok(c.state.wheels.every((w) => w.length > 0 && w.length < 0.7));
    }));
  it("accelerates forward and stops with braking", () =>
    scenario((c) => {
      run(c, forward, 1.5);
      assert.ok(c.state.z < 15);
      assert.ok(c.state.speed > 2);
      run(c, { ...idle, brake: true }, 2);
      assert.ok(Math.abs(c.state.speed) < 0.3);
    }));
  it("blocks the car at the welcome monument", () =>
    scenario(
      (c) => {
        run(c, forward, 5);
        assert.ok(
          c.state.z > 14 && c.state.z < 16.5,
          `stopped at ${c.state.z}`,
        );
        assert.ok(Math.abs(c.state.speed) < 1);
      },
      0,
      18,
    ));
  it("steers left and rotates the wheels", () =>
    scenario((c) => {
      run(c, { ...forward, steer: 1 }, 1.2);
      assert.ok(c.state.x < 6.9);
      assert.ok(Math.abs(c.state.wheels[0].spin) > 0.5);
      assert.ok(c.state.wheels[0].steer > 0);
    }));
  it("reverses after braking through the direction change", () =>
    scenario((c) => {
      run(c, forward, 1);
      run(c, { ...idle, throttle: -1 }, 3);
      assert.ok(c.state.speed < -1);
    }));
  it("resets translation, attitude and all momentum", () =>
    scenario((c, e) => {
      run(c, { ...forward, steer: 1 }, 1);
      c.reset(15, 6);
      assert.equal(c.state.x, 15);
      assert.equal(c.state.z, 6);
      assert.equal(Math.abs(c.state.speed), 0);
      assert.equal(e.body.angvel().y, 0);
      assert.equal(e.body.rotation().w, 1);
    }));
  it("recovers an overturned car", () =>
    scenario((c, e) => {
      e.body.setRotation({ x: 0, y: 0, z: 1, w: 0 }, true);
      run(c, idle, 4);
      assert.ok(c.state.recovered >= 1);
      assert.ok(e.body.rotation().w > 0.9);
    }));
  it("climbs the test ramp with suspension contact", () =>
    scenario(
      (c) => {
        let peak = c.state.y;
        for (let i = 0; i < 140; i++) {
          c.step(forward, 1 / 60);
          peak = Math.max(peak, c.state.y);
        }
        assert.ok(peak > 1.5);
        assert.ok(c.state.z < -27);
      },
      0,
      -23,
    ));
  it("stays upright after a normal emergency stop", () =>
    scenario((c, e) => {
      run(c, forward, 1.2);
      run(c, { ...idle, brake: true }, 0.8);
      run(c, idle, 5);
      assert.equal(c.state.recovered, 0);
      const q = e.body.rotation();
      assert.ok(1 - 2 * (q.x * q.x + q.z * q.z) > 0.8);
      assert.equal(c.state.grounded, 4);
    }));
  it("stops at the world boundary", () =>
    scenario((c, e) => {
      e.body.setTranslation({ x: 7, y: 1.2, z: -70 }, true);
      run(c, forward, 5);
      assert.ok(c.state.z > -75);
      assert.equal(c.state.recovered, 0);
    }));
  it("caps catch-up after a suspended frame", () =>
    scenario((c) => {
      c.step(forward, 30);
      assert.ok(c.state.z > 16);
      assert.ok(c.state.speed < 2);
    }));
});
