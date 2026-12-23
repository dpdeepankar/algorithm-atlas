import { describe, expect, it } from "vitest";
import { dsaModules, dsaRegistry, ignouModules, ignouRegistry } from "./curriculum";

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

  it("keeps IGNOU MCS-208 as a separate, syllabus-mapped course", () => {
    expect(ignouRegistry.course.slug).toBe("ignou-mcs-208");
    expect(ignouModules.map((module) => module.title)).toEqual([
      "Unit 1 — Analysis of Algorithms",
      "Unit 2 — Arrays, Pointers and Structures",
    ]);
    expect(ignouRegistry.lessons).toHaveLength(2);
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u02-arrays-pointers-structures")).toBe(
      "/learn/ignou-mcs-208/unit-2-arrays-pointers-and-structures/arrays-pointers-and-structures",
    );
  });

  it("keeps the original DSA route namespace unchanged", () => {
    expect(dsaRegistry.getLessonRoute("dsa-lesson-arrays")).toBe("/learn/dsa/linear-data-structures/arrays");
  });
});
