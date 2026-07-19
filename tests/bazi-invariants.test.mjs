import assert from "node:assert/strict";
import test from "node:test";
import { BirthInputError, calculateBazi } from "../lib/bazi.ts";

const samples = [
  ["1900-01-01", "12:00"],
  ["2000-02-29", "23:30"],
  ["2025-01-01", "00:00"],
  ["2025-12-31", "14:59"],
];

test("the same birth details always produce the same chart and eight valid element counts", () => {
  for (const [date, time] of samples) {
    const first = calculateBazi(date, time);
    const second = calculateBazi(date, time);
    assert.deepEqual(first, second);
    assert.equal(first.pillars.length, 4);
    const counts = Object.values(first.elements);
    assert.equal(counts.length, 5);
    assert.ok(counts.every((count) => Number.isInteger(count) && count >= 0 && count <= 8));
    assert.equal(counts.reduce((total, count) => total + count, 0), 8);
  }
});

test("relevant time boundaries change the deterministic chart and record their convention", () => {
  const beforeHourBoundary = calculateBazi("2025-12-31", "14:59");
  const afterHourBoundary = calculateBazi("2025-12-31", "15:00");
  assert.notEqual(beforeHourBoundary.pillars[3], afterHourBoundary.pillars[3]);

  const midnight = calculateBazi("2000-02-29", "23:30", "midnight");
  const ziHour = calculateBazi("2000-02-29", "23:30", "zi-hour");
  assert.equal(midnight.conventionSensitive, true);
  assert.equal(ziHour.conventionSensitive, true);
  assert.notEqual(midnight.pillars[2], ziHour.pillars[2]);
});

test("rejects impossible calendar dates, invalid times, and future birth dates", () => {
  for (const [date, time] of [["2025-02-30", "12:00"], ["2025-01-01", "24:00"], ["2099-01-01", "12:00"]]) {
    assert.throws(() => calculateBazi(date, time), BirthInputError);
  }
});
