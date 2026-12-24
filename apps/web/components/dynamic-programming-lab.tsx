"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { computeKnapsackTrace } from "../../../packages/algorithm-engine/src/dynamic-programming";

const ITEMS = [
  { id: "a", name: "A", weight: 2, value: 3 },
  { id: "b", name: "B", weight: 3, value: 4 },
  { id: "c", name: "C", weight: 4, value: 5 },
];

export function DynamicProgrammingLab() {
  const [capacityInput, setCapacityInput] = useState("5");
  const [stepIndex, setStepIndex] = useState(-1);
  const capacity = Number(capacityInput);
  const validCapacity = capacityInput.trim() !== "" && Number.isSafeInteger(capacity) && capacity >= 0 && capacity <= 12;
  const trace = useMemo(() => validCapacity ? computeKnapsackTrace(ITEMS, capacity) : null, [capacity, validCapacity]);
  const currentStep = trace && stepIndex >= 0 ? trace.steps[stepIndex] : undefined;
  const completed = Boolean(trace && stepIndex >= trace.steps.length - 1 && trace.steps.length > 0);
  const visibleCells = stepIndex + 1;

  function reset() {
    setCapacityInput("5");
    setStepIndex(-1);
  }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Algorithm design</p>
        <h1>Dynamic Programming: State, Transition and Table</h1>
        <p>Trace 0/1 knapsack one state at a time. Each cell makes the take-or-skip decision using only the previous item row, so an item cannot be reused.</p>
      </header>

      <section className="lab-workspace">
        <div className="lab-controls">
          <label className="lab-config-control">Knapsack capacity
            <input className="lab-input" type="number" min="0" max="12" step="1" value={capacityInput}
              onChange={(event) => { setCapacityInput(event.target.value); setStepIndex(-1); }} />
          </label>
          <button className="button-primary" type="button" disabled={!trace || trace.steps.length === 0}
            onClick={() => setStepIndex((index) => Math.min(index + 1, (trace?.steps.length ?? 1) - 1))}>
            <ChevronRight size={14} /> Next state
          </button>
          <button className="button-secondary" type="button" disabled={stepIndex < 0}
            onClick={() => setStepIndex((index) => Math.max(-1, index - 1))}>
            <ChevronLeft size={14} /> Previous
          </button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
        </div>

        {!validCapacity ? <p className="lab-error" role="alert">Enter a whole-number capacity from 0 to 12.</p> : null}

        <div className="lab-event-panel">
          <p className="eyebrow">Item set</p>
          <div style={{ overflowX: "auto" }}>
            <table><thead><tr><th>Item</th><th>Weight</th><th>Value</th></tr></thead>
              <tbody>{ITEMS.map((item) => <tr key={item.id}><th scope="row">{item.name}</th><td>{item.weight}</td><td>{item.value}</td></tr>)}</tbody>
            </table>
          </div>
          <p>State: <code>dp[i][c]</code> = maximum value using the first <code>i</code> items with total weight at most <code>c</code>.</p>
          <p>Transition: <code>max(dp[i−1][c], value[i] + dp[i−1][c−weight[i]])</code>, when the item fits. Otherwise, skip it.</p>
          <p>Base row: <code>dp[0][c] = 0</code>. With no items, every capacity has value zero.</p>
        </div>

        {trace ? <>
          <div className="lab-event-panel">
            <p className="eyebrow">DP table · row = items considered, column = capacity</p>
            <div style={{ overflowX: "auto" }}>
              <table>
                <thead><tr><th scope="col">i / c</th>{Array.from({ length: capacity + 1 }, (_, c) => <th scope="col" key={c}>{c}</th>)}</tr></thead>
                <tbody>
                  {trace.table.map((row, i) => <tr key={i}>
                    <th scope="row">{i === 0 ? "0 items" : `Item ${ITEMS[i - 1].name}`}</th>
                    {row.map((value, c) => {
                      const stepNumber = i === 0 ? -1 : (i - 1) * (capacity + 1) + c;
                      const isVisible = i === 0 || stepNumber < visibleCells;
                      const isCurrent = currentStep?.itemIndex === i && currentStep.capacity === c;
                      return <td key={c} aria-current={isCurrent ? "step" : undefined}
                        style={{ textAlign: "center", minWidth: 42, background: isCurrent ? "var(--surface-raised, var(--surface))" : undefined, outline: isCurrent ? "2px solid var(--accent)" : undefined }}>
                        {isVisible ? value : "·"}
                      </td>;
                    })}
                  </tr>)}
                </tbody>
              </table>
            </div>
            <p>Computed states: <strong>{Math.max(0, visibleCells)} / {trace.steps.length}</strong></p>
          </div>

          <div className="lab-event-panel" aria-live="polite">
            <p className="eyebrow">Current transition</p>
            {currentStep ? <>
              <p><strong>dp[{currentStep.itemIndex}][{currentStep.capacity}] = {currentStep.chosenValue}</strong></p>
              <p>Skip candidate: {currentStep.excludeValue}. Take candidate: {currentStep.includeValue === null ? "not feasible" : currentStep.includeValue}.</p>
              <p>{currentStep.explanation}</p>
            </> : <p>Press “Next state” to compute the first cell. The base row is already initialised.</p>}
          </div>

          {completed ? <div className="lab-event-panel" aria-live="polite">
            <p className="eyebrow">Reconstruction</p>
            <p>Optimal value: <strong>{trace.optimumValue}</strong>. Selected items: <strong>{trace.selectedItems.length ? trace.selectedItems.map((item) => item.name).join(", ") : "none"}</strong>.</p>
            <p>Total weight: {trace.usedWeight} / {capacity}. Backtracking compares adjacent rows; a strict increase means the current item was selected.</p>
          </div> : null}
        </> : null}

        <div className="lab-complexity-note"><strong>Complexity:</strong> the table has (n + 1)(W + 1) states, each taking O(1) work: O(nW) time and O(nW) space. This is pseudo-polynomial because W is a numeric capacity, not its input bit length. A one-row optimisation uses O(W) space only when capacities are updated downward.</div>
      </section>
    </div>
  );
}
