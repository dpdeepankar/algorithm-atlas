"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createLinkedListTrace, type LinkedListOperation } from "../../../packages/algorithm-engine/src";

const DEFAULT_OPERATIONS: LinkedListOperation[] = [
  { type: "append", value: 10 }, { type: "append", value: 20 }, { type: "append", value: 30 },
  { type: "prepend", value: 5 }, { type: "insert-after", after: 20, value: 25 },
  { type: "delete", value: 10 }, { type: "reverse" },
];

export function LinkedListLab() {
  const [operations, setOperations] = useState(DEFAULT_OPERATIONS);
  const [value, setValue] = useState("40");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(650);
  const [error, setError] = useState("");
  const trace = useMemo(() => {
    try { return { value: createLinkedListTrace(operations), error: "" }; }
    catch (e) { return { value: null, error: e instanceof Error ? e.message : "Unable to create trace." }; }
  }, [operations]);
  const event = trace.value?.events[step - 1];
  const model = event?.model ?? trace.value?.initialModel;
  const complete = Boolean(trace.value && step >= trace.value.events.length);

  useEffect(() => {
    if (!playing || !trace.value) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(step + 1, trace.value!.events.length);
      setStep(next);
      if (next >= trace.value!.events.length) setPlaying(false);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, step, speed, trace.value]);

  function add(type: "append" | "prepend" | "delete" | "search") {
    const parsed = Number(value);
    if (!value.trim() || !Number.isFinite(parsed)) { setError("Enter a finite numeric value."); return; }
    if (operations.length >= 12) { setError("A trace supports at most 12 operations. Reset the sequence to continue."); return; }
    setPlaying(false); setStep(0); setError("");
    setOperations((current) => [...current, { type, value: parsed }]);
  }
  function reset() { setPlaying(false); setStep(0); }
  const nodes = model?.nodes ?? [];
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const ordered: typeof nodes = [];
  let cursor = model?.headId ?? null;
  while (cursor) {
    const current = byId.get(cursor);
    if (!current || ordered.some((item) => item.id === current.id)) break;
    ordered.push(current); cursor = current.nextId;
  }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Linear data structures</p>
        <h1>Singly linked list</h1>
        <p>Follow node references as operations change the chain. The boxes show stored values; arrows show next pointers. A node&apos;s physical position is not its logical successor.</p>
        <div className="lab-complexity">
          <span><strong>Access by index</strong>O(n)</span><span><strong>Insert at head</strong>O(1)</span><span><strong>Search / delete by value</strong>O(n)</span>
        </div>
      </header>
      <section className="lab-workspace surface-card" aria-label="Linked list visualizer">
        <div className="lab-workspace-heading"><div><p className="eyebrow">Pointer state</p><h2>{event ? "Operation trace" : "Initial state"}</h2></div><span className="lab-step-count">Step {step} / {trace.value?.events.length ?? 0}</span></div>
        <div className="string-input-controls">
          <label>Value<input aria-label="Linked list value" value={value} onChange={(e) => setValue(e.target.value)} inputMode="decimal" /></label>
          <button className="button-secondary" onClick={() => add("append")} type="button">Append</button>
          <button className="button-secondary" onClick={() => add("prepend")} type="button">Prepend</button>
          <button className="button-secondary" onClick={() => add("delete")} type="button">Delete first match</button>
          <button className="button-secondary" onClick={() => add("search")} type="button">Search</button>
          <button className="button-secondary" onClick={() => { if (operations.length >= 12) { setError("A trace supports at most 12 operations."); return; } setPlaying(false); setStep(0); setOperations((current) => [...current, { type: "reverse" }]); setError(""); }} type="button">Reverse</button>
        </div>
        {error || trace.error ? <p className="lab-generation-error" role="alert">{error || trace.error}</p> : null}
        <div className="linked-list-canvas" role="group" aria-label="Linked list nodes and references">
          <div className="linked-list-endpoint"><strong>HEAD</strong><span>{model?.headId ? "↓" : "∅"}</span></div>
          {ordered.length === 0 ? <p className="lab-empty-state">The list is empty.</p> : ordered.map((node, index) => (
            <div className="linked-list-item" key={node.id}>
              <div className={"linked-list-node" + (event?.focus.nodeIds?.includes(node.id) ? " is-focused" : "")} aria-label={"Node " + node.value}>
                <strong>{node.value}</strong><small>next: {node.nextId ? byId.get(node.nextId)?.value : "null"}</small>
              </div>
              {index < ordered.length - 1 ? <span className="linked-list-arrow" aria-hidden="true">→</span> : <span className="linked-list-null">→ null</span>}
            </div>
          ))}
          <div className="linked-list-endpoint"><strong>TAIL</strong><span>{model?.tailId ? "↑" : "∅"}</span></div>
        </div>
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Press Next or Play to inspect each pointer update."}</p>
        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((v) => !v)} disabled={!trace.value}><span>{playing ? <Pause size={15} /> : <Play size={15} />}</span>{playing ? "Pause" : complete ? "Replay" : "Play"}</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((v) => Math.max(0, v - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((v) => Math.min(trace.value?.events.length ?? 0, v + 1)); }} disabled={!trace.value || complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option></select></label>
        </div>
        <div className="lab-metrics"><span><strong>{model?.size ?? 0}</strong> reachable nodes</span><span><strong>{trace.value?.comparisons ?? 0}</strong> comparisons</span><span><strong>{trace.value?.writes ?? 0}</strong> link / node writes</span></div>
        {complete ? <p className="lab-result-found">Trace complete. Head, tail, size, and reachability invariants were checked.</p> : null}
      </section>
      <section className="lab-explanation"><div><p className="eyebrow">What to observe</p><h2>Links, not positions</h2></div><p>Appending requires finding or maintaining the tail. Inserting after a known node changes a constant number of references, but finding that node still costs O(n). Deleting a node requires its predecessor in a singly linked list. Reversal changes every next reference, so it is O(n), not O(1).</p></section>
    </div>
  );
}
