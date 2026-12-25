import { describe, expect, it } from "vitest";
import { formatBuildTime } from "./build-info";

describe("build time formatting", () => {
  it("formats timestamps in UTC+8", () => {
    expect(formatBuildTime(new Date("2026-12-24T16:00:00Z"))).toBe(
      "2026-12-25 00:00:00",
    );
    expect(formatBuildTime(new Date("2026-12-25T04:05:06Z"))).toBe(
      "2026-12-25 12:05:06",
    );
  });
});
