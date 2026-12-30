const FORMAT = { month: "short", year: "numeric" };

/**
 * Formats a stored month for display, such as "2026-10" as "Oct 2026". A bare
 * year, used when the month is unknown, is returned as it is.
 *
 * @param {string} date Date in "YYYY-MM" or "YYYY" form.
 * @returns {string} The date as shown on the page.
 */
export function formatMonth(date) {
  if (/^\d{4}$/.test(date)) return date;

  // A PlainYearMonth in the ISO calendar cannot be formatted in a locale whose
  // calendar is Gregorian; a PlainDate can.
  return Temporal.PlainYearMonth.from(date).toPlainDate({ day: 1 }).toLocaleString("en", FORMAT);
}
