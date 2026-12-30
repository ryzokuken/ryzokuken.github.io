import { isMonthOver } from "../src/js/month.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * Converts a talk date to a sortable month.
 *
 * @param {string} date Talk date in "Mon YYYY" form, such as "Oct 2026".
 * @returns {string} The month in "YYYY-MM" form, such as "2026-10".
 */
export function monthKey(date) {
  const match = /^([A-Z][a-z]{2}) (\d{4})$/.exec(date);
  const month = match ? MONTHS.indexOf(match[1]) : -1;
  if (month === -1) {
    throw new Error(`monthKey: "${date}" is not a "Mon YYYY" date such as "Oct 2026"`);
  }
  return `${match[2]}-${String(month + 1).padStart(2, "0")}`;
}

function isUndelivered(talk) {
  return talk.title.includes("*");
}

function isUpcoming(talk, now) {
  return !isUndelivered(talk) && !isMonthOver(monthKey(talk.date), now);
}

/** Flattens the year groups of talks.json into one list, earliest talk first. */
export function allTalks(years) {
  return years
    .flatMap((year) => year.talks)
    .toSorted((a, b) => monthKey(a.date).localeCompare(monthKey(b.date)));
}

/** Keeps the talks that are still to come. */
export function upcomingTalks(talks, now) {
  return talks.filter((talk) => isUpcoming(talk, now));
}

/** Keeps the talks whose time has passed, and undelivered ones of any date. */
export function pastTalks(talks, now) {
  return talks.filter((talk) => !isUpcoming(talk, now));
}

/** Keeps the past talks that took place. */
export function deliveredTalks(talks, now) {
  return pastTalks(talks, now).filter((talk) => !isUndelivered(talk));
}
