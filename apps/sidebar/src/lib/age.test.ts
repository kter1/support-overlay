import { describe, it, expect } from "vitest";
import { formatAge } from "./age";

const NOW = Date.parse("2026-12-14T12:00:00Z");
const ago = (ms: number) => new Date(NOW - ms).toISOString();
const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

describe("formatAge", () => {
  it("says 'just now' under a minute", () => {
    expect(formatAge(ago(30_000), NOW)).toBe("just now");
  });

  it("counts minutes, singular and plural", () => {
    expect(formatAge(ago(1 * MIN), NOW)).toBe("1 minute ago");
    expect(formatAge(ago(59 * MIN), NOW)).toBe("59 minutes ago");
  });

  it("switches to hours at an hour, and stays in hours under two days", () => {
    expect(formatAge(ago(1 * HOUR), NOW)).toBe("1 hour ago");
    expect(formatAge(ago(47 * HOUR + 59 * MIN), NOW)).toBe("47 hours ago");
  });

  it("switches to days at two days", () => {
    expect(formatAge(ago(2 * DAY), NOW)).toBe("2 days ago");
    // The seeded #10004 ticket is 21 days old; it used to read "30241m ago".
    expect(formatAge(ago(21 * DAY), NOW)).toBe("21 days ago");
  });

  it("treats a timestamp slightly in the future as just now", () => {
    expect(formatAge(new Date(NOW + 5 * MIN).toISOString(), NOW)).toBe("just now");
  });

  it("returns null for an unreadable timestamp instead of NaN", () => {
    expect(formatAge("not a date", NOW)).toBeNull();
  });
});
