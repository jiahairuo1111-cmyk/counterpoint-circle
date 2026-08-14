import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

test("DeepSeek explanation layer locks the model to deterministic evidence", async () => {
  const source = await readFile(new URL("../app/api/explain/route.ts", import.meta.url), "utf8");
  const evidenceSource = await readFile(new URL("../lib/explanation.ts", import.meta.url), "utf8");
  assert.match(source, /const MODEL = "deepseek-v4-flash"/);
  assert.match(source, /thinking: \{ type: "disabled" \}/);
  assert.match(source, /isExplainRequest/);
  assert.match(source, /invent a compatibility percentage/);
  assert.match(evidenceSource, /recalculate or alter pillars/);
  assert.match(evidenceSource, /claim scientific validity/);
  assert.match(source, /DEEPSEEK_API_KEY/);
  assert.match(source, /https:\/\/api\.deepseek\.com\/chat\/completions/);
});
