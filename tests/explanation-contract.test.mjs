import assert from "node:assert/strict";
import test from "node:test";
import { buildEvidence, extractChatCompletionText, isExplainRequest } from "../lib/explanation.ts";

const input = {
  chart: { pillars: ["甲子", "乙丑", "丙寅", "丁卯"], dayMaster: "丙", elements: { 木: 2, 火: 2, 土: 1, 金: 1, 水: 2 } },
  match: { name: "Amara", elements: { 木: 2, 火: 5, 土: 3, 金: 2, 水: 1 }, evidence: { base: 72, complementUnits: 5, overlapUnits: 1, rawScore: 79 } },
  language: "en",
};

test("the AI evidence payload preserves calculated data and rejects malformed client input", () => {
  assert.equal(isExplainRequest(input), true);
  assert.equal(isExplainRequest({ ...input, chart: { ...input.chart, pillars: ["甲子"] } }), false);
  assert.equal(isExplainRequest({ ...input, match: { ...input.match, elements: { 木: "two" } } }), false);

  const evidence = JSON.parse(buildEvidence(input));
  assert.deepEqual(evidence.deterministic_chart, input.chart);
  assert.deepEqual(evidence.deterministic_match_evidence, input.match);
  assert.match(evidence.interpretation_policy.forbidden.join(" "), /relationship outcomes/);
});

test("mocked chat-completions payloads extract only assistant text and fail closed otherwise", () => {
  const mockResponse = { choices: [{ message: { content: "Element Pattern: Fire is prominent." } }] };
  assert.equal(extractChatCompletionText(mockResponse), "Element Pattern: Fire is prominent.");
  assert.equal(extractChatCompletionText({ choices: [{ message: { content: { text: "ignore" } } }] }), "");
  assert.equal(extractChatCompletionText({}), "");
});
