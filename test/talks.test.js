import { describe, expect, it } from "vitest";

import { allTalks, deliveredTalks, monthKey, pastTalks, upcomingTalks } from "../lib/talks.js";
import years from "../src/_data/talks.json" with { type: "json" };
import { isMonthOver } from "../src/js/month.js";

const talk = (title, date) => ({ title, date });
const titles = (talks) => talks.map(({ title }) => title);

describe("monthKey", () => {
  it("turns a talk date into a sortable month", () => {
    expect(monthKey("Oct 2026")).toBe("2026-10");
    expect(monthKey("Jan 2027")).toBe("2027-01");
  });

  it("rejects dates outside the Mon YYYY convention", () => {
    expect(() => monthKey("October 2026")).toThrow(/Mon YYYY/);
    expect(() => monthKey("2026")).toThrow(/Mon YYYY/);
  });
});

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
    { year: "2027", talks: [talk("Next year", "Jan 2027"), talk("Called off\\*", "Feb 2027")] },
    { year: "2026", talks: [talk("Last month", "Sep 2026"), talk("This month", "Oct 2026")] },
    { year: "2025", talks: [talk("Missed\\*", "May 2025"), talk("Last year", "Jun 2025")] },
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
  it.each(years)("keeps $year in chronological order, under the right year", ({ year, talks }) => {
    const months = talks.map(({ date }) => monthKey(date));
    expect(months).toEqual(months.toSorted());
    expect(months.every((month) => month.startsWith(year))).toBe(true);
  });
});
