const FORMAT = { month: "short", year: "numeric" };

/**
 * Formats a stored month for display, such as "2026-10" as "Oct 2026".
 *
 * @param {string} month Month in "YYYY-MM" form.
 * @returns {string} The month as shown on the page.
 */
export function formatMonth(month) {
  // A PlainYearMonth in the ISO calendar cannot be formatted in a locale whose
  // calendar is Gregorian; a PlainDate can.
  return Temporal.PlainYearMonth.from(month).toPlainDate({ day: 1 }).toLocaleString("en", FORMAT);
}
