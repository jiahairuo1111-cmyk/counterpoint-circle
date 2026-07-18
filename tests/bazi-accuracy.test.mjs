import assert from "node:assert/strict";
import test from "node:test";
import { Solar } from "lunar-javascript";

function pillars(year, month, day, hour, minute = 0) {
  const eight = Solar.fromYmdHms(year, month, day, hour, minute, 0)
    .getLunar()
    .getEightChar();
  return [eight.getYear(), eight.getMonth(), eight.getDay(), eight.getTime()];
}

test("matches the published reference chart for 1986-05-29 00:00", () => {
  assert.deepEqual(pillars(1986, 5, 29, 0), ["丙寅", "癸巳", "癸酉", "壬子"]);
});

test("uses two-hour earthly-branch periods", () => {
  assert.equal(pillars(1994, 8, 18, 14)[3][1], "未");
  assert.equal(pillars(1994, 8, 18, 15)[3][1], "申");
});

test("uses solar-term boundaries rather than lunar-month boundaries", () => {
  const before = pillars(2024, 2, 4, 8);
  const after = pillars(2024, 2, 5, 8);
  assert.notEqual(before[0], after[0], "year pillar should change around Li Chun");
  assert.notEqual(before[1], after[1], "month pillar should change around Li Chun");
});

test("always returns four valid stem-branch pillars", () => {
  for (const sample of [[1900,1,1,12],[2000,2,29,23],[2099,12,31,6]]) {
    const result = pillars(...sample);
    assert.equal(result.length, 4);
    result.forEach((pillar) => assert.match(pillar, /^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]$/));
  }
});
