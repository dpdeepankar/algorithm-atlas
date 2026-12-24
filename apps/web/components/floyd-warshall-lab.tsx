"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createFloydWarshallTrace, DEFAULT_FLOYD_WARSHALL_GRAPH } from "../../../packages/algorithm-engine/src";

function reconstructPath(nextHops: Array<Array<string | null>>, nodeIds: string[], source: number, destination: number): string[] {
  if (source < 0 || destination < 0 || !nextHops[source]?.[destination]) return [];
  const path = [nodeIds[source]];
  let current = source;
  for (let step = 0; step < nodeIds.length && current !== destination; step += 1) {
    const nextId = nextHops[current][destination];
    if (!nextId) return [];
    const next = nodeIds.indexOf(nextId);
    if (next < 0) return [];
    current = next;
    path.push(nodeIds[current]);
  }
  return current === destination ? path : [];
}

export function FloydWarshallLab() {
  const [source, setSource] = useState("A");
  const [destination, setDestination] = useState("D");
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createFloydWarshallTrace(DEFAULT_FLOYD_WARSHALL_GRAPH), []);
  const event = trace.events[step - 1];
  const model = event?.model ?? trace.initialModel;
  const finalModel = trace.finalModel;
  const complete = step >= trace.events.length;
  const sourceIndex = finalModel.nodeIds.indexOf(source);
  const destinationIndex = finalModel.nodeIds.indexOf(destination);
  const finalCell = sourceIndex >= 0 && destinationIndex >= 0 ? finalModel.cells[sourceIndex][destinationIndex] : null;
  const affected = sourceIndex >= 0 && destinationIndex >= 0 && finalModel.negativeCyclePairs[sourceIndex][destinationIndex];
  const reachable = finalCell !== null && finalCell.value !== null;
  const pathIds = affected ? [] : reconstructPath(finalModel.nextHops, finalModel.nodeIds, sourceIndex, destinationIndex);
  const pathLabels = pathIds.map((id) => finalModel.labels[finalModel.nodeIds.indexOf(id)]);
  const focused = new Set((event?.focus.cells ?? []).map((cell) => cell.row + ":" + cell.column));
  const affectedPairCount = model.negativeCyclePairs.flat().filter(Boolean).length;
  const currentSourceIndex = model.nodeIds.indexOf(source);
  const currentDestinationIndex = model.nodeIds.indexOf(destination);
  const currentPairCell = currentSourceIndex >= 0 && currentDestinationIndex >= 0 ? model.cells[currentSourceIndex][currentDestinationIndex] : null;
  const currentPairAffected = currentSourceIndex >= 0 && currentDestinationIndex >= 0 && model.negativeCyclePairs[currentSourceIndex][currentDestinationIndex];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(step + 1, trace.events.length);
      setStep(next);
      if (next >= trace.events.length) setPlaying(false);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, step, speed, trace.events.length]);

  function reset() { setPlaying(false); setStep(0); }
  function displayValue(value: number | string | null): string { return value === null ? "∞" : String(value); }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Dynamic programming</p>
        <h1>Floyd-Warshall all-pairs shortest paths</h1>
        <p>Compute the shortest distance between every pair of vertices. Each stage allows one more vertex to be used as an intermediate point in a route.</p>
        <div className="lab-complexity">
          <span><strong>Time</strong>O(V³)</span>
          <span><strong>Auxiliary space</strong>O(V²)</span>
          <span><strong>Supports</strong>Negative edges</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Floyd-Warshall all-pairs shortest-path visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Dynamic-programming state</p><h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2></div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>

        <div className="floyd-pair-controls">
          <label htmlFor="floyd-source">Source
            <select id="floyd-source" value={source} onChange={(e) => setSource(e.target.value)}>
              {finalModel.nodeIds.map((id, index) => <option key={id} value={id}>{finalModel.labels[index]}</option>)}
            </select>
          </label>
          <label htmlFor="floyd-destination">Destination
            <select id="floyd-destination" value={destination} onChange={(e) => setDestination(e.target.value)}>
              {finalModel.nodeIds.map((id, index) => <option key={id} value={id}>{finalModel.labels[index]}</option>)}
            </select>
          </label>
        </div>

        <div className="floyd-stage-panel graph-state-panel">
          <h3>Intermediate vertex</h3>
          <p>{model.currentIntermediate === null ? "Not started" : model.labels[model.currentIntermediate] + " is now allowed as an intermediate vertex."}</p>
          <p>Rule: D[i,j] = min(D[i,j], D[i,k] + D[k,j])</p>
        </div>

        <div className="floyd-matrix-wrap">
          <table className="floyd-matrix" aria-label="All-pairs shortest-path distance matrix">
            <thead><tr><th scope="col">From / To</th>{model.labels.map((label) => <th scope="col" key={label}>{label}</th>)}</tr></thead>
            <tbody>
              {model.cells.map((row, rowIndex) => <tr key={model.nodeIds[rowIndex]}>
                <th scope="row">{model.labels[rowIndex]}</th>
                {row.map((cell, columnIndex) => {
                  const key = rowIndex + ":" + columnIndex;
                  const isNegative = model.negativeCyclePairs[rowIndex][columnIndex];
                  const isActive = focused.has(key);
                  return <td key={model.nodeIds[columnIndex]} className={(isActive ? "is-active " : "") + (isNegative ? "is-negative-infinity" : "")} aria-label={"Distance from " + model.labels[rowIndex] + " to " + model.labels[columnIndex] + ": " + displayValue(cell.value)}>
                    {displayValue(cell.value)}
                  </td>;
                })}
              </tr>)}
            </tbody>
          </table>
        </div>
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Choose Play or Next to begin the intermediate-vertex stages."}</p>

        <div className="graph-state-panels">
          <section className="graph-state-panel" aria-label="Pair result"><h3>Selected pair</h3>
            <p>{currentPairCell ? source + " → " + destination + ": " + displayValue(currentPairCell.value) : "Select a valid pair."}</p>
            <p>{currentPairAffected ? "Affected by a negative cycle" : currentPairCell?.value !== null && currentPairCell !== null ? "A route exists" : "No route exists"}</p>
          </section>
          <section className="graph-state-panel" aria-label="Negative cycle summary"><h3>Negative cycles</h3>
            <p>{affectedPairCount ? affectedPairCount + " pairs affected by negative cycles" : "No negative cycle detected"}</p>
          </section>
        </div>

        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((current) => !current)}>{playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : complete ? "Replay" : "Play"}</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.max(0, current - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.min(trace.events.length, current + 1)); }} disabled={complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option><option value={100}>3×</option></select></label>
        </div>
        <div className="lab-progress-track" role="progressbar" aria-label="Floyd-Warshall progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}><span style={{ width: (step / trace.events.length) * 100 + "%" }} /></div>
        <div className="lab-metrics"><span><strong>{model.currentIntermediate === null ? 0 : model.currentIntermediate + 1}</strong> intermediate stages</span><span><strong>{event?.comparisons ?? 0}</strong> pair evaluations</span><span><strong>{event?.writes ?? 0}</strong> distance updates</span></div>
        {complete ? <p className={affected ? "floyd-negative-warning" : "lab-result-found"}>{affected ? "No finite shortest route from " + source + " to " + destination + ": a route can pass through a negative cycle." : !reachable ? "No route exists from " + source + " to " + destination + "." : "Shortest route: " + pathLabels.join(" → ") + " · total cost " + finalCell?.value}</p> : <p className="lab-event-message">The final all-pairs result is confirmed when every intermediate vertex has been considered.</p>}
      </section>

      <section className="lab-explanation"><div><p className="eyebrow">What to observe</p><h2>One more allowed intermediate</h2></div>
        <p>At stage k, the algorithm asks whether the best known route from i to j improves by travelling from i to k and then k to j. The table is the dynamic-programming state. Unlike Dijkstra and Bellman-Ford, Floyd-Warshall computes every source/destination pair together. A negative diagonal value reveals a negative cycle; only pairs that can reach and leave such a cycle are marked −∞.</p>
      </section>
    </div>
  );
}
