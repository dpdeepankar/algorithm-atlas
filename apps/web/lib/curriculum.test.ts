import { describe, expect, it } from "vitest";
import { dsaModules } from "./curriculum";

describe("DSA curriculum", () => {
  it("has unique, ordered module identifiers", () => {
    const ids = dsaModules.map((module) => module.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual(["01", "02", "03", "04", "05", "06"]);
  });

  it("publishes all 64 lessons across the six modules", () => {
    expect(dsaModules[0]?.level).toBe("Foundation");
    expect(dsaModules[1]?.level).toBe("Core");
    expect(dsaModules.at(-1)?.level).toBe("Advanced");
    expect(dsaModules.map((module) => module.lessonCount)).toEqual([12, 10, 12, 9, 9, 12]);
    expect(dsaModules.reduce((sum, module) => sum + module.lessonCount, 0)).toBe(64);
  });

  it("does not contain empty modules", () => {
    expect(dsaModules.every((module) => module.title.length > 0 && module.topics.length > 0)).toBe(true);
  });
});
