import { describe, expect, it } from "vitest";
import coverage from "../../../content/courses/dsa/academic-coverage-map.json";
import legacyIds from "../../../content/courses/dsa/legacy-lesson-id-map.json";
import labManifest from "../../../content/courses/dsa/lab-manifest.json";
import { curriculumRegistries, dsaModules, dsaRegistry, getCurriculumRegistry, getLegacyLessonRoute } from "./curriculum";

describe("unified DSA curriculum", () => {
  it("exposes exactly one course registry", () => {
    expect(curriculumRegistries).toHaveLength(1);
    expect(dsaRegistry.course.slug).toBe("dsa");
    expect(getCurriculumRegistry("dsa")).toBe(dsaRegistry);
    expect(getCurriculumRegistry("ignou-mcs-208")).toBe(dsaRegistry);
    expect(getCurriculumRegistry("unknown")).toBeUndefined();
  });

  it("preserves the original 64 lessons and adds the missing academic concepts", () => {
    expect(dsaRegistry.lessons).toHaveLength(76);
    expect(dsaRegistry.lessons.filter((lesson) => lesson.id.startsWith("dsa-lesson-")).length).toBe(76);
    expect(dsaRegistry.lessons.every((lesson) => lesson.status === "published")).toBe(true);
    expect(dsaRegistry.lessons.some((lesson) => lesson.id === "dsa-lesson-skip-lists")).toBe(true);
    expect(dsaRegistry.lessons.some((lesson) => lesson.id === "dsa-lesson-b-trees-and-splay-trees")).toBe(true);
    expect(dsaRegistry.lessons.some((lesson) => lesson.id === "dsa-lesson-gr-scc")).toBe(true);
    expect(dsaRegistry.lessons.some((lesson) => lesson.id === "dsa-lesson-external-sorting")).toBe(true);
    expect(dsaRegistry.lessons.some((lesson) => lesson.id === "dsa-lesson-indexed-sequential-files")).toBe(true);
    expect(dsaRegistry.lessons.some((lesson) => lesson.id === "dsa-lesson-bit-manipulation")).toBe(true);
  });

  it("keeps the original core module lesson counts while adding coherent advanced modules", () => {
    expect(dsaModules).toHaveLength(11);
    expect(dsaModules.every((module) => module.lessonCount > 0)).toBe(true);
    expect(dsaRegistry.getLessonsForModule("dsa-module-02")).toHaveLength(10);
    expect(dsaRegistry.getLessonsForModule("dsa-module-04")).toHaveLength(10);
    expect(dsaRegistry.getLessonsForModule("dsa-module-07")).toHaveLength(3);
    expect(dsaRegistry.getLessonsForModule("dsa-module-10")).toHaveLength(3);
    expect(dsaRegistry.getLessonsForModule("dsa-module-11")).toHaveLength(1);
  });

  it("maps all thirteen academic topic groups to canonical DSA lessons", () => {
    expect(Object.keys(coverage)).toHaveLength(13);
    for (const lessonIds of Object.values(coverage)) {
      expect(lessonIds.length).toBeGreaterThan(0);
      for (const id of lessonIds) expect(dsaRegistry.getLesson(id)).toBeDefined();
    }
  });

  it("preserves every previous lesson identifier as a progress alias", () => {
    expect(Object.keys(legacyIds)).toHaveLength(29);
    for (const target of Object.values(legacyIds)) expect(dsaRegistry.getLesson(target)).toBeDefined();
  });

  it("redirects every former lesson URL to a canonical DSA lesson", () => {
    const routes = Object.keys(legacyIds);
    expect(routes).toHaveLength(29);
    expect(getLegacyLessonRoute("ignou-mcs-208", "unit-3-lists", "skip-lists")).toBe(
      "/learn/dsa/advanced-ordered-structures/skip-lists",
    );
  });

  it("links practicals to canonical theory lessons and valid lab routes", () => {
    expect(labManifest.courseId).toBe("dsa");
    expect(labManifest.practicals.length).toBeGreaterThanOrEqual(19);
    expect(labManifest.practicals.some((practical) => practical.id === "bit-manipulation" && practical.lessonIds.includes("dsa-lesson-bit-manipulation"))).toBe(true);
    for (const practical of labManifest.practicals) {
      expect(practical.lessonIds.length).toBeGreaterThan(0);
      for (const id of practical.lessonIds) expect(dsaRegistry.getLesson(id)).toBeDefined();
      expect(practical.labPath.startsWith("/labs/")).toBe(true);
    }
  });

  it("keeps canonical DSA lesson URLs stable", () => {
    expect(dsaRegistry.getLessonRoute("dsa-lesson-arrays")).toBe("/learn/dsa/linear-data-structures/arrays");
    expect(dsaRegistry.getLessonRoute("dsa-lesson-bit-manipulation")).toBe("/learn/dsa/bitwise-algorithms/bit-manipulation");
  });
});
