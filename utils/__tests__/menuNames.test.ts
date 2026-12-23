// @vitest-environment node

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const docs = fileURLToPath(new URL("../../content/docs", import.meta.url));
const pages = readdirSync(docs, { recursive: true, encoding: "utf8" }).filter((path) =>
  path.endsWith(".md")
);

const oldMenuNames = [
  /System → (Health|Storage|Jobs)/,
  /\*\*System\*\* (from|page|row|tab)\b/,
  /\*\*Users\*\* page\b|\bUsers page\b/,
  /\*\*(Health|Storage|Jobs|Network|Features)\*\* tab/,
  /\b(Health|Storage|Jobs|Network|Features) tab\b/,
  /Settings → Network → This phone/,
];

describe("menu names in the docs", () => {
  it.each(pages)("%s uses the Settings sections, not the old System and Users menus", (path) => {
    const text = readFileSync(join(docs, path), "utf8")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/\s+/g, " ");
    expect(oldMenuNames.filter((name) => name.test(text)).map(String)).toEqual([]);
  });
});
