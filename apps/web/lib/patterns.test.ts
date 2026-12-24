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
  it("keeps complexity bounds and progressive practice in their correct fields", () => {
    for (const pattern of patternsIndex.patterns) {
      expect(pattern.complexity).toMatch(/(?:O|Θ|Ω)\s*\(|T\(n\)\s*=/);
      expect(pattern.progressivePractice.length).toBe(new Set(pattern.progressivePractice).size);
      expect(pattern.progressivePractice.every((item) => !/^dsa-lesson-/.test(item))).toBe(true);
      expect(pattern.workedExamples.length).toBe(new Set(pattern.workedExamples).size);
    }
  });

  it("maps every pattern to existing published DSA theory lessons", () => {
    const lessons = new Map(dsaManifest.lessons.map((lesson) => [lesson.id, lesson]));
    for (const pattern of patternsIndex.patterns) {
      expect(pattern.theoryLessonIds.length).toBeGreaterThanOrEqual(2);
      for (const id of pattern.theoryLessonIds) expect(lessons.get(id)?.status).toBe("published");
    }
  });
  it("maps each specialised pattern to the theory that teaches its core structure", () => {
    const expected: Record<string, string[]> = {
      "AP-BS-06": ["dsa-lesson-f08", "dsa-lesson-correctness-invariants"],
      "AP-MQ-08": ["dsa-lesson-ds06", "dsa-lesson-ds07"],
      "AP-TK-09": ["dsa-lesson-tr09", "dsa-lesson-tr10", "dsa-lesson-tr11"],
      "AP-GT-10": ["dsa-lesson-gr03", "dsa-lesson-gr04", "dsa-lesson-gr05"],
      "AP-TO-11": ["dsa-lesson-gr08", "dsa-lesson-gr09"],
      "AP-TR-18": ["dsa-lesson-ds04", "dsa-lesson-tr12"],
      "AP-BM-17": ["dsa-lesson-bit-manipulation", "dsa-lesson-f02", "dsa-lesson-ad07"],
    };
    const patterns = new Map(patternsIndex.patterns.map((pattern) => [pattern.id, pattern]));
    for (const [id, theoryIds] of Object.entries(expected)) {
      expect(patterns.get(id)?.theoryLessonIds).toEqual(theoryIds);
    }
    for (const pattern of patternsIndex.patterns) {
      expect(new Set(pattern.theoryLessonIds).size).toBe(pattern.theoryLessonIds.length);
    }
    expect(patterns.get("AP-BM-17")?.scopeNote).toContain("dedicated DSA theory lesson now teaches");
  });

  it("covers the requested pattern families", () => {
    const titles = patternsIndex.patterns.map((pattern) => pattern.title.toLowerCase()).join(" ");
    for (const term of ["two pointers","sliding windows","prefix sums","frequency maps","sorting and scanning","binary search","intervals","monotonic","top-k","bfs and dfs","topological","disjoint set","greedy","backtracking","dynamic programming","divide and conquer","bit manipulation","trie","kmp"]) expect(titles).toContain(term);
  });
});
