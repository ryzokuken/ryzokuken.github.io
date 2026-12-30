// Shared by the build and the browser, so both agree on when a talk is over.

/**
 * Tells whether a month lies before the month of `now`. The current month is
 * not over: a talk later this month may not have happened yet.
 *
 * @param {string} month Month in "YYYY-MM" form, such as "2026-10".
 * @param {Date} now The moment to compare against.
 * @returns {boolean} True when the whole month is over.
 */
export function isMonthOver(month, now) {
  const year = String(now.getFullYear()).padStart(4, "0");
  return month < `${year}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}
