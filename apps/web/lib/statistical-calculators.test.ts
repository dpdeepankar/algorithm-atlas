import { describe, expect, it } from "vitest";
import { binomialProbability, calculateSummaryStatistics, poissonProbability, simpleLinearRegression, zConfidenceInterval } from "./statistical-calculators";

describe("statistical calculation primitives", () => {
  it("calculates population and sample dispersion without mixing denominators", () => {
    expect(calculateSummaryStatistics([2, 4, 4, 6, 9])).toMatchObject({ count: 5, mean: 5, populationVariance: 5.6, sampleVariance: 7, min: 2, max: 9 });
    expect(calculateSummaryStatistics([7]).sampleVariance).toBeNull();
  });
  it("rejects empty and non-finite data", () => {
    expect(() => calculateSummaryStatistics([])).toThrow(/at least one/);
    expect(() => calculateSummaryStatistics([1, Number.NaN])).toThrow(/finite/);
  });
  it("computes binomial point probabilities and handles support boundaries", () => {
    expect(binomialProbability(5, 1, 0.1)).toBeCloseTo(0.32805, 10);
    expect(binomialProbability(4, 5, 0.5)).toBe(0);
    expect(binomialProbability(0, 0, 0.4)).toBe(1);
    expect(() => binomialProbability(5, 2, 1.2)).toThrow(/between 0 and 1/);
  });
  it("computes Poisson probabilities stably for zero and positive rates", () => {
    expect(poissonProbability(2, 3)).toBeCloseTo(0.1804470443, 9);
    expect(poissonProbability(0, 0)).toBe(1);
    expect(poissonProbability(0, 2)).toBe(0);
    expect(() => poissonProbability(-1, 2)).toThrow(/non-negative/);
  });
  it("computes a two-sided z interval with an explicit supported critical value", () => {
    const interval = zConfidenceInterval(100, 15, 100, 0.95);
    expect(interval.lower).toBeCloseTo(97.06005402319, 10);
    expect(interval.upper).toBeCloseTo(102.93994597681, 10);
    expect(interval.standardError).toBe(1.5);
    expect(() => zConfidenceInterval(10, 2, 20, 0.975)).toThrow(/Supported confidence/);
    expect(() => zConfidenceInterval(10, 2, 0, 0.95)).toThrow(/Sample size/);
  });
  it("fits least-squares regression and exposes residuals", () => {
    const fit = simpleLinearRegression([1, 2, 3, 4], [3, 5, 7, 9]);
    expect(fit.slope).toBeCloseTo(2);
    expect(fit.intercept).toBeCloseTo(1);
    expect(fit.rSquared).toBeCloseTo(1);
    expect(fit.residuals.every((value) => Math.abs(value) < 1e-10)).toBe(true);
    expect(() => simpleLinearRegression([1, 1], [2, 3])).toThrow(/distinct x/);
    expect(() => simpleLinearRegression([1, 2], [3])).toThrow(/equal-length/);
  });
});
