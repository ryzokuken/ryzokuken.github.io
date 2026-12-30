import { isMonthOver } from "../src/js/month.js";

function isUndelivered(talk) {
  return talk.title.includes("*");
}

function isUpcoming(talk, now) {
  return !isUndelivered(talk) && !isMonthOver(talk.date, now);
}

/** Flattens the year groups of talks.json into one list, earliest talk first. */
export function allTalks(years) {
  return years.flatMap((year) => year.talks).toSorted((a, b) => a.date.localeCompare(b.date));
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
