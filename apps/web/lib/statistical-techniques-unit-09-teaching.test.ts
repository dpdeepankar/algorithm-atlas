import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(process.cwd(), "../../content/courses/statistical-techniques");
const readLesson = (name: string) => readFileSync(resolve(root, "lessons", name), "utf8");

describe("Statistical Techniques Unit 9 regression teaching contract", () => {
  const files = [
    "u09-regression-analysis.mdx",
    "u09-linear-regression-least-squares-inference.mdx",
  ];

  it("keeps both lessons substantial and beginner-oriented", () => {
    for (const name of files) {
      const source = readLesson(name);
      expect(source.trim().split(/\\s+/).length, name).toBeGreaterThan(1200);
      for (const heading of ["Why", "What you will learn", "Worked example", "Independent practice", "Takeaway"]) {
        expect(source.toLowerCase(), name).toContain(heading.toLowerCase());
      }
    }
  });

  it("includes at least three worked examples and five independent questions per lesson", () => {
    for (const name of files) {
      const source = readLesson(name);
      expect((source.match(/## Worked example \\d+/g) ?? []).length, name).toBeGreaterThanOrEqual(3);
      const practice = source.split("## Independent practice")[1] ?? "";
      expect(practice.split("\\n").filter((line) => /^\\*\\*\\d+[.] /.test(line)).length, name).toBeGreaterThanOrEqual(5);
    }
  });

  it("teaches correlation separately from directional regression", () => {
    const source = readLesson(files[0]);
    expect(source).toContain("Pearson's correlation coefficient");
    expect(source).toContain("r\\\\frac");
    expect(source).toContain("0.707");
    expect(source).toContain("Correlation is symmetric; regression is directional");
  });

  it("checks least-squares coefficients, prediction and residual decomposition", () => {
    const x = [1, 2, 3, 4];
    const y = [2, 3, 5, 6];
    const xbar = x.reduce((a, b) => a + b, 0) / x.length;
    const ybar = y.reduce((a, b) => a + b, 0) / y.length;
    const sxx = x.reduce((s, value) => s + (value - xbar) ** 2, 0);
    const sxy = x.reduce((s, value, i) => s + (value - xbar) * (y[i] - ybar), 0);
    const slope = sxy / sxx;
    const intercept = ybar - slope * xbar;
    const fitted = x.map((value) => intercept + slope * value);
    const sse = y.reduce((s, value, i) => s + (value - fitted[i]) ** 2, 0);

    expect(slope).toBeCloseTo(1.4, 12);
    expect(intercept).toBeCloseTo(0.5, 12);
    expect(intercept + slope * 5).toBeCloseTo(7.5, 12);
    expect(sse).toBeCloseTo(1.2, 12);
  });

  it("checks Pearson correlation from summary totals and the slope standard error example", () => {
    const n = 10, sx = 30, sy = 50, sxy = 170, sx2 = 110, sy2 = 290;
    const r = (n * sxy - sx * sy) / Math.sqrt((n * sx2 - sx ** 2) * (n * sy2 - sy ** 2));
    expect(r).toBeCloseTo(0.7071067812, 9);

    const mse = 2.5;
    const sxx = 5;
    expect(Math.sqrt(mse / sxx)).toBeCloseTo(0.7071067812, 9);
    expect(7 / Math.sqrt(mse / sxx)).toBeCloseTo(9.8994949366, 9);
  });

  it("checks Unit 9 sequence and prerequisites", () => {
    const manifest = JSON.parse(readFileSync(resolve(root, "manifest.json"), "utf8"));
    const first = manifest.lessons.find((x: { id: string }) => x.id === "stat-lesson-u09");
    const second = manifest.lessons.find((x: { id: string }) => x.id === "stat-lesson-u09-regression-least-squares");
    expect(first).toBeTruthy();
    expect(second).toBeTruthy();
    expect(first.sequence).toBeLessThan(second.sequence);
    expect(first.prerequisiteLessonIds).toContain("stat-lesson-u01");
    expect(first.prerequisiteLessonIds).toContain("stat-lesson-u08");
    expect(second.prerequisiteLessonIds).toContain(first.id);
    expect(second.prerequisiteLessonIds).toContain("stat-lesson-u06-mean-tests");
  });

  it("preserves Unit 9 question identities, verified source references and remediation", () => {
    const bank = JSON.parse(readFileSync(resolve(root, "question-bank.json"), "utf8"));
    const unit = bank.units.find((x: { unit: number }) => x.unit === 9);
    expect(unit.questions).toHaveLength(7);
    for (const item of unit.questions) {
      expect(item.solutionSteps.length, item.id).toBeGreaterThanOrEqual(5);
      expect(item.remediation.length, item.id).toBeGreaterThanOrEqual(3);
      if (item.origin === "pyq-derived") {
        expect(item.sourceRefs.length, item.id).toBeGreaterThan(0);
      } else {
        expect(item.origin).toBe("curriculum-extension");
        expect(item.sourceRefs).toHaveLength(0);
      }
    }
    const june2026 = unit.questions.find((item: { id: string }) => item.id === "st-u09-q03");
    expect(june2026.sourceRefs).toContainEqual({ paperId: "pyq-2026-jun", questionNumber: 7 });
  });
});
