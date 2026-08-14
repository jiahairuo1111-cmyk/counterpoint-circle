import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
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
  assert.match(html, /COUNTERPOINT/);
  assert.match(html, /Know your nature/);
  assert.match(html, /Meet your complement/);
  assert.match(html, /Some people mirror you/);
  assert.match(html, /Others bring what you naturally lack/);
  assert.match(html, /Counterpoint uses the Five Elements to reveal the difference/);
  assert.match(html, /Different by nature. Balanced together/);
  assert.match(html, /Enter your birth details to discover your elemental pattern/);
  assert.match(html, /People do not need to be alike to bring one another into balance/);
  assert.match(html, /Bazi is only the method/);
  assert.match(html, /How the method works/);
  assert.match(html, /Five distinct ways of/);
  assert.match(html, /Five Elements profile/);
  assert.match(html, /Amara brings Fire and momentum/);
  assert.match(html, /Laleh brings Water, reflection and Metal clarity/);
  assert.match(html, /Together, their visible pattern becomes more balanced/);
  assert.match(html, /Solar-term boundaries/);
  assert.match(html, /people\/hero-counterpoint-pair-v3\.png/);
  assert.match(html, /May find balance with Water \+ Metal/);
  assert.match(html, /Meet their complement/);
  assert.match(html, /Who might bring her into balance\?/);
  assert.doesNotMatch(html, /brand-seal|>合</);
  assert.match(html, /Find my complement/);
  assert.match(html, /This prototype uses civil midnight \(00:00\) for the day boundary/);
  assert.match(html, /Current prototype: supports birth data recorded in China Standard Time/);
  assert.match(html, /Automatic birthplace timezone handling, historical daylight-saving rules/);
  assert.doesNotMatch(html, /Birthplace <small>Not yet used/);
  assert.doesNotMatch(html, /Bazi is a method/);
  assert.match(html, /href="\/zh"/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/);
});

test("the result interface does not present an arbitrary compatibility percentage", async () => {
  const english = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  const chinese = await readFile(new URL("../app/zh/page.tsx", import.meta.url), "utf8");
  for (const source of [english, chinese]) {
    assert.match(source, /complement-label/);
    assert.doesNotMatch(source, /person\.score}<small>%/);
    assert.doesNotMatch(source, /score-formula/);
  }
  assert.match(english, /A PRIVATE TWO-PERSON SESSION/);
  assert.match(english, /Bring a second/);
  assert.match(english, /This prototype keeps both inputs in this browser only/);
  assert.match(english, /Nothing is saved, shared or used to make a decision about either person/);
  assert.match(english, /A shared pattern will appear here/);
});

test("preserves a complete Chinese experience at /zh", async () => {
  const response = await render("/zh");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /知己之性/);
  assert.match(html, /遇见相补之人/);
  assert.match(html, /不是算命网站/);
  assert.match(html, /COUNTERPOINT 的想法/);
  assert.match(html, /八字只是方法/);
  assert.match(html, /节气定月/);
  assert.match(html, /生成我的五行名片/);
  assert.match(html, /民用午夜（00:00）换日/);
  assert.match(html, /href="\/"/);
});
