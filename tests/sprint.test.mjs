import { test } from "node:test";
import assert from "node:assert/strict";
import {
  newSprint,
  advanceSprint,
  cancelSprint,
} from "../.test-build/game/sprint.js";
test("sprint requires gates in order", () => {
  const s = advanceSprint(
    { ...newSprint(), previous: { x: 7, z: -10 } },
    { x: 7, z: -24 },
    1,
  );
  assert.equal(s.next, 0);
  assert.equal(s.status, "running");
});
test("swept detection catches a gate between samples", () => {
  const s = advanceSprint(newSprint(), { x: 7, z: 9 }, 0.1);
  assert.equal(s.next, 1);
});
test("four sequential gates finish once", () => {
  let s = newSprint();
  for (const z of [12, 0, -12, -24]) s = advanceSprint(s, { x: 7, z }, 2);
  assert.equal(s.status, "finished");
  assert.equal(s.seconds, 8);
  assert.deepEqual(advanceSprint(s, { x: 7, z: -40 }, 2), s);
});
test("paused tick does not advance time or position", () => {
  const s = newSprint();
  assert.equal(advanceSprint(s, { x: 7, z: 12 }, 0), s);
});
test("cancel prevents teleport progress", () => {
  const s = cancelSprint(newSprint(), "Quick travel");
  assert.equal(s.status, "cancelled");
  assert.equal(advanceSprint(s, { x: 7, z: -24 }, 1), s);
});
test("missing a gate laterally does not count", () => {
  const s = { ...newSprint(), previous: { x: 11, z: 23 } };
  assert.equal(advanceSprint(s, { x: 11, z: 9 }, 1).next, 0);
});
