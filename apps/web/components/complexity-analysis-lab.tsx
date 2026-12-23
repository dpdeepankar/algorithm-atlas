"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { analyzeOperationCount, type ComplexityModel } from "../../../packages/algorithm-engine/src";

const MODEL_LABELS: Record<ComplexityModel, string> = {
  constant: "Constant work",
  linear: "One loop",
  quadratic: "Nested loops",
  triangular: "Triangular nested loop",
  logarithmic: "Repeated halving",
};

export function ComplexityAnalysisLab() {
  const [model, setModel] = useState<ComplexityModel>("triangular");
  const [inputSize, setInputSize] = useState("8");
  const result = useMemo(() => {
    try {
      return { analysis: analyzeOperationCount(model, Number(inputSize)), error: "" };
    } catch (error) {
      return { analysis: null, error: error instanceof Error ? error.message : "Invalid input." };
    }
  }, [model, inputSize]);

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Algorithm analysis practical</p>
        <h1>Algorithm analysis and operation counts</h1>
        <p>Choose a loop model, vary the input size, and compare exact operation counts with asymptotic growth. The calculator exposes the model; it does not replace deriving the count.</p>
        <div className="lab-complexity"><span><strong>Runtime model</strong>Counted operations</span><span><strong>Input bound</strong>1 to 1,000,000</span></div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Operation count calculator">
        <div className="lab-workspace-heading"><div><p className="eyebrow">Experiment 1</p><h2>Choose an execution pattern</h2></div></div>
        <div className="practical-lab-control-grid">
          <label>Loop model
            <select aria-label="Growth model" value={model} onChange={(event) => setModel(event.target.value as ComplexityModel)}>
              {Object.entries(MODEL_LABELS).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
            </select>
          </label>
          <label>Input size n
            <input aria-label="Input size n" type="number" min="1" max="1000000" value={inputSize} onChange={(event) => setInputSize(event.target.value)} />
          </label>
        </div>
        {result.error ? <p className="lab-generation-error" role="alert">{result.error}</p> : null}
        {result.analysis ? (
          <>
            <div className="practical-address-results">
              <div><span>Exact operation count at n = {result.analysis.inputSize}</span><strong>{result.analysis.operationCount.toLocaleString("en-IN")}</strong><code>{result.analysis.formula}</code></div>
              <div><span>Asymptotic growth class</span><strong>{result.analysis.growthClass}</strong><code>{MODEL_LABELS[model]}</code></div>
            </div>
            <div className="practical-address-results">
              <div><span>At doubled input, 2n = {result.analysis.doubledInputSize}</span><strong>{result.analysis.doubledOperationCount.toLocaleString("en-IN")}</strong><code>Same model, twice the input</code></div>
              <div><span>Growth ratio when input doubles</span><strong>{(result.analysis.doubledOperationCount / result.analysis.operationCount).toFixed(2)}×</strong><code>Count(2n) / Count(n)</code></div>
            </div>
          </>
        ) : null}
      </section>

      <section className="lab-workspace surface-card" aria-label="Analysis exercises">
        <div className="lab-workspace-heading"><div><p className="eyebrow">Experiment 2</p><h2>Derive before you calculate</h2></div></div>
        <ol className="practical-practical-tasks">
          <li>For a single loop, write the exact number of body executions and justify why the growth is linear.</li>
          <li>For a nested loop with both bounds n, derive n × n rather than relying on the word nested.</li>
          <li>For a triangular loop, derive 1 + 2 + … + n = n(n + 1)/2.</li>
          <li>For repeated halving, explain why the number of iterations grows logarithmically.</li>
          <li>Compare the measured count at n and 2n. Explain why the ratio approaches a constant for linear growth and roughly four for quadratic growth.</li>
        </ol>
        <p className="muted">The exact formulas are simplified operation-count models. Real programs also have loop-control, memory and machine-dependent costs.</p>
      </section>
    </div>
  );
}
