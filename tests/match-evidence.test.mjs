import assert from "node:assert/strict";
import test from "node:test";
import { matchEvidence } from "../lib/match.js";

test("returns the exact visible contributions used to calculate a match", () => {
  const profile = { 木: 1, 火: 0, 土: 3, 金: 2, 水: 2 };
  const candidate = { 木: 5, 火: 4, 土: 1, 金: 3, 水: 0 };
  const evidence = matchEvidence(profile, candidate);

  assert.equal(evidence.complementUnits, 25);
  assert.equal(evidence.overlapUnits, 0);
  assert.equal(evidence.rawScore, 117);
  assert.equal(evidence.score, 96, "the visible maximum is applied after rounding");
  assert.deepEqual(
    evidence.elements.find((element) => element.key === "火"),
    { key: "火", profileCount: 0, candidateCount: 4, need: 3, complementUnits: 12, overlapUnits: 0 },
  );
});

test("subtracts visible overload before applying the score bounds", () => {
  const profile = { 木: 5, 火: 1, 土: 1, 金: 1, 水: 0 };
  const candidate = { 木: 4, 火: 0, 土: 0, 金: 0, 水: 0 };
  const evidence = matchEvidence(profile, candidate);

  assert.equal(evidence.complementUnits, 0);
  assert.equal(evidence.overlapUnits, 1);
  assert.equal(evidence.rawScore, 70);
  assert.equal(evidence.score, 70);
});
