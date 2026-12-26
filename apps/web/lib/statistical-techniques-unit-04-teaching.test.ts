import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const lesson = (name: string) =>
  readFileSync(
    resolve(process.cwd(), `../../content/courses/statistical-techniques/lessons/${name}`),
    "utf8",
  );

describe("Statistical Techniques Unit 4 sampling and reference-distribution teaching contract", () => {
  const files = [
    "u04-population-samples-and-sampling-distributions.mdx",
    "u04-sampling-distributions.mdx",
    "u04-standard-error-and-central-limit-theorem.mdx",
    "u04-t-chi-square-and-f-distributions.mdx",
  ];

  it("keeps all four lessons substantial and beginner-oriented", () => {
    for (const file of files) {
      const source = lesson(file);
      expect(source.trim().split(/\s+/).length, file).toBeGreaterThan(1000);
      expect(source, file).toContain("What you will learn");
      expect(source, file).toContain("Worked examples");
      expect(source, file).toContain("Independent practice");
      expect(source, file).toContain("Worked answer checks");
      expect(source, file).toContain("Key takeaway");
    }
  });

  it("provides at least three worked examples and five independent questions in every lesson", () => {
    for (const file of files) {
      const source = lesson(file);
      expect(source.match(/^### Example \d+:/gm)?.length ?? 0, file).toBeGreaterThanOrEqual(3);
      const practiceHeading = source.match(/^## \d+\. Independent practice$/m)?.[0];
      expect(practiceHeading, file).toBeTruthy();
      const practice = source.slice(source.indexOf(practiceHeading!));
      const questions = practice.split("### Worked answer checks")[0] ?? "";
      expect(questions.match(/^\d+\. /gm)?.length ?? 0, file).toBeGreaterThanOrEqual(5);
    }
  });

  it("separates population and selection concepts from repeated-sample variability", () => {
    const population = lesson(files[0]);
    const sampling = lesson(files[1]);
    for (const phrase of ["sampling frame", "stratified sample", "cluster sample", "convenience sample"]) {
      expect(population).toContain(phrase);
    }
    expect(population).toContain("target population");
    expect(sampling).toContain("finite-population correction");
    expect(sampling).toContain("Covariance");
  });

  it("explains the CLT limits and the three distinct reference-distribution uses", () => {
    const clt = lesson(files[2]);
    const references = lesson(files[3]);
    for (const phrase of ["central limit theorem", "does not remove bias", "heavy tails", "dependent"]) {
      expect(clt.toLowerCase()).toContain(phrase.toLowerCase());
    }
    for (const phrase of ["Student's t", "chi-square", "F distribution", "degrees of freedom", "goodness-of-fit", "ANOVA"]) {
      expect(references).toContain(phrase);
    }
  });

  it("checks independently reproducible Unit 4 reference calculations", () => {
    expect(12 / Math.sqrt(36)).toBeCloseTo(2, 12);
    expect(30 / Math.sqrt(144)).toBeCloseTo(2.5, 12);
    const finiteCorrection = (8 / Math.sqrt(50)) * Math.sqrt(150 / 199);
    expect(finiteCorrection).toBeCloseTo(0.9825, 3);
    expect((52 - 50) / (8 / Math.sqrt(16))).toBeCloseTo(1, 12);
    expect((11 * 25) / 16).toBeCloseTo(17.1875, 12);
    expect(48 / 12).toBeCloseTo(4, 12);
    expect(100 / 20 + 0 + 100 / 20).toBeCloseTo(10, 12);
  });

  it("orders Unit 4 lessons by their real prerequisites", () => {
    const manifest = JSON.parse(readFileSync(resolve(process.cwd(), "../../content/courses/statistical-techniques/manifest.json"), "utf8"));
    const population = manifest.lessons.find((entry: { id: string }) => entry.id === "stat-lesson-u04-population-sampling");
    const sampling = manifest.lessons.find((entry: { id: string }) => entry.id === "stat-lesson-u04");
    const clt = manifest.lessons.find((entry: { id: string }) => entry.id === "stat-lesson-u04-se-clt");
    expect(population.sequence).toBeLessThan(sampling.sequence);
    expect(sampling.prerequisiteLessonIds).toContain(population.id);
    expect(clt.prerequisiteLessonIds).toContain(sampling.id);
  });

  it("keeps the June 2026 t-test question tied to its exact source reference", () => {
    const bank = JSON.parse(readFileSync(resolve(process.cwd(), "../../content/courses/statistical-techniques/question-bank.json"), "utf8"));
    const unit = bank.units.find((entry: { unit: number }) => entry.unit === 4);
    const item = unit.questions.find((entry: { id: string }) => entry.id === "st-u04-q08");
    expect(item.origin).toBe("pyq-derived");
    expect(item.sourceRefs).toEqual([{ paperId: "pyq-2026-jun", questionNumber: 6 }]);
    expect(item.solutionSteps.length).toBeGreaterThanOrEqual(5);
    expect(item.remediation.length).toBeGreaterThanOrEqual(3);
  });
});
