import { describe, expect, it } from "vitest";

import { formatMonth } from "../lib/months.js";
import podcasts from "../src/_data/podcasts.json" with { type: "json" };

describe("formatMonth", () => {
  it("shows a stored month as a short name and year", () => {
    expect(formatMonth("2026-10")).toBe("Oct 2026");
    expect(formatMonth("2027-01")).toBe("Jan 2027");
  });

  it("keeps a bare year", () => {
    expect(formatMonth("2023")).toBe("2023");
  });

  it("rejects anything that is not a month", () => {
    expect(() => formatMonth("Oct 2026")).toThrow(RangeError);
    expect(() => formatMonth("2026-13")).toThrow(RangeError);
  });
});

describe("podcasts.json", () => {
  it("dates every episode as YYYY-MM or YYYY, in order", () => {
    const dates = podcasts.map(({ date }) => date);
    for (const date of dates) expect(date).toMatch(/^\d{4}(-(0[1-9]|1[0-2]))?$/);
    expect(dates).toEqual(dates.toSorted());
  });
});
