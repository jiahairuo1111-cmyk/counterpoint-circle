import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL(`../dist/server/index.js?test=${Date.now()}-${encodeURIComponent(path)}`, import.meta.url);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

test("server-renders the international English product by default", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html/i);
  const html = await response.text();
  assert.match(html, /HE XU/);
  assert.match(html, /Don’t find someone like you/);
  assert.match(html, /Find someone who balances you/);
  assert.match(html, /Solar terms, not shortcuts/);
  assert.match(html, /Create my element profile/);
  assert.match(html, /Day boundary convention/);
  assert.match(html, /23:00 start of the Zi hour/);
  assert.match(html, /href="\/zh"/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/);
});

test("preserves a complete Chinese experience at /zh", async () => {
  const response = await render("/zh");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /不是用八字定义你/);
  assert.match(html, /准确从哪里来/);
  assert.match(html, /节气定月/);
  assert.match(html, /生成我的五行名片/);
  assert.match(html, /换日口径/);
  assert.match(html, /子初换日/);
  assert.match(html, /href="\/"/);
});