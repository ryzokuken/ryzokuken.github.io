// Reports how two builds of the site differ, for reviewing a pull request.
//
//   pnpm report <before> <after> <output>
//
// Writes report.md to <output>, plus before and after screenshots of every page
// that looks different. Uses the installed Chrome, or the browser at CHROME_PATH.
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, relative, resolve, sep } from "node:path";

import { chromium } from "playwright-core";

import { compareFiles, pageLines } from "../lib/site-diff.js";

const MAX_DIFF_LINES = 200;
const TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".woff2": "font/woff2",
};
const VIEWS = {
  desktop: { viewport: { width: 1280, height: 900 }, colorScheme: "light" },
  dark: { viewport: { width: 1280, height: 900 }, colorScheme: "dark" },
  phone: { viewport: { width: 390, height: 844 }, colorScheme: "light" },
};

function readSite(directory) {
  const files = readdirSync(directory, { recursive: true })
    .map((path) => join(directory, path))
    .filter((path) => statSync(path).isFile());
  return new Map(
    files.map((path) => [relative(directory, path).replaceAll(sep, "/"), readFileSync(path)]),
  );
}

async function serve(files) {
  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname).slice(1);
    const body = files.get(path);
    response.writeHead(body ? 200 : 404, { "Content-Type": TYPES[extname(path)] ?? "text/plain" });
    response.end(body);
  });
  await new Promise((ready) => {
    server.listen(0, "127.0.0.1", ready);
  });
  return { origin: `http://127.0.0.1:${server.address().port}`, close: () => server.close() };
}

/** Takes full-page screenshots, keyed "page view". Other hosts are blocked, so they can't vary. */
async function photograph(browser, files, pages) {
  const shots = new Map();
  const { origin, close } = await serve(files);
  const photographView = async ([view, options]) => {
    const context = await browser.newContext({ ...options, reducedMotion: "reduce" });
    await context.route(
      (url) => url.origin !== origin,
      (route) => route.abort(),
    );
    const page = await context.newPage();
    for (const path of pages.filter((name) => files.has(name))) {
      await page.goto(`${origin}/${path}`, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      const shot = await page.screenshot({ fullPage: true, animations: "disabled" });
      shots.set(`${path} ${view}`, shot);
    }
    await context.close();
  };
  await Promise.all(Object.entries(VIEWS).map(photographView));
  close();
  return shots;
}

function diffPage(before, after) {
  const directory = join(tmpdir(), `site-diff-${process.pid}`);
  mkdirSync(directory, { recursive: true });
  const [old, new_] = [before, after].map((html, index) => {
    const file = join(directory, `${index}.txt`);
    writeFileSync(file, `${pageLines(html.toString()).join("\n")}\n`);
    return file;
  });
  const args = ["diff", "--no-index", "--no-color", "--no-ext-diff", "--unified=0", old, new_];
  const { stdout, status, stderr } = spawnSync("git", args, { encoding: "utf8" });
  if (status > 1 || status === null) throw new Error(`git diff failed: ${stderr}`);
  // The first four lines name the temporary files.
  const lines = stdout
    .split("\n")
    .slice(4)
    .filter((line) => line && !line.startsWith("@@"));
  const rest = lines.length - MAX_DIFF_LINES;
  if (rest > 0) lines.splice(MAX_DIFF_LINES, rest, `… and ${rest} more lines`);
  return lines.length > 0 ? lines.join("\n") : "Only spacing in the source changed.";
}

const list = (title, items) =>
  items.length > 0 ? [`### ${title}`, "", ...items.map((item) => `- ${item}`), ""] : [];

const shotName = (path, view) =>
  `${path.replace(/(\/?index)?\.html$/, "").replaceAll("/", "-") || "home"}-${view}`;

/** Saves the shots of every page that looks different, and lists the ones in both builds. */
function saveShots(shotsBefore, shotsAfter, output) {
  const views = new Map();
  const save = (shots, key, suffix) => {
    if (!shots.has(key)) return;
    writeFileSync(join(output, `${shotName(...key.split(" "))}-${suffix}.png`), shots.get(key));
  };
  for (const key of new Set([...shotsBefore.keys(), ...shotsAfter.keys()])) {
    const inBoth = shotsBefore.has(key) && shotsAfter.has(key);
    if (inBoth && shotsBefore.get(key).equals(shotsAfter.get(key))) continue;
    save(shotsBefore, key, "before");
    save(shotsAfter, key, "after");
    const [path, view] = key.split(" ");
    if (inBoth) views.set(path, [...(views.get(path) ?? []), view]);
  }
  return [...views].map(([path, names]) => `\`${path}\` (${names.toSorted().join(", ")})`);
}

const [beforeDirectory, afterDirectory, outputDirectory] = process.argv
  .slice(2)
  .map((path) => resolve(path));
if (!outputDirectory) throw new Error("Usage: pnpm report <before> <after> <output>");
mkdirSync(outputDirectory, { recursive: true });

const before = readSite(beforeDirectory);
const after = readSite(afterDirectory);
const { added, removed, changed } = compareFiles(before, after);
const isPage = (path) => path.endsWith(".html");
const pages = [...new Set([...before.keys(), ...after.keys()])].filter(isPage).toSorted();

const { CHROME_PATH } = process.env;
const browser = await chromium.launch(
  CHROME_PATH ? { executablePath: CHROME_PATH } : { channel: "chrome" },
);
const [shotsBefore, shotsAfter] = await Promise.all([
  photograph(browser, before, pages),
  photograph(browser, after, pages),
]);
await browser.close();

const code = (paths) => paths.map((path) => `\`${path}\``);
const same = added.length + removed.length + changed.length === 0;
const report = [
  "## What this changes on the site",
  "",
  ...(same ? ["Nothing. Both builds are identical.", ""] : []),
  ...list("Removed", code(removed)),
  ...list("Added", code(added)),
  ...list("Pages that look different", saveShots(shotsBefore, shotsAfter, outputDirectory)),
  ...list("Other files changed", code(changed.filter((path) => !isPage(path)))),
  ...changed
    .filter(isPage)
    .flatMap((path) => [
      `### Text and markup: \`${path}\``,
      "",
      "``````diff",
      diffPage(before.get(path), after.get(path)),
      "``````",
      "",
    ]),
];
writeFileSync(join(outputDirectory, "report.md"), report.join("\n"));
