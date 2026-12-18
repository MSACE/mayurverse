import test from "node:test";
import assert from "node:assert/strict";
import {
  axis,
  collect,
  distanceStep,
  tokens,
} from "../.test-build/game/exploration.js";
test("gamepad deadzone and bounded axis", () => {
  assert.equal(axis(0.1), 0);
  assert.equal(axis(-0.1), 0);
  assert.equal(axis(1), 1);
  assert.equal(axis(-1), -1);
  assert.ok(axis(0.5) > 0 && axis(0.5) < 1);
  assert.equal(axis(2), 1);
});
test("discoveries require proximity and are not duplicated", () => {
  const t = tokens[0];
  assert.deepEqual(collect([], 0, 0), []);
  assert.deepEqual(collect([], t.x, t.z), [t.id]);
  assert.deepEqual(collect([t.id], t.x, t.z), [t.id]);
  assert.deepEqual(collect([], t.x + 3.1, t.z), []);
});
test("journey ignores teleport jumps", () => {
  assert.equal(distanceStep({ x: 0, z: 0 }, { x: 3, z: 4 }), 5);
  assert.equal(distanceStep({ x: 0, z: 0 }, { x: 50, z: 50 }), 0);
});
