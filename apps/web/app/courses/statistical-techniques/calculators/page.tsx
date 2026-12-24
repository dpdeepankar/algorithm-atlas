"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calculator, ChartNoAxesCombined } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow, SurfaceCard } from "@/components/ui/primitives";
import {
  binomialProbability,
  calculateSummaryStatistics,
  finitePopulationStandardError,
  hypergeometricProbability,
  normalProbabilityAtOrBelow,
  poissonProbability,
  simpleLinearRegression,
  stratifiedSampleAllocation,
  zConfidenceInterval,
  timeSeriesMovingAverages,
  linearTimeTrend,
  simpleExponentialSmoothing,
  forecastErrorMetrics,
} from "@/lib/statistical-calculators";

type Tool = "summary" | "binomial" | "poisson" | "normal" | "hypergeometric" | "interval" | "fpc" | "stratified" | "regression" | "timeSeries";
const toolNames: Record<Tool, string> = {
  summary: "Descriptive statistics",
  binomial: "Binomial probability",
  poisson: "Poisson probability",
  normal: "Normal distribution probability",
  hypergeometric: "Hypergeometric probability (without replacement)",
  interval: "Mean confidence interval (known σ)",
  fpc: "Finite population correction",
  stratified: "Stratified sample allocation",
  regression: "Simple linear regression",
  timeSeries: "Time-series forecasting lab",
};
const parseNumbers = (value: string) => value.split(/[\s,;]+/).filter(Boolean).map(Number);
const parseScalar = (value: string, label: string) => {
  if (value.trim() === "") throw new RangeError(`${label} is required.`);
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) throw new RangeError(`${label} must be a finite number.`);
  return parsed;
};
const format = (value: number) => Number.isFinite(value) ? value.toLocaleString(undefined, { maximumFractionDigits: 6 }) : value === Number.POSITIVE_INFINITY ? "∞" : value === Number.NEGATIVE_INFINITY ? "−∞" : "Not defined";
const list = (values: number[]) => values.map(format).join(", ");

