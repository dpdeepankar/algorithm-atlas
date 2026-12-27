import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(process.cwd(), "../../content/courses/statistical-techniques");
const lesson = (name: string) => readFileSync(resolve(root, "lessons", name), "utf8");
const files = [
  "u13-stratified-sampling.mdx",
  "u13-stratified-allocation-weighted-estimation-and-variance.mdx",
];

describe("Statistical Techniques Unit 13 teaching and mathematical contract", () => {
  it("keeps both lessons substantial and beginner-oriented", () => {
    for (const name of files) {
      const source = lesson(name);
      expect(source.trim().split(/\s+/).length, name).toBeGreaterThan(1000);
      for (const heading of ["Learning outcomes", "Worked example", "Independent practice with worked answers", "Takeaway"]) {
        expect(source.toLowerCase(), name).toContain(heading.toLowerCase());
      }
      expect((source.match(/^###\\s+(?:(?:Worked example)\\s+[1-9]|[1-9]\\.\\s+)/gim) ?? []).length, name).toBeGreaterThanOrEqual(3);
    }
  });

  it("checks proportional and equal-cost Neyman allocation", () => {
    const N = [155, 145];
    const S = [3, 5];
    const n = 50;
    const total = N.reduce((a, b) => a + b, 0);
    const proportional = N.map(value => n * value / total);
    expect(proportional[0]).toBeCloseTo(25.8333333333, 9);
    expect(proportional[1]).toBeCloseTo(24.1666666667, 9);
    const weights = N.map((value, i) => value * S[i]);
    const neyman = weights.map(value => n * value / weights.reduce((a, b) => a + b, 0));
    expect(neyman[0]).toBeCloseTo(19.5378151261, 9);
    expect(neyman[1]).toBeCloseTo(30.4621848739, 9);
    expect(Math.round(neyman[0]) + Math.round(neyman[1])).toBe(50);
  });

  it("checks weighted means, totals and stratified variance", () => {
    const mean = 0.6 * 32 + 0.4 * 20;
    expect(mean).toBeCloseTo(27.2, 12);
    expect(1000 * mean).toBe(27200);
    const variance = 0.5 ** 2 * (1 - 0.2) * 16 / 40
      + 0.5 ** 2 * (1 - 0.2) * 36 / 40;
    expect(variance).toBeCloseTo(0.26, 12);
    expect(Math.sqrt(variance)).toBeCloseTo(0.5099019514, 9);
  });

  it("preserves Unit 13 lesson identities and prerequisites", () => {
    const manifest = JSON.parse(readFileSync(resolve(root, "manifest.json"), "utf8"));
    const first = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u13");
    const second = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u13-stratified-estimation");
    expect(first).toBeTruthy();
    expect(second).toBeTruthy();
    expect(first.sequence).toBeLessThan(second.sequence);
    expect(second.prerequisiteLessonIds).toContain(first.id);
    expect(second.prerequisiteLessonIds).toContain("stat-lesson-u12-srs-fpc-systematic");
  });

  it("keeps PYQ provenance and worked remediation aligned with the official June 2026 question", () => {
    const bank = JSON.parse(readFileSync(resolve(root, "question-bank.json"), "utf8"));
    const unit = bank.units.find((entry: { unit: number }) => entry.unit === 13);
    const item = unit.questions.find((entry: { id: string }) => entry.id === "st-u13-q03");
    expect(item.origin).toBe("pyq-derived");
    expect(item.sourceRefs).toEqual([{ paperId: "pyq-2026-jun", questionNumber: 5 }]);
    expect(item.solutionSteps.length).toBeGreaterThanOrEqual(5);
    expect(item.remediation.length).toBeGreaterThanOrEqual(3);
    expect(item.answerSummary).toContain("20 and 30");
  });

  it("keeps learner-facing lessons free of source identity", () => {
    const combined = files.map(lesson).join("\n").toLowerCase();
    expect(combined).not.toMatch(/\b(ignou|bca|semester|course code|source syllabus)\b/);
  });
});
