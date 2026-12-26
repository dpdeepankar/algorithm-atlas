import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const lesson = (name: string) =>
  readFileSync(resolve(process.cwd(), `../../content/courses/statistical-techniques/lessons/${name}`), "utf8");

describe("Statistical Techniques Unit 3 foundations teaching contract", () => {
  const files = [
    "u03-probability-distributions.mdx",
    "u03-random-variables-expectation.mdx",
  ];

  it("keeps both lessons substantial and beginner-oriented", () => {
    for (const file of files) {
      const source = lesson(file);
      const words = source.trim().split(/\s+/).length;
      expect(words, file).toBeGreaterThan(1300);
      expect(source, file).toContain("What you will learn");
      expect(source, file).toContain("Independent practice");
      expect(source, file).toContain("Worked answer checks");
      expect(source, file).toContain("How to choose and common mistakes");
      expect(source, file).toContain("Key takeaway");
    }
  });

  it("contains three distinct worked examples and five independent questions per lesson", () => {
    for (const file of files) {
      const source = lesson(file);
      const examples = source.match(/^### Example \d+:/gm) ?? [];
      const questions = source.match(/^\d+\. /gm) ?? [];
      expect(examples, file).toHaveLength(3);
      expect(questions.length, file).toBeGreaterThanOrEqual(5);
    }
  });

  it("keeps the distribution lesson responsible for PMF, density and CDF foundations", () => {
    const source = lesson(files[0]);
    for (const phrase of [
      "probability mass function",
      "probability density function",
      "cumulative distribution function",
      "total area",
      "A single point has no width",
    ]) expect(source).toContain(phrase);
  });

  it("derives expectation and variance and explains transformations and covariance", () => {
    const source = lesson(files[1]);
    for (const phrase of [
      "probability-weighted average",
      "E(X^2)-[E(X)]^2",
      "Covariance",
      "Var(X+Y)",
      "b^2Var(X)",
    ]) expect(source).toContain(phrase);
  });

  it("checks independently reproducible reference calculations", () => {
    const probabilities = [0.2, 0.5, 0.3];
    const values = [0, 1, 2];
    const mean = values.reduce((sum, value, i) => sum + value * probabilities[i]!, 0);
    const secondMoment = values.reduce((sum, value, i) => sum + value * value * probabilities[i]!, 0);
    expect(mean).toBeCloseTo(1.1, 12);
    expect(secondMoment - mean * mean).toBeCloseTo(0.49, 12);

    const incidentProbabilities = [0.5, 0.3, 0.2];
    const incidents = [0, 1, 2];
    const incidentMean = incidents.reduce((sum, value, i) => sum + value * incidentProbabilities[i]!, 0);
    const incidentSecondMoment = incidents.reduce((sum, value, i) => sum + value * value * incidentProbabilities[i]!, 0);
    expect(incidentMean).toBeCloseTo(0.7, 12);
    expect(incidentSecondMoment - incidentMean * incidentMean).toBeCloseTo(0.61, 12);
    expect(Math.sqrt(0.61)).toBeCloseTo(0.7810249676, 9);
    expect(1.8 ** 2 * 4).toBeCloseTo(12.96, 12);
  });
});
