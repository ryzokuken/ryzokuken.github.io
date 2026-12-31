/** Elements that sit inside a sentence, so their tags stay on its line. */
const INLINE = "a|abbr|b|code|em|i|small|span|strong|time";
const BLOCK_TAG = new RegExp(` ?(<(?!/?(?:${INLINE})\\b)[^>]+>) ?`, "g");

/**
 * Splits a page into lines, one per block of text or block-level tag, so that a
 * diff shows whole sentences instead of rewrapped source.
 *
 * @param {string} html
 * @returns {string[]}
 */
export function pageLines(html) {
  return html
    .replace(/\s+/g, " ")
    .replace(BLOCK_TAG, "\n$1\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

/**
 * Compares two builds of the site.
 *
 * @param {Map<string, Buffer>} before File contents by path.
 * @param {Map<string, Buffer>} after File contents by path.
 * @returns {{ added: string[], removed: string[], changed: string[] }} Sorted paths.
 */
export function compareFiles(before, after) {
  const paths = [...before.keys()].toSorted();
  return {
    added: [...after.keys()].filter((path) => !before.has(path)).toSorted(),
    removed: paths.filter((path) => !after.has(path)),
    changed: paths.filter((path) => after.has(path) && !before.get(path).equals(after.get(path))),
  };
}
