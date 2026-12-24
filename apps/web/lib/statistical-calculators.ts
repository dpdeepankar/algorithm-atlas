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

function logCombination(n: number, r: number): number {
  if (r < 0 || r > n) return Number.NEGATIVE_INFINITY;
  const terms = Math.min(r, n - r);
  let result = 0;
  for (let index = 1; index <= terms; index += 1) result += Math.log(n - terms + index) - Math.log(index);
  return result;
}

function allocateInteger(total: number, weights: number[], capacities: number[]): number[] {
  const allocated = weights.map(() => 0);
  let remaining = total;
  while (remaining > 0) {
    const active = allocated.map((value, index) => index).filter((index) => valueAt(allocated, index) < capacities[index]);
    if (active.length === 0) throw new RangeError("The requested allocation exceeds available stratum capacities.");
    const activeWeightTotal = active.reduce((sum, index) => sum + weights[index], 0);
    const effectiveWeights = activeWeightTotal > 0
      ? weights
      : weights.map((_, index) => Math.max(0, capacities[index] - allocated[index]));
    const effectiveTotal = active.reduce((sum, index) => sum + effectiveWeights[index], 0);
    if (effectiveTotal <= 0) throw new RangeError("Allocation weights must have a positive total.");
    const exact = active.map((index) => ({ index, quota: remaining * effectiveWeights[index] / effectiveTotal }));
    let allocatedThisRound = 0;
    for (const item of exact) {
      const available = capacities[item.index] - allocated[item.index];
      const addition = Math.min(available, Math.floor(item.quota));
      allocated[item.index] += addition;
      allocatedThisRound += addition;
    }
    remaining -= allocatedThisRound;
    if (remaining === 0) break;
    const order = exact
      .filter((item) => allocated[item.index] < capacities[item.index])
      .sort((left, right) => (right.quota - Math.floor(right.quota)) - (left.quota - Math.floor(left.quota)) || left.index - right.index);
    for (const item of order) {
      if (remaining === 0) break;
      allocated[item.index] += 1;
      remaining -= 1;
    }
    if (allocatedThisRound === 0 && order.length === 0) throw new RangeError("Unable to distribute the requested sample within stratum capacities.");
  }
  return allocated;
}

function valueAt(values: number[], index: number): number {
  return values[index];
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

export function hypergeometricProbability(populationSize: number, successCount: number, sampleSize: number, observedSuccesses: number): number {
  integerAtLeast(populationSize, 1, "Population size");
  integerAtLeast(successCount, 0, "Success count");
  integerAtLeast(sampleSize, 0, "Sample size");
  integerAtLeast(observedSuccesses, 0, "Observed successes");
  if (successCount > populationSize) throw new RangeError("Success count cannot exceed population size.");
  if (sampleSize > populationSize) throw new RangeError("Sample size cannot exceed population size for sampling without replacement.");
  const minimum = Math.max(0, sampleSize - (populationSize - successCount));
  const maximum = Math.min(sampleSize, successCount);
  if (observedSuccesses < minimum || observedSuccesses > maximum) return 0;
  return Math.exp(
    logCombination(successCount, observedSuccesses)
    + logCombination(populationSize - successCount, sampleSize - observedSuccesses)
    - logCombination(populationSize, sampleSize),
  );
}

export function normalProbabilityAtOrBelow(value: number, mean: number, standardDeviation: number): { zScore: number; probability: number } {
  if (![value, mean, standardDeviation].every(Number.isFinite)) throw new RangeError("Value, mean and standard deviation must be finite.");
  if (standardDeviation < 0) throw new RangeError("Standard deviation must be non-negative.");
  if (standardDeviation === 0) return { zScore: value < mean ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY, probability: value < mean ? 0 : 1 };
  const zScore = (value - mean) / standardDeviation;
  const absoluteZ = Math.abs(zScore) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * absoluteZ);
  const erf = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-absoluteZ * absoluteZ);
  const cdf = 0.5 * (1 + (zScore < 0 ? -erf : erf));
  return { zScore, probability: Math.min(1, Math.max(0, cdf)) };
}

export function finitePopulationStandardError(standardDeviation: number, sampleSize: number, populationSize: number): { uncorrected: number; correction: number; adjusted: number } {
  if (!Number.isFinite(standardDeviation) || standardDeviation < 0) throw new RangeError("Standard deviation must be finite and non-negative.");
  integerAtLeast(populationSize, 2, "Population size");
  integerAtLeast(sampleSize, 1, "Sample size");
  if (sampleSize > populationSize) throw new RangeError("Sample size cannot exceed population size.");
  const uncorrected = standardDeviation / Math.sqrt(sampleSize);
  const correction = Math.sqrt((populationSize - sampleSize) / (populationSize - 1));
  return { uncorrected, correction, adjusted: uncorrected * correction };
}

