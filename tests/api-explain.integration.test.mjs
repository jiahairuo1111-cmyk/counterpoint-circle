import assert from "node:assert/strict";
import test from "node:test";

async function worker() {
  const workerUrl = new URL(`../dist/server/index.js?api-test=${Date.now()}`, import.meta.url);
  return (await import(workerUrl.href)).default;
}

test("the deployed API contract fails safely when DeepSeek is not configured", async () => {
  const app = await worker();
  const response = await app.fetch(new Request("http://localhost/api/explain", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({}),
  }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });

  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: "AI explanation is not configured yet." });
});
