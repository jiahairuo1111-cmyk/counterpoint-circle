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
  assert.match(html, /Know your nature/);
  assert.match(html, /Meet your complement/);
  assert.match(html, /Some people mirror you/);
  assert.match(html, /Some people balance you/);
  assert.match(html, /Ancient Eastern wisdom helps reveal the difference/);
  assert.match(html, /Compatibility is not always similarity/);
  assert.match(html, /Bazi is only the method/);
  assert.match(html, /Five ways of moving/);
  assert.match(html, /Five Elements profile/);
  assert.match(html, /She brings Water and Metal/);
  assert.match(html, /Solar-term boundaries/);
  assert.match(html, /people\/hero-portrait\.png/);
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
  assert.match(html, /知己之性/);
  assert.match(html, /遇见相补之人/);
  assert.match(html, /不是算命网站/);
  assert.match(html, /合序的想法/);
  assert.match(html, /八字只是方法/);
  assert.match(html, /节气定月/);
  assert.match(html, /生成我的五行名片/);
  assert.match(html, /换日口径/);
  assert.match(html, /子初换日/);
  assert.match(html, /href="\/"/);
});
