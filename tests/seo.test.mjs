// Checks de SEO para learning-journey.html. Correr: node --test tests/*.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const U = "https://eversonrubira.github.io";
const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const lj = read("learning-journey.html");
const home = read("index.html");

test("learning-journey não tem noindex nem nofollow", () => {
  const robots = [...lj.matchAll(/<meta[^>]+name=["']robots["'][^>]*>/gi)].map((m) => m[0]);
  for (const r of robots) assert.doesNotMatch(r, /noindex|nofollow|none/i);
});

test("canonical aponta para a URL pública da página", () => {
  const m = lj.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i);
  assert.ok(m, "falta canonical");
  assert.equal(m[1], `${U}/learning-journey.html`);
});

test("title, description e exatamente um h1", () => {
  assert.match(lj, /<title>[^<]{10,}<\/title>/);
  const d = lj.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)["']/i);
  assert.ok(d, "falta description");
  assert.ok(d[1].length >= 50 && d[1].length <= 160, `description com ${d[1].length} chars`);
  assert.equal((lj.match(/<h1[\s>]/gi) || []).length, 1);
});

test("sitemap.xml inclui a página e exclui o roadmap privado", () => {
  const x = read("sitemap.xml");
  assert.match(x, /<urlset[^>]+sitemaps\.org\/schemas\/sitemap\/0\.9/);
  const locs = [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.includes(`${U}/learning-journey.html`));
  assert.ok(locs.includes(`${U}/`));
  assert.ok(!locs.some((l) => l.includes("roadmap-ia")));
});

test("robots.txt permite crawling e aponta para o sitemap", () => {
  const r = read("robots.txt");
  assert.doesNotMatch(r, /^\s*Disallow:\s*\/\s*$/im);
  assert.match(r, new RegExp(`^Sitemap:\\s*${U}/sitemap\\.xml\\s*$`, "im"));
});

test("a home tem link crawlable e visível para learning-journey", () => {
  const foot = home.match(/<footer[\s\S]*?<\/footer>/i);
  assert.ok(foot, "sem footer");
  assert.match(foot[0], /<a[^>]+href=["']\/learning-journey\.html["']/i);
  assert.doesNotMatch(foot[0], /hidden/i);
});

test("links internos absolutos apontam para ficheiros existentes", () => {
  for (const [name, html] of [["index.html", home], ["learning-journey.html", lj]]) {
    for (const m of html.matchAll(/<a[^>]+href=["']\/([^"'#?]+\.html)["']/gi)) {
      assert.ok(existsSync(new URL(`../${m[1]}`, import.meta.url)), `${name}: link quebrado /${m[1]}`);
    }
  }
});

test("a secção de trajetória convida a abrir a Learning Journey", () => {
  const sec = home.match(/<section id="journey"[\s\S]*?<\/section>/i);
  assert.ok(sec, "sem secção journey");
  assert.match(sec[0], /<a[^>]+href=["']\/learning-journey\.html["']/i);
});
