"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createHeapTrace, DEFAULT_HEAP_OPERATIONS, type HeapOperation } from "../../../packages/algorithm-engine/src";

export function HeapLab() {
  const [mode, setMode] = useState<"min" | "max">("min");
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const [scenario, setScenario] = useState<"structure" | "operations" | "build" | "priority-queue">("operations");
  const [operations, setOperations] = useState<HeapOperation[]>(DEFAULT_HEAP_OPERATIONS);
  const trace = useMemo(() => createHeapTrace(mode, operations), [mode, operations]);
  const event = trace.events[step - 1];
  const model = event?.model ?? trace.initialModel;
  const complete = step >= trace.events.length;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(step + 1, trace.events.length);
      setStep(next);
      if (next >= trace.events.length) setPlaying(false);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, step, speed, trace.events.length]);
  const levels = Array.from({ length: Math.ceil(Math.log2(model.values.length + 1)) }, (_, level) => level);
  function reset() { setPlaying(false); setStep(0); setScenario("operations"); setOperations(DEFAULT_HEAP_OPERATIONS); }
  function loadStructureExample(nextMode: "min" | "max" = mode) {
    setPlaying(false);
    setStep(0);
    setScenario("structure");
    setOperations([{ type: "build", values: nextMode === "min" ? [7, 18, 12, 42, 26, 35] : [42, 18, 35, 7, 26, 12] }]);
  }
  function loadOperationsTrace() {
    setPlaying(false);
    setStep(0);
    setScenario("operations");
    setOperations(DEFAULT_HEAP_OPERATIONS);
  }
  function loadBuildHeapExample(nextMode: "min" | "max" = mode) {
    setPlaying(false);
    setStep(0);
    setScenario("build");
    setOperations([{ type: "build", values: nextMode === "min" ? [42, 18, 35, 7, 26, 12] : [7, 18, 12, 42, 26, 35] }]);
  }
  function loadPriorityQueueExample() {
    setPlaying(false);
    setStep(0);
    setScenario("priority-queue");
    setOperations([
      { type: "insert", value: 40 }, { type: "insert", value: 10 }, { type: "insert", value: 30 },
      { type: "peek" }, { type: "extract" }, { type: "insert", value: 5 },
      { type: "peek" }, { type: "extract" },
    ]);
  }
  return <div className="container lab-detail-page">
    <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
    <header className="lab-detail-header">
      <p className="eyebrow">Interactive lab / Trees and priority queues</p><h1>Binary Heap &amp; Priority Queue</h1>
      <p>See how a complete binary tree stored in an array maintains its heap invariant. Compare min-heaps and max-heaps through insertion, sift-up, peek, and extract-root operations.</p>
      <div className="lab-complexity"><span><strong>Peek</strong>O(1)</span><span><strong>Insert</strong>O(log n)</span><span><strong>Extract</strong>O(log n)</span><span><strong>Build heap</strong>O(n)</span></div>
    </header>
    <section className="lab-workspace surface-card" aria-label="Binary heap visualizer">
      <div className="lab-workspace-heading"><div><p className="eyebrow">Execution state</p><h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2></div><span className="lab-step-count">Step {step} / {trace.events.length}</span></div>
      <label className="heap-mode-control" htmlFor="heap-mode">Heap invariant
        <select id="heap-mode" value={mode} onChange={(e) => { const nextMode = e.target.value as "min" | "max"; setPlaying(false); setStep(0); setMode(nextMode); if (scenario === "structure") loadStructureExample(nextMode); else if (scenario === "build") loadBuildHeapExample(nextMode); else if (scenario === "priority-queue") loadPriorityQueueExample(); }}><option value="min">Min-heap (smallest at root)</option><option value="max">Max-heap (largest at root)</option></select>
      </label>
      <div className="heap-scenario-controls" aria-label="Heap learning scenarios"><button className={scenario === "structure" ? "button-primary" : "button-secondary"} type="button" onClick={() => loadStructureExample()}>Load valid heap structure</button><button className={scenario === "operations" ? "button-primary" : "button-secondary"} type="button" onClick={loadOperationsTrace}>Load operations trace</button><button className={scenario === "build" ? "button-primary" : "button-secondary"} type="button" onClick={() => loadBuildHeapExample()}>Load bottom-up build example</button><button className={scenario === "priority-queue" ? "button-primary" : "button-secondary"} type="button" onClick={loadPriorityQueueExample}>Load priority queue workload</button></div>
      <div className="heap-tree" role="group" aria-label={mode + " heap tree"}>
        {levels.map((level) => { const start = 2 ** level - 1; const entries = model.values.slice(start, start + 2 ** level); if (!entries.length) return null; return <div className="heap-level" key={level}>{entries.map((value, offset) => { const index = start + offset; return <div className={"heap-node " + (model.activeIndices.includes(index) ? "is-active" : "")} key={index}><span>{value}</span><small>i={index}</small></div>; })}</div>; })}
        {!model.values.length ? <p>Heap is empty.</p> : null}
      </div>
      <p className="lab-event-message" aria-live="polite">{event?.message ?? "Play the trace to watch the heap invariant being maintained."}</p>
      <div className="heap-array-panel"><h3>Array representation</h3><div className="heap-array">{model.values.map((value, index) => <span className={model.activeIndices.includes(index) ? "is-active" : ""} key={index}>{index}: {value}</span>)}</div><p>For index i: parent = ⌊(i − 1) / 2⌋, left = 2i + 1, right = 2i + 2.</p></div>
      <div className="lab-controls">
        <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((current) => !current)}>{playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : complete ? "Replay" : "Play"}</button>
        <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.max(0, current - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
        <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.min(trace.events.length, current + 1)); }} disabled={complete}>Next <ChevronRight size={15} /></button>
        <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
        <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option><option value={100}>3×</option></select></label>
      </div>
      <div className="lab-progress-track" role="progressbar" aria-label="Heap operation progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}><span style={{ width: (step / trace.events.length) * 100 + "%" }} /></div>
      <div className="lab-metrics"><span><strong>{model.values.length}</strong> elements</span><span><strong>{event?.comparisons ?? 0}</strong> comparisons</span><span><strong>{event?.writes ?? 0}</strong> writes</span></div>
      <div className="heap-result"><strong>Last result:</strong> {model.lastOperation === "peek" || model.lastOperation === "extract" ? model.extractedValue ?? "empty heap" : "No query result"}</div>
    </section>
    <section className="lab-explanation"><div><p className="eyebrow">Two independent invariants</p><h2>{mode === "min" ? "Parent ≤ children" : "Parent ≥ children"}</h2></div><p>A binary heap must be a complete binary tree and satisfy the heap-order property. In a min-heap, each parent is no greater than its children; in a max-heap, each parent is no smaller. This does not make the array globally sorted: only the root is guaranteed to be the minimum or maximum. Insert uses sift-up; extract-root uses sift-down. Bottom-up build-heap starts at the last non-leaf and processes internal nodes in reverse level order. Although an individual sift-down can cost O(log n), the total build cost is O(n) because most nodes are close to the leaves.</p></section>
    <section className="lab-explanation"><div><p className="eyebrow">Priority queue contract</p><h2>Insert, peek, extract</h2></div><p>A priority queue is an abstract data type, not a specific tree. Insert adds an item with a priority, peek observes the highest-priority item, and extract removes it. This heap-backed implementation uses O(log n) insertion, O(1) peek, and O(log n) extraction. Equal-priority tie-breaking and stable ordering require an explicit policy in the item comparator.</p></section>
  </div>;
}
