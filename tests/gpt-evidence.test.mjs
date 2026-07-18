import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

test("GPT-5.6 explanation layer locks the model to deterministic evidence", async () => {
  const source = await readFile(new URL("../app/api/explain/route.ts", import.meta.url), "utf8");
  assert.match(source, /const MODEL = "gpt-5\.6"/);
  assert.match(source, /verified_chart/);
  assert.match(source, /deterministic_match/);
  assert.match(source, /score evidence/);
  assert.match(source, /recalculate or alter pillars/);
  assert.match(source, /claim scientific validity/);
  assert.match(source, /OPENAI_API_KEY/);
  assert.match(source, /https:\/\/api\.openai\.com\/v1\/responses/);
});
