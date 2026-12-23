"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createStronglyConnectedComponentsTrace, DEFAULT_SCC_GRAPH } from "../../../packages/algorithm-engine/src";
import { GraphRenderer } from "@/components/graph-traversal-lab";

export function StronglyConnectedComponentsLab() {
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createStronglyConnectedComponentsTrace(DEFAULT_SCC_GRAPH), []);
  const event = trace.events[step - 1];
  const model = event?.model ?? trace.initialModel;
  const complete = step >= trace.events.length;
  const groups = new Map<string, string[]>();
  for (const [nodeId, componentId] of Object.entries(model.componentIds ?? {})) {
    const members = groups.get(componentId) ?? [];
    members.push(nodeId);
    groups.set(componentId, members);
  }
  const focusedNodeIds = event?.focus.nodeIds ?? [];
  const focusedEdgeIds = event?.focus.edgeIds ?? [];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(step + 1, trace.events.length);
      setStep(next);
      if (next >= trace.events.length) setPlaying(false);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, step, speed, trace.events.length]);

  function reset() {
    setPlaying(false);
    setStep(0);
  }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Directed graphs</p>
        <h1>Strongly Connected Components</h1>
        <p>Trace Kosaraju&apos;s two-pass algorithm. The first DFS records finishing order; the second DFS walks the transposed graph in reverse finishing order to isolate maximal groups of mutually reachable vertices.</p>
        <div className="lab-complexity">
          <span><strong>Time</strong>O(V + E)</span>
          <span><strong>Auxiliary space</strong>O(V + E)</span>
          <span><strong>Algorithm</strong>Kosaraju</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="Strongly connected components visualizer">
        <div className="lab-workspace-heading">
          <div>
            <p className="eyebrow">{model.phase === "component-assignment" ? "Pass 2 / Transposed graph" : "Pass 1 / Original graph"}</p>
            <h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2>
          </div>
          <span className="lab-step-count">Step {step} / {trace.events.length}</span>
        </div>

        <GraphRenderer model={model} focusedNodeIds={focusedNodeIds} focusedEdgeIds={focusedEdgeIds} />
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Choose Play or Next to compute the finishing order."}</p>

        <div className="graph-state-panels">
          <section className="graph-state-panel" aria-label="DFS finishing order">
            <h3>Finishing order</h3>
            <p>{model.finishingOrder?.length ? model.finishingOrder.join(" → ") : "Not computed yet"}</p>
          </section>
          <section className="graph-state-panel" aria-label="Strongly connected components">
            <h3>Components found</h3>
            {groups.size ? (
              <ul>{[...groups.entries()].map(([id, members]) => <li key={id}><strong>{id}</strong>: {members.join(", ")}</li>)}</ul>
            ) : <p>None assigned yet</p>}
          </section>
        </div>

        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((current) => !current)}>
            {playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : complete ? "Replay" : "Play"}
          </button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.max(0, current - 1)); }} disabled={step === 0}>
            <ChevronLeft size={15} /> Previous
          </button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.min(trace.events.length, current + 1)); }} disabled={complete}>
            Next <ChevronRight size={15} />
          </button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed
            <select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
              <option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option>
            </select>
          </label>
        </div>

        <div className="lab-progress-track" role="progressbar" aria-label="SCC algorithm progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}>
          <span style={{ width: (trace.events.length ? (step / trace.events.length) * 100 : 0) + "%" }} />
        </div>

        <div className="lab-metrics">
          <span><strong>{model.componentCount ?? 0}</strong> components identified</span>
          <span><strong>{event?.comparisons ?? 0}</strong> edges examined</span>
          <span><strong>{event?.writes ?? 0}</strong> state writes</span>
          {complete ? <span className="lab-result-found">Found {model.componentCount} strongly connected components</span> : null}
        </div>
      </section>

      <section className="lab-explanation">
        <div><p className="eyebrow">What to observe</p><h2>Why the second pass uses reversed edges</h2></div>
        <p>Finishing order in the original graph arranges SCCs so that a DFS on the transpose cannot leak into a previously completed component. Each second-pass DFS tree therefore captures one entire SCC. A single DFS tree in the original graph is not, by itself, a strongly connected component.</p>
      </section>
    </div>
  );
}
