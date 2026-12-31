import { describe, expect, it } from "vitest";

import { compareFiles, pageLines } from "../lib/site-diff.js";

const site = (files) =>
  new Map(Object.entries(files).map(([path, text]) => [path, Buffer.from(text)]));

describe("pageLines", () => {
  it("keeps a sentence and its links on one line", () => {
    expect(pageLines('<ul>\n<li>I edit\n <a href="/x">a spec</a>.</li></ul>')).toEqual([
      "<ul>",
      "<li>",
      'I edit <a href="/x">a spec</a>.',
      "</li>",
      "</ul>",
    ]);
  });

  it("does not take a block tag for an inline one that starts the same", () => {
    expect(pageLines("<article>Text</article>")).toEqual(["<article>", "Text", "</article>"]);
  });

  it("ignores rewrapped source", () => {
    expect(pageLines("<p>one\n  two</p>")).toEqual(pageLines("<p>one two</p>"));
  });
});

describe("compareFiles", () => {
  it("sorts files into added, removed and changed", () => {
    const before = site({ "index.html": "a", "uses/index.html": "b", CNAME: "same" });
    const after = site({ "index.html": "changed", "new/index.html": "c", CNAME: "same" });
    expect(compareFiles(before, after)).toEqual({
      added: ["new/index.html"],
      removed: ["uses/index.html"],
      changed: ["index.html"],
    });
  });

  it("finds nothing between equal builds", () => {
    const build = site({ "index.html": "a" });
    expect(compareFiles(build, build)).toEqual({ added: [], removed: [], changed: [] });
  });
});
