import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const lesson = (name: string) =>
  readFileSync(
    resolve(process.cwd(), `../../content/courses/statistical-techniques/lessons/${name}`),
    "utf8",
  );

describe("Statistical Techniques Unit 6 hypothesis-testing teaching contract", () => {
  const files = [
    "u06-hypotheses-p-values-and-errors.mdx",
    "u06-one-sample-and-two-sample-mean-tests.mdx",
    "u06-paired-tests-and-variance-tests.mdx",
    "u06-tests-of-significance.mdx",
  ];

  it("keeps all four lessons substantial and beginner-oriented", () => {
    for (const file of files) {
      const source = lesson(file);
      expect(source.trim().split(/\\s+/).length, file).toBeGreaterThan(1000);
      expect(source, file).toContain("What you will learn");
      expect(source, file).toContain("Worked examples");
      expect(source, file).toContain("Independent practice");
      expect(source, file).toContain("Worked answer checks");
      expect(source, file).toContain("Key takeaway");
    }
  });

  it("provides three worked examples and at least five independent questions per lesson", () => {
    for (const file of files) {
      const source = lesson(file);
      expect(source.match(/^### Example \\d+:/gm)?.length ?? 0, file).toBeGreaterThanOrEqual(3);
      const practiceStart = source.indexOf("## 8. Independent practice") >= 0
        ? source.indexOf("## 8. Independent practice")
        : source.indexOf("## 9. Independent practice");
      expect(practiceStart, file).toBeGreaterThanOrEqual(0);
      const practice = source.slice(practiceStart);
      const questions = practice.split("### Worked answer checks")[0] ?? "";
      expect(questions.match(/^\\d+\\. /gm)?.length ?? 0, file).toBeGreaterThanOrEqual(5);
    }
  });

  it("distinguishes conditional p-values from probabilities that hypotheses are true", () => {
    const source = lesson(files[0]);
    expect(source).toContain("assuming the null hypothesis and the model");
    expect(source).toContain("not the probability that the null is true");
    expect(source).toContain("Choose the direction from the question");
    expect(source).toContain("Type I error");
    expect(source).toContain("Type II error");
    expect(source).toContain("Power");
  });

  it("covers one-sample, Welch and pooled mean-test calculations and design choices", () => {
    const source = lesson(files[1]);
    for (const phrase of ["Welch", "pooled", "standard error", "degrees of freedom", "paired", "equal population variances"]) {
      expect(source.toLowerCase()).toContain(phrase.toLowerCase());
    }
    expect((52 - 50) / (10 / Math.sqrt(100))).toBeCloseTo(2, 12);
    expect((78 - 72) / Math.sqrt(64 / 20 + 100 / 25)).toBeCloseTo(2.2360679, 6);
    expect((101 - 97) / (4 * Math.sqrt(1 / 12 + 1 / 12))).toBeCloseTo(2.4494897, 6);
  });

  it("checks paired, chi-square and two-sided F reference arithmetic", () => {
    const source = lesson(files[2]);
    expect(source).toContain("The two-sided p-value is approximately 0.234");
    expect((2 + 1 + 3 + 0 + 4) / 5).toBeCloseTo(2, 12);
    expect((9 * 6) / 4).toBeCloseTo(13.5, 12);
    expect(36 / 16).toBeCloseTo(2.25, 12);
    expect(2 * Math.min(0.1167767714, 0.8832232286)).toBeCloseTo(0.2335535428, 8);
  });

  it("keeps Unit 6 lessons in prerequisite order without forward dependencies", () => {
    const manifest = JSON.parse(readFileSync(resolve(process.cwd(), "../../content/courses/statistical-techniques/manifest.json"), "utf8"));
    const ids = [
      "stat-lesson-u06-hypothesis-framework",
      "stat-lesson-u06-mean-tests",
      "stat-lesson-u06-paired-variance",
      "stat-lesson-u06",
    ];
    const ordered = ids.map((id) => manifest.lessons.find((entry: { id: string }) => entry.id === id));
    expect(ordered.every(Boolean)).toBe(true);
    for (let index = 1; index < ordered.length; index += 1) {
      expect(ordered[index].sequence).toBeGreaterThan(ordered[index - 1].sequence);
      expect(ordered[index].prerequisiteLessonIds).toContain(ordered[index - 1].id);
    }
    expect(ordered[3].prerequisiteLessonIds).not.toContain("stat-lesson-u07");
  });

  it("preserves the existing Unit 6 question IDs, source references and worked remediation", () => {
    const bank = JSON.parse(readFileSync(resolve(process.cwd(), "../../content/courses/statistical-techniques/question-bank.json"), "utf8"));
    const unit = bank.units.find((entry: { unit: number }) => entry.unit === 6);
    expect(unit.questions).toHaveLength(7);
    for (const item of unit.questions) {
      expect(item.solutionSteps.length, item.id).toBeGreaterThanOrEqual(5);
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
});
