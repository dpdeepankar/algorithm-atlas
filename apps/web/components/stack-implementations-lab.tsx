"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createStackTrace, type StackMode, type StackOperation } from "../../../packages/algorithm-engine/src";

function defaults(mode: StackMode): StackOperation[] {
  return mode === "two-stacks-one-array"
    ? [{ type: "push-left", value: 10 }, { type: "push-right", value: 90 }, { type: "push-left", value: 20 }, { type: "push-right", value: 80 }, { type: "pop-left" }]
    : [{ type: "push", value: 10 }, { type: "push", value: 20 }, { type: "peek" }, { type: "pop" }, { type: "push", value: 30 }];
}
const LABELS: Record<StackMode, string> = {
  "array-stack": "Array-backed stack",
  "linked-stack": "Linked-node stack",
  "two-stacks-one-array": "Two stacks sharing one array",
};

export function StackImplementationsLab() {
  const [mode, setMode] = useState<StackMode>("array-stack");
  const [capacity, setCapacity] = useState("6");
  const [operations, setOperations] = useState<StackOperation[]>(defaults("array-stack"));
  const [value, setValue] = useState("40");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(650);
  const [error, setError] = useState("");
  const trace = useMemo(() => {
    try { return { value: createStackTrace(mode, Number(capacity), operations), error: "" }; }
    catch (e) { return { value: null, error: e instanceof Error ? e.message : "Unable to create stack trace." }; }
  }, [mode, capacity, operations]);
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

  function add(operation: StackOperation) {
    if (operations.length >= 12) { setError("A trace supports at most 12 operations."); return; }
    setPlaying(false); setStep(0); setError("");
    setOperations((current) => [...current, operation]);
  }
  function numericValue(): number | null {
    const parsed = Number(value);
    if (!value.trim() || !Number.isFinite(parsed)) { setError("Enter a finite numeric value."); return null; }
    return parsed;
  }
  function reset() { setPlaying(false); setStep(0); setOperations(defaults(mode)); setError(""); }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Data structures practical</p>
        <h1>Stack ADT and multiple stacks</h1>
        <p>Inspect LIFO behaviour, compare array and linked implementations, and see how two stacks can share one array while growing toward each other.</p>
        <div className="lab-complexity"><span><strong>Push / pop / peek</strong>O(1)</span><span><strong>Array stack space</strong>O(capacity)</span><span><strong>Linked stack space</strong>O(n)</span></div>
      </header>
      <section className="lab-workspace surface-card" aria-label="Stack ADT simulator">
        <div className="lab-workspace-heading"><div><p className="eyebrow">Representation experiment</p><h2>{LABELS[mode]}</h2></div><span className="lab-step-count">Step {step} / {trace.value?.events.length ?? 0}</span></div>
        <div className="practical-lab-control-grid">
          <label>Stack representation<select aria-label="Stack representation" value={mode} onChange={(e) => { const next = e.target.value as StackMode; setPlaying(false); setStep(0); setMode(next); setOperations(defaults(next)); }}><option value="array-stack">Array-backed stack</option><option value="linked-stack">Linked-node stack</option><option value="two-stacks-one-array">Two stacks in one array</option></select></label>
          {mode !== "linked-stack" ? <label>Array capacity<input aria-label="Stack capacity" type="number" min="1" max="12" value={capacity} onChange={(e) => setCapacity(e.target.value)} /></label> : <p className="muted">Linked-node visual trace is bounded to 12 nodes.</p>}
          <label>Value<input aria-label="Stack value" value={value} onChange={(e) => setValue(e.target.value)} inputMode="decimal" /></label>
        </div>
        <div className="string-input-controls">
          {mode === "two-stacks-one-array" ? <>
            <button className="button-secondary" type="button" onClick={() => { const v = numericValue(); if (v !== null) add({ type: "push-left", value: v }); }}>Push left</button>
            <button className="button-secondary" type="button" onClick={() => { const v = numericValue(); if (v !== null) add({ type: "push-right", value: v }); }}>Push right</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "pop-left" })}>Pop left</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "pop-right" })}>Pop right</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "peek-left" })}>Peek left</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "peek-right" })}>Peek right</button>
          </> : <>
            <button className="button-secondary" type="button" onClick={() => { const v = numericValue(); if (v !== null) add({ type: "push", value: v }); }}>Push</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "pop" })}>Pop</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "peek" })}>Peek</button>
          </>}
        </div>
        {error || trace.error ? <p className="lab-generation-error" role="alert">{error || trace.error}</p> : null}
        {mode === "two-stacks-one-array" ? (
          <div className="practical-stack-array" role="group" aria-label="Shared stack storage">
            {model?.slots.map((slot, index) => <div className={slot === null ? "is-empty" : "is-filled"} key={index}><small>{index}</small><strong>{slot ?? "·"}</strong>{index === (model?.left.length ?? 0) - 1 ? <em>LEFT TOP</em> : null}{index === model!.capacity - (model?.right.length ?? 0) ? <em>RIGHT TOP</em> : null}</div>)}
          </div>
        ) : mode === "array-stack" ? (
          <div className="practical-stack-array" role="group" aria-label="Array stack slots">
            {model?.slots.map((slot, index) => <div className={slot === null ? "is-empty" : "is-filled"} key={index}><small>{index}</small><strong>{slot ?? "·"}</strong>{index === (model?.items.length ?? 0) - 1 ? <em>TOP</em> : null}</div>)}
          </div>
        ) : (
          <div className="practical-stack-linked" role="group" aria-label="Linked stack nodes">
            {model?.items.length ? [...model.items].reverse().map((item, index) => <div className="practical-stack-linked-node" key={index}><strong>{item}</strong><small>{index === 0 ? "TOP" : "next"}</small></div>) : <p className="lab-empty-state">The stack is empty.</p>}
          </div>
        )}
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Press Next or Play to inspect each stack operation."}</p>
        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((v) => !v)} disabled={!trace.value}><span>{playing ? <Pause size={15} /> : <Play size={15} />}</span>{playing ? "Pause" : complete ? "Replay" : "Play"}</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((v) => Math.max(0, v - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((v) => Math.min(trace.value?.events.length ?? 0, v + 1)); }} disabled={!trace.value || complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option></select></label>
        </div>
        <div className="lab-metrics"><span><strong>{model?.size ?? 0}</strong> items</span><span><strong>{trace.value?.pushes ?? 0}</strong> pushes</span><span><strong>{trace.value?.pops ?? 0}</strong> pops</span></div>
        {complete ? <p className="lab-result-found">Trace complete. LIFO order and capacity invariants were checked.</p> : null}
      </section>
      <section className="lab-workspace surface-card"><p className="eyebrow">C implementation practice</p><h2>Implement and defend</h2>
        <ol className="practical-practical-tasks">
          <li>Implement push, pop and peek using an array with explicit overflow and underflow checks.</li>
          <li>Implement a linked stack with dynamic allocation and a top pointer.</li>
          <li>Implement two stacks in one array using leftTop and rightTop, and prove the full condition.</li>
          <li>Test empty, one-item, full-capacity and interleaved left/right operations.</li>
        </ol>
      </section>
    </div>
  );
}
