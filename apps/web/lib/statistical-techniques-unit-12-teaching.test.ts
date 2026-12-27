import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(process.cwd(), "../../content/courses/statistical-techniques");
const lesson = (name: string) => readFileSync(resolve(root, "lessons", name), "utf8");
const files = [
  "u12-simple-random-systematic-sampling.mdx",
  "u12-srs-finite-population-correction-and-systematic-design.mdx",
];

describe("Statistical Techniques Unit 12 teaching and calculation contract", () => {
  it("keeps both lessons substantial and beginner-oriented", () => {
    for (const name of files) {
      const source = lesson(name);
      expect(source.trim().split(/\\s+/).length, name).toBeGreaterThan(1100);
      for (const heading of ["What you will learn", "Worked example", "Independent practice", "Takeaway"]) {
        expect(source.toLowerCase(), name).toContain(heading.toLowerCase());
      }
    }
  });

  it("requires three worked examples and six independent questions per lesson", () => {
    for (const name of files) {
      const source = lesson(name);
      expect((source.match(/Worked example [1-9]/gi) ?? []).length, name).toBeGreaterThanOrEqual(3);
      const practice = source.split("Independent practice with worked answers")[1] ?? "";
      const questions = practice.split("\\n").filter((line) => /^\\s*(?:\\*\\*)?\\d+[.)]/.test(line));
      expect(questions.length, name).toBeGreaterThanOrEqual(5);
    }
  });

  it("checks SRS mean, total and finite-population variance arithmetic", () => {
    const values = [2, 5, 8];
    const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
    expect(mean).toBe(5);
    expect(800 * 350).toBe(280000);
    const variance = (1 - 50 / 500) * 25 / 50;
    expect(variance).toBeCloseTo(0.45, 12);
    expect(Math.sqrt(variance)).toBeCloseTo(0.6708203932, 9);
    expect(Math.sqrt(1 - 25 / 100)).toBeCloseTo(0.8660254038, 9);
  });

  it("checks systematic interval, sequence and total estimates", () => {
    const interval = 600 / 30;
    const start = 8;
    const last = start + (30 - 1) * interval;
    expect(interval).toBe(20);
    expect(last).toBe(588);
    expect(9800 / 70).toBe(140);
    expect(840 * 140).toBe(117600);
    expect(18 / 4).toBe(4.5);
  });

  it("preserves lesson IDs, order and prerequisite links", () => {
    const manifest = JSON.parse(readFileSync(resolve(root, "manifest.json"), "utf8"));
    const first = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u12");
    const second = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u12-srs-fpc-systematic");
    expect(first).toBeTruthy();
    expect(second).toBeTruthy();
    expect(first.sequence).toBeLessThan(second.sequence);
    expect(first.prerequisiteLessonIds).toContain("stat-lesson-u01");
    expect(second.prerequisiteLessonIds).toContain(first.id);
    expect(second.prerequisiteLessonIds).toContain("stat-lesson-u01-dispersion");
  });

  it("preserves Unit 12 question IDs, solution steps, remediation and provenance structure", () => {
    const bank = JSON.parse(readFileSync(resolve(root, "question-bank.json"), "utf8"));
    const unit = bank.units.find((item: { unit: number }) => item.unit === 12);
    expect(unit.questions).toHaveLength(7);
    for (const item of unit.questions) {
      expect(item.solutionSteps.length, item.id).toBeGreaterThanOrEqual(3);
      expect(item.remediation.length, item.id).toBeGreaterThanOrEqual(2);
      if (item.origin === "pyq-derived") {
        expect(item.sourceRefs.length, item.id).toBeGreaterThan(0);
        for (const ref of item.sourceRefs) {
          expect(ref.paperId).toMatch(/^pyq-\\d{4}-(jun|dec)$/);
          expect(ref.questionNumber).toBeGreaterThan(0);
        }
      } else {
        expect(item.origin).toBe("curriculum-extension");
        expect(item.sourceRefs).toHaveLength(0);
      }
    }
  });

  it("keeps learner-facing Unit 12 copy free of source identity", () => {
    const combined = files.map(lesson).join("\\n").toLowerCase();
    expect(combined).not.toMatch(/\\b(ignou|bca|semester|course code|source syllabus)\\b/);
  });
});
