export type SummaryStatistics = { count: number; mean: number; populationVariance: number; sampleVariance: number | null; populationStandardDeviation: number; sampleStandardDeviation: number | null; min: number; max: number };

function finiteValues(values: number[]): number[] {
  if (values.length === 0) throw new RangeError("Enter at least one observation.");
  if (!values.every(Number.isFinite)) throw new RangeError("Every observation must be a finite number.");
  return values;
}

function probability(value: number, label: string): number {
  if (!Number.isFinite(value) || value < 0 || value > 1) throw new RangeError(`${label} must be between 0 and 1.`);
  return value;
}

function integerAtLeast(value: number, minimum: number, label: string): number {
  if (!Number.isSafeInteger(value) || value < minimum) throw new RangeError(`${label} must be an integer of at least ${minimum}.`);
  return value;
}

export function calculateSummaryStatistics(input: number[]): SummaryStatistics {
  const values = finiteValues(input);
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const squaredDeviationTotal = values.reduce((sum, value) => sum + (value - mean) ** 2, 0);
  const populationVariance = squaredDeviationTotal / values.length;
  const sampleVariance = values.length > 1 ? squaredDeviationTotal / (values.length - 1) : null;
  return { count: values.length, mean, populationVariance, sampleVariance, populationStandardDeviation: Math.sqrt(populationVariance), sampleStandardDeviation: sampleVariance === null ? null : Math.sqrt(sampleVariance), min: Math.min(...values), max: Math.max(...values) };
}

export function binomialProbability(n: number, k: number, p: number): number {
  integerAtLeast(n, 0, "n"); integerAtLeast(k, 0, "k"); probability(p, "p");
  if (k > n) return 0;
  const r = Math.min(k, n - k);
  let combination = 1;
  for (let i = 1; i <= r; i += 1) combination = combination * (n - r + i) / i;
  return combination * p ** k * (1 - p) ** (n - k);
}

export function poissonProbability(lambda: number, k: number): number {
  if (!Number.isFinite(lambda) || lambda < 0) throw new RangeError("λ must be a finite non-negative number.");
  integerAtLeast(k, 0, "k");
  if (lambda === 0) return k === 0 ? 1 : 0;
  let logFactorial = 0;
  for (let i = 2; i <= k; i += 1) logFactorial += Math.log(i);
  return Math.exp(-lambda + k * Math.log(lambda) - logFactorial);
}

export function zConfidenceInterval(mean: number, standardDeviation: number, sampleSize: number, confidence: number): { lower: number; upper: number; marginOfError: number; standardError: number; criticalValue: number } {
  if (!Number.isFinite(mean)) throw new RangeError("Mean must be finite.");
  if (!Number.isFinite(standardDeviation) || standardDeviation < 0) throw new RangeError("Standard deviation must be finite and non-negative.");
  integerAtLeast(sampleSize, 1, "Sample size"); probability(confidence, "Confidence level");
  if (confidence <= 0.5 || confidence >= 1) throw new RangeError("Confidence level must be greater than 0.5 and less than 1.");
  const criticalValues: Record<number, number> = { 0.9: 1.6448536269514722, 0.95: 1.959963984540054, 0.98: 2.3263478740408408, 0.99: 2.5758293035489004 };
  const criticalValue = criticalValues[confidence];
  if (criticalValue === undefined) throw new RangeError("Supported confidence levels are 90%, 95%, 98% and 99%.");
  const standardError = standardDeviation / Math.sqrt(sampleSize);
  const marginOfError = criticalValue * standardError;
  return { lower: mean - marginOfError, upper: mean + marginOfError, marginOfError, standardError, criticalValue };
}

export function simpleLinearRegression(xInput: number[], yInput: number[]): { slope: number; intercept: number; rSquared: number; predictions: number[]; residuals: number[] } {
  const x = finiteValues(xInput); const y = finiteValues(yInput);
  if (x.length !== y.length || x.length < 2) throw new RangeError("Regression requires equal-length x and y arrays with at least two pairs.");
  const xMean = x.reduce((sum, value) => sum + value, 0) / x.length;
  const yMean = y.reduce((sum, value) => sum + value, 0) / y.length;
  const denominator = x.reduce((sum, value) => sum + (value - xMean) ** 2, 0);
  if (denominator === 0) throw new RangeError("Regression requires at least two distinct x values.");
  const slope = x.reduce((sum, value, index) => sum + (value - xMean) * (y[index] - yMean), 0) / denominator;
  const intercept = yMean - slope * xMean;
  const predictions = x.map((value) => intercept + slope * value);
  const residuals = y.map((value, index) => value - predictions[index]);
  const residualSumSquares = residuals.reduce((sum, value) => sum + value ** 2, 0);
  const totalSumSquares = y.reduce((sum, value) => sum + (value - yMean) ** 2, 0);
  const rSquared = totalSumSquares === 0 ? (residualSumSquares === 0 ? 1 : 0) : 1 - residualSumSquares / totalSumSquares;
  return { slope, intercept, rSquared, predictions, residuals };
}
