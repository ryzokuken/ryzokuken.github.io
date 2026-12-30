import { readdirSync, readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

const BLOG = new URL("../src/blog/", import.meta.url);
const posts = readdirSync(BLOG).filter((file) => file.endsWith(".md"));

describe("blog posts", () => {
  // Eleventy's "Last Modified" and its default both resolve to the checkout
  // time in CI, which stamps a post with the day of the latest deploy.
  it.each(posts)("%s states its publication date as YYYY-MM-DD", (file) => {
    const [, frontMatter] = readFileSync(new URL(file, BLOG), "utf8").split(/^---$/m);
    expect(frontMatter).toMatch(/^date: \d{4}-\d{2}-\d{2}$/m);
  });
});
