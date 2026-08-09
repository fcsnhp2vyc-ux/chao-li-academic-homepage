import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the academic homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Chao Li \| Academic Homepage<\/title>/i);
  assert.match(html, /Research at a glance/);
  assert.match(html, /Selected publications/i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("all primary pages respond", async () => {
  for (const path of ["/about", "/research", "/publications", "/projects", "/resources", "/cv", "/contact"]) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
  }
});

test("content remains separated from page components", async () => {
  const [profile, publications, projects] = await Promise.all([
    readFile(new URL("../data/profile.ts", import.meta.url), "utf8"),
    readFile(new URL("../data/publications.ts", import.meta.url), "utf8"),
    readFile(new URL("../data/projects.ts", import.meta.url), "utf8"),
  ]);
  assert.match(profile, /researchStatement/);
  assert.match(publications, /export const publications/);
  assert.match(projects, /export const projects/);
});
