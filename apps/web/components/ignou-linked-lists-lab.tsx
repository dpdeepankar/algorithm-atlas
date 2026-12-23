"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createListStructureTrace, type LinearListKind, type ListStructureOperation } from "../../../packages/algorithm-engine/src";

const INITIAL_VALUES = [10, 20, 30];
const DEFAULT_OPERATIONS: ListStructureOperation[] = [
  { type: "insert-at", index: 1, value: 15 },
  { type: "delete", value: 20 },
  { type: "reverse" },
];
const LABELS: Record<LinearListKind, string> = {
  "array-list": "Array-backed list",
  "singly-linked": "Singly linked list",
  "doubly-linked": "Doubly linked list",
  "circular-singly": "Circular singly linked list",
  "circular-doubly": "Circular doubly linked list",
};

export function IgnouLinkedListsLab() {
  const [kind, setKind] = useState<LinearListKind>("singly-linked");
  const [operations, setOperations] = useState(DEFAULT_OPERATIONS);
  const [value, setValue] = useState("40");
  const [index, setIndex] = useState("1");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(650);
  const [error, setError] = useState("");
  const trace = useMemo(() => {
    try { return { value: createListStructureTrace(kind, INITIAL_VALUES, operations), error: "" }; }
    catch (e) { return { value: null, error: e instanceof Error ? e.message : "Unable to create list trace." }; }
  }, [kind, operations]);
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

  function add(operation: ListStructureOperation) {
    if (operations.length >= 12) { setError("A trace supports at most 12 operations. Reset the sequence to continue."); return; }
    setPlaying(false); setStep(0); setError("");
    setOperations((current) => [...current, operation]);
  }
  function numericValue(): number | null {
    const parsed = Number(value);
    if (!value.trim() || !Number.isFinite(parsed)) { setError("Enter a finite numeric value."); return null; }
    return parsed;
  }
  function reset() { setPlaying(false); setStep(0); setOperations(DEFAULT_OPERATIONS); setError(""); }
  const nodes = model?.nodes ?? [];
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const ordered: typeof nodes = [];
  if (model?.kind === "array-list") ordered.push(...nodes);
  else {
    let cursor = model?.headId ?? null;
    while (cursor && !ordered.some((node) => node.id === cursor)) {
      const node = byId.get(cursor);
      if (!node) break;
      ordered.push(node);
      cursor = node.nextId;
    }
  }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">IGNOU MCSL-209 / Data Structures Programming</p>
        <h1>List representations and pointer operations</h1>
        <p>Keep the same logical list and change its representation. Compare array shifts with pointer rewiring, inspect previous/next references, and verify circular closure.</p>
        <div className="lab-complexity"><span><strong>Array access</strong>O(1)</span><span><strong>Linked-list access</strong>O(n)</span><span><strong>Known-node relink</strong>O(1)</span></div>
      </header>

      <section className="lab-workspace surface-card" aria-label="List representation simulator">
        <div className="lab-workspace-heading"><div><p className="eyebrow">Representation experiment</p><h2>{LABELS[kind]}</h2></div><span className="lab-step-count">Step {step} / {trace.value?.events.length ?? 0}</span></div>
        <label className="ignou-list-kind">Representation
          <select aria-label="List representation" value={kind} onChange={(e) => { setPlaying(false); setStep(0); setKind(e.target.value as LinearListKind); }}>
            {Object.entries(LABELS).map(([id, label]) => <option value={id} key={id}>{label}</option>)}
          </select>
        </label>
        <div className="string-input-controls ignou-list-operation-controls">
          <label>Value<input aria-label="List operation value" value={value} onChange={(e) => setValue(e.target.value)} inputMode="decimal" /></label>
          <label>Insert index<input aria-label="List insertion index" type="number" min="0" max="12" value={index} onChange={(e) => setIndex(e.target.value)} /></label>
          <button className="button-secondary" type="button" onClick={() => { const v = numericValue(); if (v !== null) add({ type: "append", value: v }); }}>Append</button>
          <button className="button-secondary" type="button" onClick={() => { const v = numericValue(); if (v !== null) add({ type: "prepend", value: v }); }}>Prepend</button>
          <button className="button-secondary" type="button" onClick={() => { const v = numericValue(); const i = Number(index); if (v !== null && Number.isInteger(i) && i >= 0 && i <= 12) add({ type: "insert-at", index: i, value: v }); else setError("Insert index must be an integer from 0 to 12."); }}>Insert at index</button>
          <button className="button-secondary" type="button" onClick={() => { const v = numericValue(); if (v !== null) add({ type: "delete", value: v }); }}>Delete first match</button>
          <button className="button-secondary" type="button" onClick={() => { const v = numericValue(); if (v !== null) add({ type: "search", value: v }); }}>Search</button>
          <button className="button-secondary" type="button" onClick={() => add({ type: "reverse" })}>Reverse</button>
        </div>
        {error || trace.error ? <p className="lab-generation-error" role="alert">{error || trace.error}</p> : null}
        <div className="ignou-list-canvas" role="group" aria-label={LABELS[kind] + " contents"}>
          {kind === "array-list" ? ordered.map((node, i) => <div className="ignou-list-array-cell" key={node.id}><small>index {i}</small><strong>{node.value}</strong></div>) : (
            <>
              <div className="linked-list-endpoint"><strong>HEAD</strong><span>{model?.headId ? "↓" : "∅"}</span></div>
              {ordered.length === 0 ? <p className="lab-empty-state">The list is empty.</p> : ordered.map((node, i) => (
                <div className="linked-list-item" key={node.id}>
                  <div className={"linked-list-node" + (event?.focusIds.includes(node.id) ? " is-focused" : "")}>
                    {kind.includes("doubly") ? <small>prev: {node.prevId ? byId.get(node.prevId)?.value : kind === "circular-doubly" ? "?" : "null"}</small> : null}
                    <strong>{node.value}</strong>
                    <small>next: {node.nextId ? byId.get(node.nextId)?.value : "null"}</small>
                  </div>
                  {i < ordered.length - 1 ? <span className="linked-list-arrow" aria-hidden="true">→</span> : <span className="linked-list-null">{kind.startsWith("circular") ? "↻ head" : "→ null"}</span>}
                </div>
              ))}
              <div className="linked-list-endpoint"><strong>TAIL</strong><span>{model?.tailId ? "↑" : "∅"}</span></div>
            </>
          )}
        </div>
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Press Next or Play to inspect the list state."}</p>
        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((v) => !v)} disabled={!trace.value}><span>{playing ? <Pause size={15} /> : <Play size={15} />}</span>{playing ? "Pause" : complete ? "Replay" : "Play"}</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((v) => Math.max(0, v - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((v) => Math.min(trace.value?.events.length ?? 0, v + 1)); }} disabled={!trace.value || complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option></select></label>
        </div>
        <div className="lab-metrics"><span><strong>{model?.size ?? 0}</strong> elements</span><span><strong>{trace.value?.comparisons ?? 0}</strong> comparisons</span><span><strong>{trace.value?.writes ?? 0}</strong> estimated writes</span></div>
        {complete ? <p className="lab-result-found">Trace complete. Head, tail, size, reachability and representation invariants were checked.</p> : null}
      </section>

      <section className="lab-workspace surface-card">
        <p className="eyebrow">MCSL-209 / C implementation exercises</p>
        <h2>Implement and defend</h2>
        <ol className="ignou-practical-tasks">
          <li>Implement array-list insertion and deletion with explicit capacity and index checks.</li>
          <li>Implement singly linked append, prepend, search, delete-first-match and destroy.</li>
          <li>Extend the node to a doubly linked list. State every previous/next pointer update.</li>
          <li>Implement circular traversal that terminates only after returning to the start node.</li>
          <li>Test empty, one-node, head deletion, tail deletion, duplicate values and deleting a missing key.</li>
        </ol>
        <p className="muted">The visualizer models bounded operations. It does not execute learner C code or replace allocator and memory-safety testing.</p>
      </section>
    </div>
  );
}