export default function StatisticalCalculatorsPage() {
  const [tool, setTool] = useState<Tool>("summary");
  const [observations, setObservations] = useState("2, 4, 4, 6, 9");
  const [n, setN] = useState("5"); const [k, setK] = useState("1"); const [p, setP] = useState("0.1");
  const [lambda, setLambda] = useState("2"); const [mean, setMean] = useState("100"); const [sd, setSd] = useState("15"); const [confidence, setConfidence] = useState("0.95");
  const [normalValue, setNormalValue] = useState("115"); const [normalMean, setNormalMean] = useState("100");
  const [population, setPopulation] = useState("100"); const [successes, setSuccesses] = useState("20"); const [sampleSize, setSampleSize] = useState("10"); const [observed, setObserved] = useState("3");
  const [populationSizes, setPopulationSizes] = useState("5000, 1000, 2000, 2000"); const [stratumSds, setStratumSds] = useState("25, 10, 15, 20");
  const [xValues, setXValues] = useState("1, 2, 3, 4"); const [yValues, setYValues] = useState("3, 5, 7, 9");
  const [timeSeriesObservations, setTimeSeriesObservations] = useState("10, 14, 13, 17, 16"); const [movingWindow, setMovingWindow] = useState("3"); const [smoothingAlpha, setSmoothingAlpha] = useState("0.3");
  const result = useMemo(() => {
    try {
      if (tool === "summary") {
        const value = calculateSummaryStatistics(parseNumbers(observations));
        return { lines: [["Observations", String(value.count)], ["Mean", format(value.mean)], ["Population variance", format(value.populationVariance)], ["Sample variance", format(value.sampleVariance ?? Number.NaN)], ["Population SD", format(value.populationStandardDeviation)], ["Sample SD", format(value.sampleStandardDeviation ?? Number.NaN)], ["Minimum / maximum", `${format(value.min)} / ${format(value.max)}`]] as string[][], error: "" };
      }
      if (tool === "binomial") {
        const trials = parseScalar(n, "n"); const probability = parseScalar(p, "p");
        return { lines: [["P(X = k)", format(binomialProbability(trials, parseScalar(k, "k"), probability))], ["Mean np", format(trials * probability)], ["Variance np(1−p)", format(trials * probability * (1 - probability))]] as string[][], error: "" };
      }
      if (tool === "poisson") {
        const rate = parseScalar(lambda, "λ");
        return { lines: [["P(X = k)", format(poissonProbability(rate, parseScalar(k, "k")))], ["Mean", format(rate)], ["Variance", format(rate)]] as string[][], error: "" };
      }
      if (tool === "normal") {
        const value = normalProbabilityAtOrBelow(parseScalar(normalValue, "x"), parseScalar(normalMean, "Mean"), parseScalar(sd, "Standard deviation"));
        return { lines: [["z-score", format(value.zScore)], ["P(X ≤ x)", format(value.probability)], ["P(X > x)", format(1 - value.probability)]] as string[][], error: "" };
      }
      if (tool === "hypergeometric") {
        const total = parseScalar(population, "Population size"); const good = parseScalar(successes, "Success count"); const draws = parseScalar(sampleSize, "Sample size");
        return { lines: [["P(X = k)", format(hypergeometricProbability(total, good, draws, parseScalar(observed, "Observed successes")))], ["Population size", format(total)], ["Sampling design", "Without replacement"]] as string[][], error: "" };
      }
      if (tool === "interval") {
        const value = zConfidenceInterval(parseScalar(mean, "Mean"), parseScalar(sd, "σ"), parseScalar(n, "Sample size"), parseScalar(confidence, "Confidence level"));
        return { lines: [["Standard error", format(value.standardError)], ["Critical z", format(value.criticalValue)], ["Margin of error", format(value.marginOfError)], ["Lower bound", format(value.lower)], ["Upper bound", format(value.upper)]] as string[][], error: "" };
      }
      if (tool === "fpc") {
        const value = finitePopulationStandardError(parseScalar(sd, "Standard deviation"), parseScalar(sampleSize, "Sample size"), parseScalar(population, "Population size"));
        return { lines: [["Uncorrected standard error", format(value.uncorrected)], ["Finite population correction", format(value.correction)], ["Adjusted standard error", format(value.adjusted)]] as string[][], error: "" };
      }
      if (tool === "stratified") {
        const value = stratifiedSampleAllocation(parseNumbers(populationSizes), parseNumbers(stratumSds), parseScalar(sampleSize, "Sample size"));
        return { lines: [["Proportional allocation", list(value.proportional)], ["Neyman allocation (equal costs)", list(value.neyman)], ["Allocated sample total", String(value.neyman.reduce((sum, item) => sum + item, 0))]] as string[][], error: "" };
      }
      if (tool === "timeSeries") {
        const values = parseNumbers(timeSeriesObservations);
        const moving = timeSeriesMovingAverages(values, parseScalar(movingWindow, "Moving-average window"));
        const trend = linearTimeTrend(values);
        const smoothing = simpleExponentialSmoothing(values, parseScalar(smoothingAlpha, "Smoothing constant α"));
        const metrics = forecastErrorMetrics(values.slice(1), smoothing.forecasts);
        return { lines: [
          ["Moving averages (assigned period: value)", moving.map((point) => `P${point.centerIndex + 1}: ${format(point.average)}`).join(" · ")],
          ["Linear trend", `Ŷ = ${format(trend.intercept)} + ${format(trend.slope)}t`],
          ["Next-period trend estimate", format(trend.nextForecast)],
          ["Simple smoothing final level / next forecast", format(smoothing.levels[smoothing.levels.length - 1])],
          ["One-step smoothing MAE", format(metrics.mae)],
          ["One-step smoothing RMSE", format(metrics.rmse)],
          ["One-step smoothing mean error (bias)", format(metrics.meanError)],
        ] as string[][], error: "" };
      }
      const value = simpleLinearRegression(parseNumbers(xValues), parseNumbers(yValues));
      return { lines: [["Slope", format(value.slope)], ["Intercept", format(value.intercept)], ["R²", format(value.rSquared)], ["Predictions", list(value.predictions)], ["Residuals", list(value.residuals)]] as string[][], error: "" };
    } catch (error) {
      return { lines: [] as string[][], error: error instanceof Error ? error.message : "Unable to calculate with these inputs." };
    }
  }, [tool, observations, n, k, p, lambda, mean, sd, confidence, normalValue, normalMean, population, successes, sampleSize, observed, populationSizes, stratumSds, xValues, yValues, timeSeriesObservations, movingWindow, smoothingAlpha]);

  const field = (label: string, value: string, update: (next: string) => void, hint?: string) => (
    <label className="stat-calculator-field">{label}<input value={value} onChange={(event) => update(event.target.value)} inputMode="decimal" aria-label={label} />{hint ? <small>{hint}</small> : null}</label>
  );

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="container course-page">
        <Link href="/courses/statistical-techniques" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> Back to Statistical Techniques</Link>
        <section className="course-hero">
          <Eyebrow>Interactive calculation tools / Unit-linked practice</Eyebrow>
          <h1 className="course-title">Statistical<br />Calculators</h1>
          <p className="course-description">Explore common statistical calculations with visible inputs, intermediate quantities and explicit validation. These tools support learning; always check the method assumptions before interpreting a result.</p>
          <div className="course-meta"><span><Calculator size={14} /> Ten calculation tools</span><span><ChartNoAxesCombined size={14} /> Live recalculation</span></div>
        </section>
        <SurfaceCard className="stat-calculator-card">
          <label className="stat-calculator-field">Calculation<select value={tool} onChange={(event) => setTool(event.target.value as Tool)}>{Object.entries(toolNames).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          <div className="stat-calculator-inputs">
            {tool === "summary" ? field("Observations (comma or space separated)", observations, setObservations, "Example: 2, 4, 4, 6, 9") : null}
            {tool === "binomial" ? <>{field("Number of trials (n)", n, setN)}{field("Number of successes (k)", k, setK)}{field("Success probability (p)", p, setP)}</> : null}
            {tool === "poisson" ? <>{field("Average rate (λ)", lambda, setLambda)}{field("Event count (k)", k, setK)}</> : null}
            {tool === "normal" ? <>{field("Threshold value (x)", normalValue, setNormalValue)}{field("Population mean (μ)", normalMean, setNormalMean)}{field("Population SD (σ)", sd, setSd)}</> : null}
            {tool === "hypergeometric" ? <>{field("Population size (N)", population, setPopulation)}{field("Population successes (K)", successes, setSuccesses)}{field("Sample size (n)", sampleSize, setSampleSize)}{field("Observed successes (k)", observed, setObserved, "Sampling is without replacement.")}</> : null}
            {tool === "interval" ? <>{field("Sample mean", mean, setMean)}{field("Population SD (σ)", sd, setSd)}{field("Sample size (n)", n, setN)}<label className="stat-calculator-field">Confidence level<select value={confidence} onChange={(event) => setConfidence(event.target.value)}><option value="0.9">90%</option><option value="0.95">95%</option><option value="0.98">98%</option><option value="0.99">99%</option></select></label></> : null}
            {tool === "fpc" ? <>{field("Population SD (σ)", sd, setSd)}{field("Sample size (n)", sampleSize, setSampleSize)}{field("Population size (N)", population, setPopulation)}</> : null}
            {tool === "stratified" ? <>{field("Stratum population sizes (Nₕ)", populationSizes, setPopulationSizes, "Example: 5000, 1000, 2000, 2000")}{field("Stratum standard deviations (Sₕ)", stratumSds, setStratumSds, "Enter one value per stratum.")}{field("Total sample size (n)", sampleSize, setSampleSize)}</> : null}
            {tool === "regression" ? <>{field("x observations", xValues, setXValues)}{field("y observations", yValues, setYValues)}</> : null}
            {tool === "timeSeries" ? <>{field("Time-ordered observations", timeSeriesObservations, setTimeSeriesObservations, "Enter oldest to newest, separated by commas or spaces. The first value initialises simple exponential smoothing.")}{field("Moving-average window", movingWindow, setMovingWindow, "Use 3 for a three-period moving average.")}{field("Smoothing constant (α)", smoothingAlpha, setSmoothingAlpha, "Must be greater than 0 and at most 1.")}</> : null}
          </div>
          <section className="stat-calculator-results" aria-live="polite" aria-atomic="true">
            <h2>Calculated results</h2>
            {result.error ? <p className="stat-calculator-error" role="alert">{result.error}</p> : <dl>{result.lines.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
          </section>
        </SurfaceCard>
        <SurfaceCard className="principle-card">
          <div>
            <Eyebrow>Interpretation matters</Eyebrow>
            <h2 className="principle-title">A correct number can still answer the wrong question.</h2>
            <p className="principle-description">The mean interval tool assumes a known population standard deviation and a normal critical value. The normal calculator reports a lower-tail probability. Hypergeometric probability applies to sampling without replacement. Neyman allocation assumes equal unit costs. Regression describes a fitted linear association, not causation. The time-series lab assumes observations are entered in chronological order; its linear trend and simple smoothing forecasts are baselines, not seasonal models.</p>
            <Link href="/courses/statistical-techniques/formula-reference">Review formulas and assumptions →</Link>
          </div>
        </SurfaceCard>
      </main>
    </>
  );
}
