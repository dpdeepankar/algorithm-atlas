import { describe, expect, it } from "vitest";
import patternsIndex from "../../../content/algorithmic-patterns/index.json";
import dsaManifest from "../../../content/courses/dsa/manifest.json";

describe("independent algorithmic patterns curriculum", () => {
  it("has 20 unique stable pattern identifiers and ordered records", () => {
    const ids = patternsIndex.patterns.map((pattern) => pattern.id);
    expect(patternsIndex.patterns).toHaveLength(20);
    expect(new Set(ids).size).toBe(ids.length);
    expect(patternsIndex.patterns.map((pattern) => pattern.sequence)).toEqual(Array.from({ length: 20 }, (_, index) => index + 1));
  });
  it("provides the complete theory contract for every pattern", () => {
    for (const pattern of patternsIndex.patterns) {
      expect(pattern.recognitionSignals.length).toBeGreaterThan(30);
      expect(pattern.formalModel.length).toBeGreaterThan(30);
      expect(pattern.prerequisites.length).toBeGreaterThan(5);
      expect(pattern.applicability.length).toBeGreaterThan(10);
      expect(pattern.counterexamples.length).toBeGreaterThan(10);
      expect(pattern.invariant.length).toBeGreaterThan(15);
      expect(pattern.complexity.length).toBeGreaterThan(10);
      expect(pattern.workedExamples).toHaveLength(2);
      expect(pattern.progressivePractice.length).toBeGreaterThanOrEqual(3);
    }
  });
  it("maps every pattern to existing published DSA theory lessons", () => {
    const lessons = new Map(dsaManifest.lessons.map((lesson) => [lesson.id, lesson]));
    for (const pattern of patternsIndex.patterns) {
      expect(pattern.theoryLessonIds.length).toBeGreaterThanOrEqual(2);
      for (const id of pattern.theoryLessonIds) expect(lessons.get(id)?.status).toBe("published");
    }
  });
  it("covers the requested pattern families", () => {
    const titles = patternsIndex.patterns.map((pattern) => pattern.title.toLowerCase()).join(" ");
    for (const term of ["two pointers","sliding windows","prefix sums","frequency maps","sorting and scanning","binary search","intervals","monotonic","top-k","bfs and dfs","topological","disjoint set","greedy","backtracking","dynamic programming","divide and conquer","bit manipulation","trie","kmp"]) expect(titles).toContain(term);
  });
});
