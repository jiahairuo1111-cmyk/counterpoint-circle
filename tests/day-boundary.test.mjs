import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { Solar } from "lunar-javascript";

function pillarsAt(hour, minute, sect) {
  const eight = Solar.fromYmdHms(1988, 2, 15, hour, minute, 0)
    .getLunar()
    .getEightChar();
  eight.setSect(sect);
  return [eight.getYear(), eight.getMonth(), eight.getDay(), eight.getTime()];
}

test("makes the 23:00 day-boundary convention explicit and reproducible", () => {
  const civilMidnight = pillarsAt(23, 30, 2);
  const ziHour = pillarsAt(23, 30, 1);

  assert.equal(civilMidnight[0], ziHour[0]);
  assert.equal(civilMidnight[1], ziHour[1]);
  assert.notEqual(civilMidnight[2], ziHour[2]);

});

test("shared calculator maps the published convention choices to the library", async () => {
  const source = await readFile(new URL("../lib/bazi.ts", import.meta.url), "utf8");
  assert.match(source, /eight\.setSect\(dayBoundary === "zi-hour" \? 1 : 2\)/);
  assert.match(source, /conventionSensitive: hour === 23/);
});
