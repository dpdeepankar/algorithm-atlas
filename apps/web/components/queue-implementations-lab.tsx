"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createQueueTrace, type QueueMode, type QueueOperation } from "../../../packages/algorithm-engine/src";

function defaults(mode: QueueMode): QueueOperation[] {
  if (mode === "deque") return [{ type: "push-back", value: 10 }, { type: "push-front", value: 5 }, { type: "pop-back" }, { type: "push-back", value: 20 }];
  if (mode === "priority-queue") return [{ type: "enqueue", value: 10, priority: 1 }, { type: "enqueue", value: 20, priority: 5 }, { type: "enqueue", value: 30, priority: 3 }, { type: "dequeue" }];
  if (mode === "multiple-queues") return [{ type: "enqueue", value: 10, queueId: 0 }, { type: "enqueue", value: 90, queueId: 1 }, { type: "enqueue", value: 20, queueId: 0 }, { type: "dequeue", queueId: 1 }];
  return [{ type: "enqueue", value: 10 }, { type: "enqueue", value: 20 }, { type: "dequeue" }, { type: "enqueue", value: 30 }];
}
const LABELS: Record<QueueMode, string> = {
  "linear-array-queue": "Linear array queue",
  "circular-array-queue": "Circular array queue",
  "circular-linked-queue": "Circular linked queue",
  deque: "Double-ended queue (deque)",
  "priority-queue": "Priority queue",
  "multiple-queues": "Two queues sharing storage",
};

