import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(process.cwd(), "../../content/courses/statistical-techniques");
const lesson = (name: string) => readFileSync(resolve(root, "lessons", name), "utf8");

describe("Statistical Techniques Unit 11 quality-control teaching contract", () => {
  const files = [
    "u11-statistical-quality-control.mdx",
    "u11-control-charts-capability-and-acceptance-sampling.mdx",
  ];

  it("keeps both lessons substantive and beginner-oriented", () => {
    for (const name of files) {
      const source = lesson(name);
      expect(source.trim().split(/\\s+/).length, name).toBeGreaterThan(1100);
      for (const heading of ["Why this matters", "What you will learn", "Worked example", "Independent practice", "Takeaway"]) {
        expect(source.toLowerCase(), name).toContain(heading.toLowerCase());
      }
    }
  });

  it("requires at least three worked examples and five independent questions per lesson", () => {
    for (const name of files) {
      const source = lesson(name);
      expect((source.match(/(?:Worked )?example [1-9]/gi) ?? []).length, name).toBeGreaterThanOrEqual(3);
      const practice = source.split("Independent practice")[1] ?? "";
      const questions = practice.split("\\n").filter((line) => /^\\*\\*?\\d+[.)]/.test(line.trim()) || /^\\d+[.)] /.test(line.trim()));
      expect(questions.length, name).toBeGreaterThanOrEqual(5);
    }
  });

  it("checks X-bar and R chart calculations from subgroup summaries", () => {
    const means = [10, 12, 11];
    const ranges = [2, 1, 3];
    const grandMean = means.reduce((a, b) => a + b, 0) / means.length;
    const averageRange = ranges.reduce((a, b) => a + b, 0) / ranges.length;
    const a2 = 1.023, d3 = 0, d4 = 2.574;
    expect(grandMean).toBeCloseTo(11, 12);
    expect(averageRange).toBeCloseTo(2, 12);
    expect(grandMean + a2 * averageRange).toBeCloseTo(13.046, 12);
    expect(grandMean - a2 * averageRange).toBeCloseTo(8.954, 12);
    expect(d4 * averageRange).toBeCloseTo(5.148, 12);
    expect(d3 * averageRange).toBe(0);
  });

  it("checks p-chart limits and impossible-bound truncation", () => {
    const p = 40 / 2000;
    const n = 100;
    const se = Math.sqrt(p * (1 - p) / n);
    const ucl = Math.min(1, p + 3 * se);
    const lcl = Math.max(0, p - 3 * se);
    expect(p).toBeCloseTo(0.02, 12);
    expect(se).toBeCloseTo(0.014, 12);
    expect(ucl).toBeCloseTo(0.062, 12);
    expect(lcl).toBe(0);
    expect(9 / 100).toBeGreaterThan(ucl);
  });

  it("checks capability indices distinguish spread from centring", () => {
    const lsl = 90, usl = 110, mean = 104, sigma = 2;
    const cp = (usl - lsl) / (6 * sigma);
    const cpk = Math.min((usl - mean) / (3 * sigma), (mean - lsl) / (3 * sigma));
    expect(cp).toBeCloseTo(1.6666666667, 9);
    expect(cpk).toBeCloseTo(1, 12);
    expect(cpk).toBeLessThan(cp);
  });

  it("preserves Unit 11 lesson identity, order and prerequisites", () => {
    const manifest = JSON.parse(readFileSync(resolve(root, "manifest.json"), "utf8"));
    const first = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u11");
    const second = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u11-control-charts-capability");
    expect(first).toBeTruthy();
    expect(second).toBeTruthy();
    expect(first.sequence).toBeLessThan(second.sequence);
    expect(first.prerequisiteLessonIds).toContain("stat-lesson-u01");
    expect(first.prerequisiteLessonIds).toContain("stat-lesson-u03");
    expect(second.prerequisiteLessonIds).toContain(first.id);
    expect(second.prerequisiteLessonIds).toContain("stat-lesson-u01-dispersion");
  });

  it("preserves question IDs, exact provenance and worked remediation", () => {
    const bank = JSON.parse(readFileSync(resolve(root, "question-bank.json"), "utf8"));
    const unit = bank.units.find((item: { unit: number }) => item.unit === 11);
    expect(unit.questions).toHaveLength(7);
    for (const item of unit.questions) {
      expect(item.solutionSteps.length, item.id).toBeGreaterThanOrEqual(4);
      expect(item.remediation.length, item.id).toBeGreaterThanOrEqual(3);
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

  it("keeps learner-facing lesson copy free of source identity", () => {
    const combined = files.map(lesson).join("\\n").toLowerCase();
    expect(combined).not.toMatch(/\\b(ignou|bca|semester|course code|source syllabus)\\b/);
  });
});
