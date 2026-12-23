"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createSkipListTrace, type SkipListOperation } from "../../../packages/algorithm-engine/src";

const INITIAL_KEYS = [5, 12, 19, 27, 37, 44, 51];
const DEFAULT_OPERATIONS: SkipListOperation[] = [{ type: "search", value: 37 }, { type: "insert", value: 31 }, { type: "delete", value: 12 }];

export function IgnouSkipListLab() {
  const [operations, setOperations] = useState(DEFAULT_OPERATIONS);
  const [value, setValue] = useState("31");
  const [seed, setSeed] = useState("208");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(650);
  const [error, setError] = useState("");
  const trace = useMemo(() => {
    try { return { value: createSkipListTrace(INITIAL_KEYS, operations, Number(seed)), error: "" }; }
    catch (e) { return { value: null, error: e instanceof Error ? e.message : "Unable to create skip-list trace." }; }
  }, [operations, seed]);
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

  function add(type: SkipListOperation["type"]) {
    const parsed = Number(value);
    if (!value.trim() || !Number.isFinite(parsed)) { setError("Enter a finite numeric key."); return; }
    if (operations.length >= 12) { setError("A trace supports at most 12 operations."); return; }
    setPlaying(false); setStep(0); setError("");
    setOperations((current) => [...current, { type, value: parsed }]);
  }
  function reset() { setPlaying(false); setStep(0); setOperations(DEFAULT_OPERATIONS); setError(""); }

  return (
    <div className="container lab-detail-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">IGNOU MCSL-209 / Data Structures Programming</p>
        <h1>Skip-list search, insertion and deletion</h1>
        <p>Start at the highest level, move right while the next key does not exceed the target, then descend. A seeded promotion scheme makes each teaching trace reproducible.</p>
        <div className="lab-complexity"><span><strong>Expected search</strong>O(log n)</span><span><strong>Worst-case search</strong>O(n)</span><span><strong>Expected space</strong>O(n)</span></div>
      </header>
      <section className="lab-workspace surface-card" aria-label="Skip-list visualizer">
        <div className="lab-workspace-heading"><div><p className="eyebrow">Multi-level forward links</p><h2>Skip-list levels</h2></div><span className="lab-step-count">Step {step} / {trace.value?.events.length ?? 0}</span></div>
        <div className="ignou-lab-control-grid">
          <label>Search / mutation key<input aria-label="Skip-list key" value={value} onChange={(e) => setValue(e.target.value)} inputMode="decimal" /></label>
          <label>Promotion seed<input aria-label="Promotion seed" type="number" min="0" max="4294967295" value={seed} onChange={(e) => setSeed(e.target.value)} /></label>
        </div>
        <div className="string-input-controls">
          <button className="button-secondary" type="button" onClick={() => add("search")}>Search key</button>
          <button className="button-secondary" type="button" onClick={() => add("insert")}>Insert key</button>
          <button className="button-secondary" type="button" onClick={() => add("delete")}>Delete key</button>
        </div>
        {error || trace.error ? <p className="lab-generation-error" role="alert">{error || trace.error}</p> : null}
        <div className="ignou-skip-levels" role="group" aria-label="Skip-list level links">
          {[...(model?.levels ?? [])].reverse().map((keys, reverseIndex) => {
            const level = (model?.maxLevel ?? 1) - reverseIndex - 1;
            return <div className="ignou-skip-level" key={level}><strong>Level {level}</strong><div>{keys.length ? keys.map((key) => <span className={event?.value === key && event?.level === level ? "is-focused" : ""} key={key}>{key}</span>) : <em>no promoted keys</em>}</div></div>;
          })}
        </div>
        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Inspect the promotion pattern, then step through a search."}</p>
        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((v) => !v)} disabled={!trace.value}><span>{playing ? <Pause size={15} /> : <Play size={15} />}</span>{playing ? "Pause" : complete ? "Replay" : "Play"}</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((v) => Math.max(0, v - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((v) => Math.min(trace.value?.events.length ?? 0, v + 1)); }} disabled={!trace.value || complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option></select></label>
        </div>
        <div className="lab-metrics"><span><strong>{model?.size ?? 0}</strong> unique keys</span><span><strong>{trace.value?.comparisons ?? 0}</strong> level comparisons</span><span><strong>{model?.currentLevel ?? 0}</strong> highest active level</span></div>
        {complete ? <p className="lab-result-found">Trace complete. Every level is sorted and upper-level membership is valid.</p> : null}
      </section>
      <section className="lab-workspace surface-card">
        <p className="eyebrow">Independent practical tasks</p><h2>Implement and analyse</h2>
        <ol className="ignou-practical-tasks">
          <li>Implement a node with a dynamically sized forward-pointer array in C.</li>
          <li>Write search that records the predecessor at every level.</li>
          <li>Implement insertion and deletion using the predecessor array.</li>
          <li>Compare a sorted linked-list scan with skip-list expected search as n grows.</li>
          <li>Explain why seeded deterministic promotion improves reproducibility but is not a random-independence proof.</li>
        </ol>
      </section>
    </div>
  );
}
