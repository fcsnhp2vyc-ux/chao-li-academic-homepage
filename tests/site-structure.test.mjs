import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("all primary routes are present", async () => {
  const routes = [
    "app/page.tsx",
    "app/about/page.tsx",
    "app/research/page.tsx",
    "app/publications/page.tsx",
    "app/projects/page.tsx",
    "app/resources/page.tsx",
    "app/cv/page.tsx",
    "app/contact/page.tsx",
  ];

  await Promise.all(routes.map((route) => access(new URL(route, root))));
});

test("academic content remains separated from page components", async () => {
  const [profile, publications, projects] = await Promise.all([
    readFile(new URL("data/profile.ts", root), "utf8"),
    readFile(new URL("data/publications.ts", root), "utf8"),
    readFile(new URL("data/projects.ts", root), "utf8"),
  ]);

  assert.match(profile, /researchStatement/);
  assert.match(publications, /export const publications/);
  assert.match(projects, /export const projects/);
});

test("SEO and public assets are version controlled", async () => {
  await Promise.all([
    access(new URL("app/sitemap.ts", root)),
    access(new URL("app/robots.ts", root)),
    access(new URL("public/og.png", root)),
    access(new URL("public/favicon.png", root)),
    access(new URL("public/images/profile.jpg", root)),
    access(new URL("public/cv/Chao_Li_CV.pdf", root)),
  ]);
});

test("resume content replaces the primary academic placeholders", async () => {
  const [profile, publications, education] = await Promise.all([
    readFile(new URL("data/profile.ts", root), "utf8"),
    readFile(new URL("data/publications.ts", root), "utf8"),
    readFile(new URL("data/education.ts", root), "utf8"),
  ]);

  assert.match(profile, /PhD Candidate in Architecture/);
  assert.match(publications, /li-2025-full-size-subway-station/);
  assert.match(education, /The University of Tokyo/);
  assert.doesNotMatch(profile, /\[CURRENT ACADEMIC POSITION\]/);
  assert.doesNotMatch(publications, /status: "Placeholder"/);
});

test("the runtime is independent of ChatGPT Sites", async () => {
  const packageJson = await readFile(new URL("package.json", root), "utf8");
  const vercelConfig = await readFile(new URL("vercel.json", root), "utf8");

  assert.match(packageJson, /"next": "16\.3\.0"/);
  assert.doesNotMatch(packageJson, /vinext|wrangler|cloudflare|nitro/i);
  assert.match(vercelConfig, /"framework": "nextjs"/);
  await assert.rejects(access(new URL(".openai/hosting.json", root)));
});
