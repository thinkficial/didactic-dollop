import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const headings = (text) => [...text.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)]
  .map((match) => match[1].replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());

for (const [page, count] of [["Academy", 16], ["Management", 9], ["Services", 11]]) {
  test(`${page} retains original course, profile, or service headings`, () => {
    const original = headings(read(`../../${page.toLowerCase()}.html`));
    const migrated = headings(read(`../src/pages/${page}/${page}Page.jsx`));
    assert.equal(migrated.length, count);
    assert.deepEqual(migrated, original);
  });
}

const plain = (text) => text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
const cards = (text, className) => [...text.matchAll(new RegExp(`<article[^>]*class(?:Name)?="[^"]*${className}[^"]*"[^>]*>([\\s\\S]*?)<\\/article>`, "g"))]
  .map((match) => ({ name: plain(match[1].match(/<h3[^>]*>([\s\S]*?)<\/h3>/)[1]), description: plain(match[1].match(/<p[^>]*>([\s\S]*?)<\/p>/)[1]) }));
for (const [page, className] of [["Academy", "course-card"], ["Management", "management-card"]]) {
  test(`${page} retains original course descriptions or team roles`, () => {
    assert.deepEqual(cards(read(`../src/pages/${page}/${page}Page.jsx`), className), cards(read(`../../${page.toLowerCase()}.html`), className));
  });
}