export function QueueImplementationsLab() {
  const [mode, setMode] = useState<QueueMode>("circular-array-queue");
  const [capacity, setCapacity] = useState("6");
  const [operations, setOperations] = useState<QueueOperation[]>(defaults("circular-array-queue"));
  const [value, setValue] = useState("40");
  const [priority, setPriority] = useState("2");
  const [queueId, setQueueId] = useState("0");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(650);
  const [error, setError] = useState("");
  const trace = useMemo(() => {
    try { return { value: createQueueTrace(mode, Number(capacity), [], operations), error: "" }; }
    catch (e) { return { value: null, error: e instanceof Error ? e.message : "Unable to create queue trace." }; }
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

  function add(operation: QueueOperation) {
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
        <h1>Queues, circular queues, deques and priority queues</h1>
        <p>Compare FIFO queues, circular buffers, linked circular queues, double-ended operations, priority ordering and multiple queues sharing a storage pool.</p>
        <div className="lab-complexity"><span><strong>Queue enqueue/dequeue</strong>O(1)</span><span><strong>Deque ends</strong>O(1) with circular/linked storage</span><span><strong>Priority insertion</strong>O(n) in this sorted-array model</span></div>
      </header>
      <section className="lab-workspace surface-card" aria-label="Queue ADT simulator">
        <div className="lab-workspace-heading"><div><p className="eyebrow">Representation experiment</p><h2>{LABELS[mode]}</h2></div><span className="lab-step-count">Step {step} / {trace.value?.events.length ?? 0}</span></div>
        <div className="practical-lab-control-grid">
          <label>Queue representation<select aria-label="Queue representation" value={mode} onChange={(e) => { const next = e.target.value as QueueMode; setPlaying(false); setStep(0); setMode(next); setOperations(defaults(next)); }}><option value="linear-array-queue">Linear array queue</option><option value="circular-array-queue">Circular array queue</option><option value="circular-linked-queue">Circular linked queue</option><option value="deque">Deque</option><option value="priority-queue">Priority queue</option><option value="multiple-queues">Two queues sharing storage</option></select></label>
          <label>Capacity<input aria-label="Queue capacity" type="number" min="1" max="12" value={capacity} onChange={(e) => setCapacity(e.target.value)} /></label>
          <label>Value<input aria-label="Queue value" value={value} onChange={(e) => setValue(e.target.value)} inputMode="decimal" /></label>
          {mode === "priority-queue" ? <label>Priority (higher first)<input aria-label="Queue priority" type="number" value={priority} onChange={(e) => setPriority(e.target.value)} /></label> : null}
          {mode === "multiple-queues" ? <label>Queue identifier<select aria-label="Queue identifier" value={queueId} onChange={(e) => setQueueId(e.target.value)}><option value="0">Queue 0</option><option value="1">Queue 1</option></select></label> : null}
        </div>
        <div className="string-input-controls">
          {mode === "deque" ? <>
            <button className="button-secondary" type="button" onClick={() => { const v = numericValue(); if (v !== null) add({ type: "push-front", value: v }); }}>Push front</button>
            <button className="button-secondary" type="button" onClick={() => { const v = numericValue(); if (v !== null) add({ type: "push-back", value: v }); }}>Push back</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "pop-front" })}>Pop front</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "pop-back" })}>Pop back</button>
          </> : mode === "multiple-queues" ? <>
            <button className="button-secondary" type="button" onClick={() => { const v = numericValue(); if (v !== null) add({ type: "enqueue", value: v, queueId: Number(queueId) }); }}>Enqueue into queue</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "dequeue", queueId: Number(queueId) })}>Dequeue from queue</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "peek", queueId: Number(queueId) })}>Peek queue</button>
          </> : mode === "priority-queue" ? <>
            <button className="button-secondary" type="button" onClick={() => { const v = numericValue(); const p = Number(priority); if (v !== null && Number.isFinite(p)) add({ type: "enqueue", value: v, priority: p }); else setError("Priority must be finite."); }}>Enqueue by priority</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "dequeue" })}>Remove highest priority</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "peek" })}>Peek</button>
          </> : <>
            <button className="button-secondary" type="button" onClick={() => { const v = numericValue(); if (v !== null) add({ type: "enqueue", value: v }); }}>Enqueue</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "dequeue" })}>Dequeue</button>
            <button className="button-secondary" type="button" onClick={() => add({ type: "peek" })}>Peek</button>
          </>}
        </div>
        {error || trace.error ? <p className="lab-generation-error" role="alert">{error || trace.error}</p> : null}

        {mode === "multiple-queues" ? (
          <div className="practical-multiple-queues" role="group" aria-label="Two queues sharing storage">
            {model?.queues.map((queue, index) => <div key={index}><h3>Queue {index}</h3><div>{queue.length ? queue.map((item) => <span key={item.id}>{item.value}</span>) : <em>empty</em>}</div></div>)}
            <p>Shared occupancy: {model?.size ?? 0} / {model?.capacity ?? capacity} slots</p>
          </div>
        ) : mode === "linear-array-queue" || mode === "circular-array-queue" ? (
          <div className="practical-queue-slots" role="group" aria-label="Queue array slots">
            {model?.slots.map((slot, index) => <div className={slot ? "is-filled" : "is-empty"} key={index}><small>{index}</small><strong>{slot?.value ?? "·"}</strong>{model?.frontIndex === index ? <em>FRONT</em> : null}{model?.rearIndex === index ? <em>REAR</em> : null}</div>)}
          </div>
        ) : mode === "circular-linked-queue" ? (
          <div className="practical-queue-linked" role="group" aria-label="Circular linked queue nodes">
            {model?.nodes.length ? model.nodes.map((node) => <div key={node.id}><strong>{node.value}</strong><small>next → {model.nodes.find((item) => item.id === node.nextId)?.value ?? "null"}</small></div>) : <p className="lab-empty-state">The queue is empty.</p>}
            {model?.size ? <p>HEAD: {model.headId} · TAIL: {model.tailId} · tail.next points back to head</p> : null}
          </div>
        ) : (
          <div className="practical-queue-items" role="group" aria-label={LABELS[mode] + " contents"}>
            {model?.items.length ? model.items.map((item, index) => <div key={item.id}><small>{mode === "priority-queue" ? "priority " + item.priority : index === 0 ? "FRONT" : index === model.items.length - 1 ? "REAR" : "item"}</small><strong>{item.value}</strong></div>) : <p className="lab-empty-state">The queue is empty.</p>}
          </div>
        )}
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Press Next or Play to inspect each queue operation."}</p>
        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((v) => !v)} disabled={!trace.value}><span>{playing ? <Pause size={15} /> : <Play size={15} />}</span>{playing ? "Pause" : complete ? "Replay" : "Play"}</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((v) => Math.max(0, v - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((v) => Math.min(trace.value?.events.length ?? 0, v + 1)); }} disabled={!trace.value || complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option></select></label>
        </div>
        <div className="lab-metrics"><span><strong>{model?.size ?? 0}</strong> items</span><span><strong>{trace.value?.enqueues ?? 0}</strong> insertions</span><span><strong>{trace.value?.dequeues ?? 0}</strong> removals</span></div>
        {complete ? <p className="lab-result-found">Trace complete. FIFO/deque/priority semantics and capacity invariants were checked.</p> : null}
      </section>
      <section className="lab-workspace surface-card"><p className="eyebrow">C implementation practice</p><h2>Implement and defend</h2>
        <ol className="practical-practical-tasks">
          <li>Implement a queue using an array and identify the false-overflow condition in a linear queue.</li>
          <li>Implement a circular array queue with modulo index arithmetic and an explicit size or empty/full convention.</li>
          <li>Implement a circular linked queue using a tail pointer whose next reference identifies the front.</li>
          <li>Implement a deque with insertion/removal at both ends and a priority queue with a documented tie policy.</li>
          <li>Implement two queues sharing a fixed array with front, rear, next and free-index arrays.</li>
        </ol>
      </section>
    </div>
  );
}
