import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(process.cwd(), "../../content/courses/statistical-techniques");
const lesson = (name: string) => readFileSync(resolve(root, "lessons", name), "utf8");

describe("Statistical Techniques Unit 10 time-series teaching contract", () => {
  const firstName = "u10-forecasting-time-series.mdx";
  const secondName = "u10-time-series-trend-seasonality-forecasting.mdx";

  it("keeps both lessons substantial and beginner-oriented", () => {
    for (const name of [firstName, secondName]) {
      const source = lesson(name);
      expect(source.trim().split(/\\s+/).length, name).toBeGreaterThan(1100);
      for (const heading of ["What you will learn", "Worked example", "Independent practice", "Takeaway"]) {
        expect(source.toLowerCase(), name).toContain(heading.toLowerCase());
      }
    }
  });

  it("provides at least three worked examples and five independent questions per lesson", () => {
    for (const name of [firstName, secondName]) {
      const source = lesson(name);
      expect((source.match(/(?:Worked )?example [1-9]/gi) ?? []).length, name).toBeGreaterThanOrEqual(3);
      const practice = source.split("Independent practice")[1] ?? "";
      expect(practice.split("\\n").filter((line) => /^\\*\\*?\\d+[.)]/.test(line.trim()) || /^\\d+[.)] /.test(line.trim())).length, name).toBeGreaterThanOrEqual(5);
    }
  });

  it("checks seasonal indices and seasonal adjustment arithmetic", () => {
    const averages = [90, 110, 130, 110];
    const overall = averages.reduce((sum, value) => sum + value, 0) / averages.length;
    const indices = averages.map((value) => value / overall);
    expect(overall).toBeCloseTo(110, 12);
    expect(indices[0]).toBeCloseTo(0.8181818182, 9);
    expect(indices[2]).toBeCloseTo(1.1818181818, 9);
    expect(indices.reduce((sum, value) => sum + value, 0) / indices.length).toBeCloseTo(1, 12);
    expect(150 * indices[2]).toBeCloseTo(177.27272727, 8);
  });

  it("checks centred trend and moving-average calculations", () => {
    const y = [12, 15, 14, 17];
    const t = [-3, -1, 1, 3];
    const a = y.reduce((sum, value) => sum + value, 0) / y.length;
    const b = y.reduce((sum, value, index) => sum + t[index] * value, 0) /
      t.reduce((sum, value) => sum + value * value, 0);
    expect(a).toBeCloseTo(14.5, 12);
    expect(b).toBeCloseTo(0.7, 12);
    expect(a + b * 5).toBeCloseTo(18, 12);
    expect((14 + 18) / 2).toBe(16);
  });

  it("checks exponential smoothing and forecast error metrics", () => {
    const level = 0.3 * 120 + 0.7 * 110;
    expect(level).toBeCloseTo(113, 12);
    const errors = [10, -5, -5];
    const mae = errors.reduce((sum, value) => sum + Math.abs(value), 0) / errors.length;
    const rmse = Math.sqrt(errors.reduce((sum, value) => sum + value * value, 0) / errors.length);
    expect(mae).toBeCloseTo(6.6666666667, 9);
    expect(rmse).toBeCloseTo(Math.sqrt(50), 12);
  });

  it("preserves Unit 10 sequence and real prerequisites", () => {
    const manifest = JSON.parse(readFileSync(resolve(root, "manifest.json"), "utf8"));
    const first = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u10");
    const second = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u10-time-series-forecasting");
    expect(first).toBeTruthy();
    expect(second).toBeTruthy();
    expect(first.sequence).toBeLessThan(second.sequence);
    expect(first.prerequisiteLessonIds).toContain("stat-lesson-u01");
    expect(first.prerequisiteLessonIds).toContain("stat-lesson-u09");
    expect(second.prerequisiteLessonIds).toContain(first.id);
    expect(second.prerequisiteLessonIds).toContain("stat-lesson-u09-regression-least-squares");
  });

  it("preserves Unit 10 question identities, provenance and worked remediation", () => {
    const bank = JSON.parse(readFileSync(resolve(root, "question-bank.json"), "utf8"));
    const unit = bank.units.find((item: { unit: number }) => item.unit === 10);
    expect(unit.questions).toHaveLength(7);
    for (const item of unit.questions) {
      expect(item.solutionSteps.length, item.id).toBeGreaterThanOrEqual(4);
      expect(item.remediation.length, item.id).toBeGreaterThanOrEqual(3);
      if (item.origin === "pyq-derived") {
        expect(item.sourceRefs.length, item.id).toBeGreaterThan(0);
      } else {
        expect(item.origin).toBe("curriculum-extension");
        expect(item.sourceRefs).toHaveLength(0);
      }
    }
  });
});
