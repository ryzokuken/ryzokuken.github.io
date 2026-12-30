import { describe, expect, it } from "vitest";

import { allTalks, deliveredTalks, pastTalks, upcomingTalks } from "../lib/talks.js";
import years from "../src/_data/talks.json" with { type: "json" };
import { isMonthOver } from "../src/js/month.js";

const talk = (title, date) => ({ title, date });
const titles = (talks) => talks.map(({ title }) => title);

describe("isMonthOver", () => {
  it("ends a month only once the next one starts", () => {
    expect(isMonthOver("2026-10", new Date(2026, 9, 31, 23, 59))).toBe(false);
    expect(isMonthOver("2026-10", new Date(2026, 10, 1))).toBe(true);
  });

  it("compares across years", () => {
    expect(isMonthOver("2026-12", new Date(2027, 0, 1))).toBe(true);
    expect(isMonthOver("2027-01", new Date(2026, 11, 31))).toBe(false);
  });
});

describe("sorting talks by date", () => {
  const now = new Date(2026, 9, 15);
  const talks = allTalks([
    { year: "2027", talks: [talk("Next year", "2027-01"), talk("Called off\\*", "2027-02")] },
    { year: "2026", talks: [talk("Last month", "2026-09"), talk("This month", "2026-10")] },
    { year: "2025", talks: [talk("Missed\\*", "2025-05"), talk("Last year", "2025-06")] },
  ]);

  it("lists upcoming talks soonest first, without undelivered ones", () => {
    expect(titles(upcomingTalks(talks, now))).toEqual(["This month", "Next year"]);
  });

  it("puts every other talk in the past", () => {
    expect(titles(pastTalks(talks, now))).toEqual([
      "Missed\\*",
      "Last year",
      "Last month",
      "Called off\\*",
    ]);
  });

  it("leaves undelivered talks out of the delivered ones", () => {
    expect(titles(deliveredTalks(talks, now))).toEqual(["Last year", "Last month"]);
  });
});

describe("talks.json", () => {
  it.each(years)("dates every $year talk as YYYY-MM, in order", ({ year, talks }) => {
    const dates = talks.map(({ date }) => date);
    for (const date of dates) expect(date).toMatch(new RegExp(`^${year}-(0[1-9]|1[0-2])$`));
    expect(dates).toEqual(dates.toSorted());
  });
});