export function stratifiedSampleAllocation(populationSizes: number[], standardDeviations: number[], sampleSize: number): { proportional: number[]; neyman: number[] } {
  const sizes = finiteValues(populationSizes);
  const deviations = finiteValues(standardDeviations);
  if (sizes.length !== deviations.length) throw new RangeError("Enter one standard deviation for every stratum.");
  if (!sizes.every((value) => Number.isSafeInteger(value) && value > 0)) throw new RangeError("Every stratum population size must be a positive integer.");
  if (!deviations.every((value) => value >= 0)) throw new RangeError("Stratum standard deviations must be non-negative.");
  const populationTotal = sizes.reduce((sum, value) => sum + value, 0);
  integerAtLeast(sampleSize, 1, "Sample size");
  if (sampleSize > populationTotal) throw new RangeError("Sample size cannot exceed total population size.");
  const proportional = allocateInteger(sampleSize, sizes, sizes);
  const neymanWeights = sizes.map((size, index) => size * deviations[index]);
  const neyman = neymanWeights.every((weight) => weight === 0) ? proportional : allocateInteger(sampleSize, neymanWeights, sizes);
  return { proportional, neyman };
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


export type MovingAveragePoint = { startIndex: number; endIndex: number; centerIndex: number; average: number };

export function timeSeriesMovingAverages(valuesInput: number[], window: number): MovingAveragePoint[] {
  const values = finiteValues(valuesInput);
  integerAtLeast(window, 2, "Moving-average window");
  if (window > values.length) throw new RangeError("Moving-average window cannot exceed the number of observations.");
  const points: MovingAveragePoint[] = [];
  for (let start = 0; start <= values.length - window; start += 1) {
    const segment = values.slice(start, start + window);
    points.push({
      startIndex: start,
      endIndex: start + window - 1,
      centerIndex: start + (window - 1) / 2,
      average: segment.reduce((sum, value) => sum + value, 0) / window,
    });
  }
  if (window % 2 === 1) return points;
  return points.slice(0, -1).map((point, index) => ({
    startIndex: point.startIndex,
    endIndex: points[index + 1].endIndex,
    centerIndex: (point.centerIndex + points[index + 1].centerIndex) / 2,
    average: (point.average + points[index + 1].average) / 2,
  }));
}

export function linearTimeTrend(valuesInput: number[]): { intercept: number; slope: number; fitted: number[]; residuals: number[]; nextForecast: number } {
  const values = finiteValues(valuesInput);
  if (values.length < 2) throw new RangeError("A linear time trend requires at least two observations.");
  const times = values.map((_, index) => index + 1);
  const timeMean = (values.length + 1) / 2;
  const valueMean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const denominator = times.reduce((sum, time) => sum + (time - timeMean) ** 2, 0);
  const slope = times.reduce((sum, time, index) => sum + (time - timeMean) * (values[index] - valueMean), 0) / denominator;
  const intercept = valueMean - slope * timeMean;
  const fitted = times.map((time) => intercept + slope * time);
  const residuals = values.map((value, index) => value - fitted[index]);
  return { intercept, slope, fitted, residuals, nextForecast: intercept + slope * (values.length + 1) };
}

export function simpleExponentialSmoothing(valuesInput: number[], alpha: number): { levels: number[]; forecasts: number[] } {
  const values = finiteValues(valuesInput);
  if (values.length < 2) throw new RangeError("Exponential smoothing requires at least two observations.");
  if (!Number.isFinite(alpha) || alpha <= 0 || alpha > 1) throw new RangeError("Smoothing constant α must be greater than 0 and at most 1.");
  const levels = [values[0]];
  const forecasts: number[] = [];
  for (let index = 1; index < values.length; index += 1) {
    const previousLevel = levels[index - 1];
    forecasts.push(previousLevel);
    levels.push(alpha * values[index] + (1 - alpha) * previousLevel);
  }
  return { levels, forecasts };
}

export function forecastErrorMetrics(actualInput: number[], forecastInput: number[]): { mae: number; mse: number; rmse: number; meanError: number } {
  const actual = finiteValues(actualInput);
  const forecasts = finiteValues(forecastInput);
  if (actual.length !== forecasts.length) throw new RangeError("Actual and forecast arrays must have the same length.");
  const errors = actual.map((value, index) => value - forecasts[index]);
  const mae = errors.reduce((sum, value) => sum + Math.abs(value), 0) / errors.length;
  const mse = errors.reduce((sum, value) => sum + value ** 2, 0) / errors.length;
  const meanError = errors.reduce((sum, value) => sum + value, 0) / errors.length;
  return { mae, mse, rmse: Math.sqrt(mse), meanError };
}
