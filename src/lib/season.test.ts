import { afterEach, describe, expect, it, vi } from "vitest";

import { SEASON_SCRIPT } from "./season";

/** Runs the inline script as the browser would on that day. */
function seasonOn(year: number, month: number, day: number) {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(year, month - 1, day, 12));
  const dataset: { season?: string } = {};
  new Function("document", SEASON_SCRIPT)({ documentElement: { dataset } });
  return dataset.season;
}

describe("SEASON_SCRIPT", () => {
  afterEach(() => vi.useRealTimers());

  it("is on from December 1 to January 6", () => {
    expect(seasonOn(2026, 12, 1)).toBe("navidad");
    expect(seasonOn(2026, 12, 31)).toBe("navidad");
    expect(seasonOn(2027, 1, 6)).toBe("navidad");
  });

  it("is off the rest of the year", () => {
    expect(seasonOn(2026, 11, 30)).toBeUndefined();
    expect(seasonOn(2027, 1, 7)).toBeUndefined();
    expect(seasonOn(2027, 7, 15)).toBeUndefined();
  });
});
