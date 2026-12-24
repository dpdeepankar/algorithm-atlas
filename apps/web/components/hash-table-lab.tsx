"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createHashTableTrace, DEFAULT_HASH_OPERATIONS, type HashStrategy } from "../../../packages/algorithm-engine/src";

export function HashTableLab() {
  const [strategy, setStrategy] = useState<HashStrategy>("chaining");
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createHashTableTrace(strategy, DEFAULT_HASH_OPERATIONS, 5), [strategy]);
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
  function reset() { setPlaying(false); setStep(0); }
  return <div className="container lab-detail-page">
    <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
    <header className="lab-detail-header">
      <p className="eyebrow">Interactive lab / Data structures</p><h1>Hash Tables &amp; Hashing</h1>
      <p>Follow a key from its hash function to a bucket or slot. Compare separate chaining, linear probing and double hashing, including home-index mapping, collisions, tombstones, live versus used occupancy, and rebuild decisions.</p>
      <div className="lab-complexity"><span><strong>Lookup</strong>O(1) average</span><span><strong>Insert</strong>O(1) average</span><span><strong>Delete</strong>O(1) average</span><span><strong>Worst case</strong>O(n)</span></div>
    </header>
    <section className="lab-workspace surface-card" aria-label="Hash table visualizer">
      <div className="lab-workspace-heading"><div><p className="eyebrow">Execution state</p><h2>{event?.type ? event.type.replaceAll("-", " ") : "Ready to run"}</h2></div><span className="lab-step-count">Step {step} / {trace.events.length}</span></div>
      <label className="hash-strategy-control" htmlFor="hash-strategy">Collision strategy
        <select id="hash-strategy" value={strategy} onChange={(e) => { setPlaying(false); setStep(0); setStrategy(e.target.value as HashStrategy); }}><option value="chaining">Separate chaining</option><option value="linear-probing">Open addressing · linear probing</option><option value="double-hashing">Open addressing · double hashing</option></select>
      </label>
      <div className="hash-table-grid" role="group" aria-label={strategy === "chaining" ? "Hash buckets" : "Hash slots"}>
        {Array.from({ length: model.capacity }, (_, index) => <div className={"hash-bucket " + (model.activeIndices.includes(index) ? "is-active" : "")} key={index}>
          <strong>{index}</strong>
          {strategy === "chaining" ? <div className="hash-chain">{(model.buckets[index] ?? []).map((entry) => <span key={entry.key}><b>{entry.key}</b><small>{entry.value}</small></span>)}</div>
            : <div className="hash-chain">{model.slots[index] === null ? <small>empty</small> : model.slots[index] === "deleted" ? <small>deleted</small> : <span><b>{model.slots[index]?.key}</b><small>{model.slots[index]?.value}</small></span>}</div>}
        </div>)}
      </div>
      <p className="lab-event-message" aria-live="polite">{event?.message ?? "Play the trace to follow hashing, collision resolution, and table updates."}</p>
      <div className="hash-table-stats"><span><strong>{model.size}</strong> entries</span><span><strong>{model.capacity}</strong> capacity</span><span><strong>{(model.loadFactor * 100).toFixed(0)}%</strong> live load</span><span><strong>{(model.usedLoadFactor * 100).toFixed(0)}%</strong> used load</span><span><strong>{model.tombstones}</strong> tombstones</span><span><strong>{event?.comparisons ?? 0}</strong> key comparisons</span></div>
      <div className="lab-controls">
        <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((current) => !current)}>{playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : complete ? "Replay" : "Play"}</button>
        <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.max(0, current - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
        <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((current) => Math.min(trace.events.length, current + 1)); }} disabled={complete}>Next <ChevronRight size={15} /></button>
        <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
        <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option><option value={100}>3×</option></select></label>
      </div>
      <div className="lab-progress-track" role="progressbar" aria-label="Hash operation progress" aria-valuemin={0} aria-valuemax={trace.events.length} aria-valuenow={step}><span style={{ width: (step / trace.events.length) * 100 + "%" }} /></div>
    </section>
    <section className="lab-explanation"><div><p className="eyebrow">Hashing model</p><h2>Hash function → index → collision policy</h2></div><p>A hash table maps a key to a bucket or slot, then confirms identity with key equality. Chaining stores multiple entries in a bucket; linear probing advances one slot at a time; double hashing uses a key-specific step size coprime to the prime table capacity. A deleted open-addressing slot becomes a tombstone so later keys remain reachable. Live load is n/m; used load is (n+d)/m, where d is tombstones. Used load can stay high after many deletions, so the table may rebuild at the same capacity to remove tombstones. Growth and shrink use separate thresholds (hysteresis) to avoid resize thrashing. Expected O(1) is conditional; worst-case operations remain O(n).</p></section>
  </div>;
}
